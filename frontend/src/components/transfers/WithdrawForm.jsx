import { useState } from "react";
import { money, accountLabel } from "@/lib/dealDisplay";

import CustomDropdown2 from "@/components/ui/CustomDropdown2";
import AmountInput from "@/components/transfers/AmountInput";
import TransferSummary from "@/components/transfers/TransferSummary";

const WithdrawForm = ({
  accounts,
  initial,
  onContinue
}) => {
  const [fromId, setFromId] = useState(
    initial?.from?.account_id ?? accounts[0]?.account_id ?? "",
  );

  const [note, setNote] = useState(initial?.note ?? "");
  const [amount, setAmount] = useState(initial ? String(initial?.amount) : "");

  const from = accounts.find((a) => a.account_id == fromId);


  const available = Number(from?.balance ?? 0);
  const value = parseFloat(amount) || 0;
  const amountError = value > available ? "Not enough in this account" : null;
  const canContinue = Boolean(from) && value > 0 && !amountError;
  const reset = () => {
    setFromId(accounts?.[0].account_id ?? "");
    setAmount("");
    setNote("");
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
        <p className="text-gray-500 text-xs font-semibold  ">To</p>
        <div className="border border-gray-300 w-full bg-white text-gray-500 rounded-md text-xs p-2">
          Linked bank
        </div>
      </div>
      <AmountInput value={amount} onChange={setAmount} error={amountError} />
      {/* <div>
        <label
          htmlFor="transfer-note"
          className="text-gray-500 text-xs font-semibold "
        >
          Note <span className="text-gray-400 text-xs  ">(optional)</span>
        </label>
        <input
          id="transfer-note"
          maxLength={50}
          placeholder="e.g. Moving to savings"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="border border-gray-300 w-full bg-white text-gray-500 rounded-md text-xs p-2  focus:outline-none focus:ring-1 focus:ring-gray-500"
        />
      </div> */}
      <TransferSummary
        rows={[
          ["Available now", money(available)],
          ["This withdrawal", ` -${money(amount)}`],
          ["Arrives", "1-7 Business days"],
        ]}
        total={["Left after", money(Number(from?.balance ?? 0) - value)]}
      />
      <div className="flex gap-2">
        <button
          type="button"
          onClick={reset}
          className="border border-gray-300 bg-white hover:bg-gray-50 text-gray-500 rounded-md text-xs p-2 cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-500"
        >
          Reset
        </button>
        <button
          type="button"
          disabled={!canContinue}
          onClick={() =>
            onContinue({
              type: "withdraw",
              from: from,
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
export default WithdrawForm;
