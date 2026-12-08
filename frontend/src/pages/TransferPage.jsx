import { usePageState } from "@/hooks/usePageState";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { CloudOff } from "lucide-react";
// Stripe
import StripeDepositForm from "@/components/transfers/StripeDepositForm";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
// Components
import TransferPageSkeleton from "@/components/skeleton/TransferPageSkeleton";
import TransactionProcessing from "@/components/transfers/TransactionProcessing";
import TransactionReview from "@/components/transfers/TransactionReview";
import TransactionReceipt from "@/components/transfers/TransactionReceipt";
import SetupChecklist from "@/components/ui/SetupCheckList";
import TransferTabs, { TABS } from "@/components/transfers/TransferTabs";
import DepositForm from "@/components/transfers/DepositForm";
import TransferForm from "@/components/transfers/TransferForm";
import SendForm from "@/components/transfers/SendForm";
import WithdrawForm from "@/components/transfers/WithdrawForm";
import LinkBankPanel from "@/components/transfers/LinkBankPanel";
import { accountLabel } from "@/lib/dealDisplay";
import { useApi } from "@/hooks/useApi";
import { useIdempotencyKey } from "@/hooks/useIdempotencyKey";
import { useBankStatus } from "@/hooks/useBankStatus";
import PageError  from '@/components/ui/PageError'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);
const stripeAppearance = {
  theme: "stripe",
  variables: {
    colorPrimary: "#1d4ed8",
    borderRadius: "6px",
    fontSizeBase: "14px",
  },
};
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const party = (a) => ({
  name: `${cap(a.account_type)} Account`,
  last4: a.account_number.slice(-4),
});
const formattedDate = (v) =>
  new Date(v ?? Date.now()).toLocaleString("en-SG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const buildRequst = (d) => {
  if (d.type === "transfer") {
    return {
      endpoint: "/api/transactions/internal-transfer",
      body: {
        sender_account_id: d.from.account_id,
        receiver_account_id: d.to.account_id,
        amount: d.amount,
        description: d.note || undefined,
      },
    };
  } else if (d.type === "send") {
    return {
      endpoint: "/api/transactions/peer-transfer",
      body: {
        sender_account_id: d.from.account_id,
        receiver_account_number: d.recipient.number,
        amount: d.amount,
        description: d.note || undefined,
      },
    };
  } else if (d.type === "withdraw") {
    return {
      endpoint: "/api/transactions/withdraw",
      body: {
        account_id: d.from.account_id,
        amount: d.amount,
      },
    };
  }
  throw new Error(`Unknown transfer type: ${d.type}`);
};
// processing titles:
const node = (a) => ({
  kind: "account",
  name: cap(a.account_type),
  last4: a.account_number.slice(-4),
});
const SCREEN_TEXT = {
  transfer: {
    label: "Between my accounts",
    processing: "Transferring",
    receipt: "Transfer receipt",
    verb: "Moved between your accounts",
    againLabel: "Transfer again",
    arrives: "Instantly",
    footnote:
      "Instant and final. Transfers between accounts can't be reversed.",
  },
  send: {
    label: "To another Vouch user",
    processing: "Sending",
    receipt: "Send receipt",
    verb: "Sent",
    againLabel: "Send again",
    arrives: "Instantly",
    footnote:
      "Instant and final. Check the amount and recipient before you confirm",
  },
  withdraw: {
    label: "To your linked bank",
    processing: "Withdrawing",
    receipt: "Withdrawal receipt",
    verb: "Sent to your bank account",
    againLabel: "Withdraw again",
    arrives: "1-7 Business days",
    footnote: "Once sent, a withdrawal can't be cancelled.",
  },
};
const toSide = (d) => {
  if (d.type === "send")
    return {
      kind: "person",
      name: d.recipient.maskedName,
      last4: d.recipient.number.slice(-4),
    };
  if (d.type === "withdraw") {
    return {
      kind: "bank",
      name: "Linked Bank",
      last4: null,
    };
  }
  return {
    kind: "account",
    name: cap(d.to.account_type),
    last4: d.to.account_number.slice(-4),
  };
};

const TransferPage = () => {
  const { state, accounts, error, retry } = usePageState();
  const navigate = useNavigate();
  const api = useApi();
  const queryClient = useQueryClient();
  const key = useIdempotencyKey();

  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get("tab");
  const tab = TABS.some((t) => t.key === requested) ? requested : "deposit";
  const setTab = (next) => {
    setSearchParams({ tab: next }, { replace: true });
    setStep("form");
    setDraft(null);
    setFlowError(null);
  };
  // stripe bank connection status
  const bank = useBankStatus(tab === "withdraw");

  const [busy, setBusy] = useState(false);
  const [flowError, setFlowError] = useState(null);
  const [step, setStep] = useState("form"); // form | stripe | receipt | review | processing
  const [draft, setDraft] = useState(null);
  const [clientSecret, setClientSecret] = useState(null);
  const [result, setResult] = useState(null);

  // functions
  const refreshBalances = () => {
    queryClient.invalidateQueries({ queryKey: ["accounts"] });
    queryClient.invalidateQueries({ queryKey: ["dashboard"] });
  };
  const handleReset = () => {
    setStep("form");
    setDraft(null);
    setClientSecret(null);
    setResult(null);
    setFlowError(null);
    refreshBalances();
  };
  // deposit: form->card->receipt
  const startDeposit = async (d) => {
    setBusy(true);
    setFlowError(null);
    try {
      const data = await api("/api/transactions/create-deposit-intent", {
        method: "POST",
        body: { amount: d.amount, account_id: d.to.account_id },
      });
      setDraft(d);
      setClientSecret(data.clientSecret);
      setStep("stripe");
    } catch (error) {
      setFlowError(
        error.message || "Couldn't start the deposit. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  };

  const finishDeposit = async (paymentIntent) => {
    setResult(null);
    setResult({
      amount: draft.amount,
      kind: "Deposit receipt",
      sign: "+",
      verb: "Added",
      from: { name: "Card" },
      to: party(draft.to),
      status: "PAID",
      reference: paymentIntent.id,
      lines: [
        ["Date", formattedDate(), true],
        ["Reference", paymentIntent.id.slice(-10), true],
      ],
      againLabel: "Deposit again",
    });
    setStep("receipt");
    queryClient.invalidateQueries({ queryKey: ["accounts"] });
    queryClient.invalidateQueries({ queryKey: ["dashboard"] });
  };
  // transfer: form ->review->processing->receipt
  const goToReview = (d) => {
    setDraft(d);
    setFlowError(null);
    setStep("review");
  };

  const submitTransfer = async (d) => {
    setResult(null);
    setDraft(d);
    setFlowError(null);
    setStep("processing");
    const { endpoint, body } = buildRequst(d);
    try {
      const [data] = await Promise.all([
        api(endpoint, {
          method: "POST",
          body,
          idempotencyKey: key.get(),
        }),
        new Promise((resolve) => setTimeout(resolve, 2500)),
      ]);
      key.rotate();
      const tx = data?.transaction;
      const text = SCREEN_TEXT[d.type];
      const to = toSide(d);
      setResult({
        amount: d.amount,
        kind: text.receipt,
        verb: text.verb,
        ...(d.type != "transfer" && { sign: "-" }),
        from: party(d.from),
        to: { name: to.name, last4: to.last4 },
        status: data?.status ?? "COMPLETED",
        reference: tx?.transaction_id,
        lines: [
          ...(d.note ? [["Note", d.note]] : []),
          ["Date", formattedDate(tx?.created_at), true],
          ["Reference", tx?.transaction_id?.slice(-10) ?? "_", true],
        ],
        againLabel: text.againLabel,
      });
      setStep("receipt");
      refreshBalances();
    } catch (err) {
      if (err.code === "WITHDRAW_FAILED") {
        refreshBalances();
      }
      if (err.code === "LINK_BANK_REQUIRED") {
        setStep("form");
        bank.refetch();
        return;
      }
      setFlowError(
        err.retryAfter
          ? `Too many requests. Please wait ${err.retryAfter} seconds before trying again.`
          : err.message || "Transfer failed. Please try again.",
      );
      setStep("review");
    }
  };

  if (state === "LOADING") {
    return <TransferPageSkeleton />;
  }
  //   state === "ERROR"
  if (state === "ERROR") {
    return (
      <PageError 
      title="Transfer"
      subtitle="Add funds, send to someone, shift between your accounts, or cash out."
      heading="We couldn't load your accounts"
      onRetry={() => retry()}
      />
    );
  }
  // state === "UNVERIFIED"
  if (state === "UNVERIFIED") {
    return (
      <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-2">
        <div className="flex flex-col w-full items-start gap-1 mb-4">
          <p className="md:text-2xl text-xl font-semibold">Transfer</p>
          <p className="text-gray-500 text-xs md:text-sm ">
            Verify your profile to start moving money.
          </p>
        </div>
        <SetupChecklist
          currentStep={2}
          onAction={() => navigate("/onboarding-form")}
        />
      </div>
    );
  }
  // state === "NO_ACCOUNT"
  if (state === "NO_ACCOUNT") {
    return (
      <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-2">
        <div className="flex flex-col w-full items-start gap-1 mb-4">
          <p className="md:text-2xl text-xl font-semibold">Transfer</p>
          <p className="text-gray-500 text-xs md:text-sm ">
            Open an account to start moving money.
          </p>
        </div>
        <SetupChecklist
          currentStep={3}
          onAction={() => navigate("/open-account")}
        />
      </div>
    );
  }
  if (step === "stripe") {
    return (
      <div className="w-full max-w-[440px] mx-auto p-4 pb-20 mt-15 flex flex-col gap-2">
        <Elements
          stripe={stripePromise}
          options={{ clientSecret, appearance: stripeAppearance }}
        >
          <StripeDepositForm
            account={draft.to}
            amount={draft.amount}
            onBack={() => setStep("form")}
            onSuccess={finishDeposit}
          />
        </Elements>
      </div>
    );
  }
  if (step === "review") {
    return (
      <div className="w-full max-w-[440px] mx-auto p-4 pb-20 mt-15 flex flex-col gap-2">
        <TransactionReview
          onBack={() => {
            setStep("form");
            setFlowError(null);
          }}
          label={SCREEN_TEXT[draft.type].label}
          amount={draft.amount}
          from={{
            kind: "account",
            label: accountLabel(draft.from),
          }}
          to={{
            kind: toSide(draft).kind,
            label: toSide(draft).last4
              ? `${toSide(draft).name} ...${toSide(draft).last4}`
              : toSide(draft).name,
          }}
          lines={[
            ["Arrives", SCREEN_TEXT[draft.type].arrives],
            ["Fee", "None"],
            ...(draft.note ? [["Note", draft.note]] : []),
          ]}
          onConfirm={() => submitTransfer(draft)}
          error={flowError}
          footnote={SCREEN_TEXT[draft.type].footnote}
        />
      </div>
    );
  }
  if (step === "processing") {
    return (
      <div className="w-full max-w-[440px] mx-auto p-4 pb-20 mt-15 flex flex-col gap-2">
        <TransactionProcessing
          amount={draft.amount}
          from={node(draft.from)}
          to={toSide(draft)}
          label={SCREEN_TEXT[draft.type].processing}
        />
      </div>
    );
  }
  if (step === "receipt") {
    return (
      <div className="w-full max-w-[440px] mx-auto p-4 pb-20 mt-15 flex flex-col gap-2">
        <TransactionReceipt
          {...result}
          onAgain={handleReset}
          onDone={() => {
            handleReset();
            navigate("/dashboard");
          }}
        />
      </div>
    );
  }
  return (
    <div className="w-full max-w-[640px] mx-auto p-4 pb-20 mt-15 flex flex-col gap-2">
      <div className="flex flex-col w-full items-start gap-1 mb-2">
        <p className="md:text-2xl text-xl font-semibold">Transfer</p>
        <p className="text-gray-500 text-xs md:text-sm ">
          Add funds, send to someone, shift between your accounts, or cash out.
        </p>
      </div>
      <TransferTabs active={tab} onChange={setTab} />
      <div className="bg-white rounded-lg px-6 py-5 border border-gray-300 w-full">
        {tab === "deposit" && (
          <DepositForm
            initial={draft?.type === "deposit" ? draft : null}
            accounts={accounts}
            busy={busy}
            onContinue={startDeposit}
            error={flowError}
          />
        )}
        {tab === "send" && (
          <SendForm
            initial={draft?.type === "send" ? draft : null}
            accounts={accounts}
            onContinue={goToReview}
          />
        )}
        {tab === "transfer" && (
          <TransferForm
            initial={draft?.type === "transfer" ? draft : null}
            accounts={accounts}
            onContinue={goToReview}
            onOpenAccount={() => navigate("/open-account")}
          />
        )}
        {tab === "withdraw" &&
        // bank.data?.loading
          (bank.data?.loading? (
            <p className="text-sm text-gray-900 text-center py-20">
              Checking your linked bank ...
            </p>
          ) : bank.isError ? (
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-gray-600">{bank.error.message}</p>
              <button
                onClick={() => bank.refetch()}
                className="border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-md px-3 py-2 cursor-pointer"
              >
                Retry
              </button>
            </div>
          ) : !bank.data?.linked ? (
            <LinkBankPanel
              onLinked={() => {
                bank.refetch();
              }}
            />
          ) : (
            <WithdrawForm
              initial={draft?.type === "withdraw" ? draft : null}
              accounts={accounts}
              onContinue={goToReview}
              error={flowError}
            />
          ))}
      </div>
    </div>
  );
};
export default TransferPage;
