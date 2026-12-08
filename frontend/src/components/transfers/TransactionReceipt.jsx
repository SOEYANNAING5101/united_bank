import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { money } from "@/lib/dealDisplay";
const TransactionReceipt = ({
  amount,
  kind,
  sign,
  verb,
  status,
  from,
  to,
  reference,
  lines,
  againLabel,
  onAgain,
  onDone,
}) => {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(reference);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(()=>setCopyFailed(false),2000)
    }
  };
  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white rounded-lg px-6 py-5 border border-gray-300 w-full">
        <h1 className="text-center text-lg text-blue-700 tracking-wider font-semibold">
          Vouch
        </h1>
        <h2 className="text-center mb-4 text-gray-500 text-[11px] uppercase font-semibold">
          {kind}
        </h2>
        <div className="flex flex-col py-6 items-center border-dashed border-t-2 border-b-2 border-gray-200">
          <p className="text-gray-900 text-2xl font-semibold mb-1">
            {sign}
            {money(amount)}
          </p>
          <p className="text-gray-500 text-xs">{verb}</p>
          <div
            className={`mt-2 text-xs uppercase font-semibold border px-2 py-0.5 ${
              status === "PROCESSING"
                ? "text-amber-600 border-amber-500 bg-amber-50"
                : "text-green-500 border-green-500 bg-green-50"
            }`}
          >
            {status}
          </div>
        </div>
        {/* Body */}
        <div className="py-6 flex flex-col gap-2 border-dashed border-b-2 border-gray-200">
          <div>
            <label className="text-center mb-4 text-gray-400 text-[11px] uppercase font-semibold">
              From
            </label>
            <div className="flex gap-2 items-center justify-between">
              <span className="text-gray-900 text-xs font-semibold">
                {from.name}
              </span>
              {from.last4 && (
                <span className="text-gray-900 text-xs font-semibold">
                  ...{from.last4}
                </span>
              )}
            </div>
          </div>
          <div>
            <label className="text-center mb-4 text-gray-400 text-[11px] uppercase font-semibold">
              TO
            </label>
            <div className="flex gap-2 items-center justify-between">
              <span className="text-gray-900 text-xs font-semibold">
                {to.name}
              </span>
              {to.last4 && (
                <span className="text-gray-900 text-xs font-semibold">
                  ...{to.last4}
                </span>
              )}
            </div>
          </div>
        </div>
        {/* Summary */}
        <div className="py-6 flex flex-col gap-2 border-dashed border-b-2 border-gray-200">
          {lines.map(([label, value]) => (
            <div
              key={label}
              className="flex gap-2 items-center justify-between"
            >
              <span className="text-center text-gray-500 text-xs ">
                {label}
              </span>
              <span className="text-center text-gray-900 text-xs truncate">
                {value}
              </span>
            </div>
          ))}
        </div>
        <h2 className="text-gray-400 text-xs uppercase text-center py-4 md:py-6 border-dashed border-b-2 border-gray-200">
          Vouch.app
        </h2>

        <div className="flex gap-2 mt-4">
          <button
            onClick={onAgain}
            className="w-full border border-gray-300 bg-white hover:bg-gray-50 text-gray-500 rounded-md text-xs p-2 cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-500"
          >
            {againLabel}
          </button>
          <button
            type="button"
            onClick={onDone}
            className="w-full flex items-center justify-center bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs md:text-sm font-semibold text-white rounded-md cursor-pointer transition-all duration-200
                disabled:pointer-events-none disabled:bg-gray-400"
          >
            Back to dashboard
          </button>
        </div>
        {reference && (
          <div className="mt-2 flex justify-center text-gray-500 text-[11px]">
            <button
              onClick={copy}
              className="flex items-center justify-center gap-1 cursor-pointer hover:text-gray-600"
            >
              {copied ? <Check size={10} /> : <Copy size={10} />}
              {copied ? "Copied" : copyFailed ? "Couldn't" : "Copy reference"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default TransactionReceipt;
