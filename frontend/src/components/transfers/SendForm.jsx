import { useState } from "react";
import { money, accountLabel } from "@/lib/dealDisplay";
import { Check } from "lucide-react";

import CustomDropdown2 from "@/components/ui/CustomDropdown2";
import AmountInput from "@/components/transfers/AmountInput";
import TransferSummary from "@/components/transfers/TransferSummary";
import { useLookUpAccount } from "@/hooks/useLookUpAccount";

const lookupMessage = (err)=>{
  if (!err) return null;
  if(err.status=== 404) return "No Vouch account with that number"
  if(err.status=== 429) return  `Too many checks. Try again in ${err.retryAfter ?? 60}s`;
  return err.message
}
const SendForm = ({ accounts, initial, error, onContinue }) => {
  const [fromId, setFromId] = useState(
    initial?.from?.account_id ?? accounts[0]?.account_id ?? "",
  );
  const [number, setNumber] = useState(initial?.recipient?.number ?? "");
  const [recipient, setRecipient] = useState(initial?.recipient ?? null);
  const [note, setNote] = useState(initial?.note ?? "");
  const [amount, setAmount] = useState(initial? String(initial?.amount) : "");
  const lookup = useLookUpAccount();

  const from = accounts.find((a) => a.account_id == fromId);

  const available = Number(from?.balance ?? 0);
  const value = parseFloat(amount) || 0;
  const amountError = value > available ? "Not enough in this account" : null;
  const isOwn = accounts.some((a) => a.account_number === number);
  const numberError = isOwn
    ? "That's your own account. Use transfer mode instead"
    : lookupMessage(lookup.error)
  const canVerify =
    number.length === 10 && !isOwn && !recipient && !lookup.isPending;
  const canContinue = Boolean(from && recipient) && value > 0 && !amountError;
  const reset = () => {
    setFromId(accounts?.[0].account_id ?? "");
    lookup.reset();
    setAmount("");
    setNote("");
    setNumber("");
    setRecipient(null);
  };
  const verify = () => {
    lookup.mutate(number, {
      onSuccess: (data) =>
        setRecipient({ number, maskedName: data.maskedName }),
    });
  };
  const changeNumber = (e) => {
    setNumber(e.target.value.replace(/\D/g, ""));
    setRecipient(null);
    lookup.reset();
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="text-gray-500 text-xs font-semibold  ">From</p>
        <CustomDropdown2
          options={accounts.map((a) => ({
            value: a.account_id,
            label: ` ${accountLabel(a)} - ${money(Number(a.balance))}`,
          }))}
          value={fromId}
          onChange={setFromId}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label
          htmlFor="recipient-number"
          className="text-gray-500 text-xs font-semibold  "
        >
          Recipient account number
        </label>
        <div className="relative">
          <input
            id="recipient-number"
            maxLength={10}
            inputMode="numeric"
            placeholder="e.g. 1234567890"
            value={number}
            onChange={changeNumber}
            className="border border-gray-300 w-full bg-white text-gray-500 rounded-md text-xs p-2  focus:outline-none focus:ring-1 focus:ring-gray-500"
          />
          <button
            type="button"
            onClick={verify}
            disabled={!canVerify}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-blue-700 text-xs disabled:text-gray-400 disabled:cursor-not-allowed"
          >
            {lookup.isPending ? "Checking" : "Verify"}
          </button>
        </div>
        {numberError && <p className="text-xs text-red-600">{numberError}</p>}
        {/* Success message */}
      {recipient && (
        <div className="bg-emerald-50 border border-emerald-100 rounded-md p-2 mt-1 flex items-center gap-2 text-emerald-700">
          <Check size={18} />
          <p className="text-sm font-medium">
            Verified: <span className="font-bold">{recipient.maskedName}</span>
          </p>
        </div>
      )}
      </div>
      
      <AmountInput value={amount} onChange={setAmount} error={amountError} />
      <div>
        <label
          htmlFor="transfer-note"
          className="text-gray-500 text-xs font-semibold "
        >
          Note <span className="text-gray-400 text-xs  ">(optional)</span>
        </label>
        <input
          id="transfer-note"
          maxLength={50}
          placeholder="e.g. Rent, dinner share"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="border border-gray-300 w-full bg-white text-gray-500 rounded-md text-xs p-2  focus:outline-none focus:ring-1 focus:ring-gray-500"
        />
      </div>
      <TransferSummary
        rows={[
          ["Available now", money(available)],
          ["This transfer", ` -${money(value)}`],
        ]}
        total={["Left after", money(Number(from?.balance ?? 0) - value)]}
      />
      <div className="flex gap-2">
        <button
          onClick={reset}
          type="button"
          className="border border-gray-300 bg-white hover:bg-gray-50 text-gray-500 rounded-md text-xs p-2 cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-500"
        >
          Reset
        </button>
        <button
          type="button"
          disabled={!canContinue}
          onClick={() =>
            onContinue({
              type: "send",
              from: from,
              recipient:recipient,
              amount: value,
              note: note.trim(),
            })
          }
          className="flex-1 items-center justify-center bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs md:text-sm font-semibold text-white rounded-md cursor-pointer transition-all duration-200
                disabled:pointer-events-none disabled:bg-gray-400"
        >
          Next
        </button>
      </div>
    </div>
  );
};
export default SendForm;
