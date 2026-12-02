import { Lock, Dot } from "lucide-react";
import { money } from "@/lib/dealDisplay";

const EscrowPanel = ({ escrow }) => {
  const {
    activeCount,
    incoming,
    incomingCount,
    nextDeadline,
    outgoing,
    outgoingCount,
    total,
  } = escrow || {};
  const daysUntil = (iso) => {
    const ms = new Date(iso).getTime() - Date.now();
    const days = Math.ceil(ms / 86400000);
    if (days < 0) return "overdue";
    if (days == 0) return "today";
    if (days == 1) return "tomorrow";
    return `in ${days} days`;
  };
  const inPct = total > 0 ? (incoming / total) * 100 : 0;
  return (
    <div className="h-full px-6 py-5 rounded-lg bg-slate-900">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400 uppercase font-semibold">
          IN ESCROW
        </span>
        <p className="text-[11px] md:text-xs text-slate-400 items-center flex gap-1">
          <Lock size={12} /> held separately
        </p>
      </div>
      <p className="mt-2 text-white font-semibold tracking-wide leading-none text-xl md:text-4xl">
        {money(total)}
      </p>
      <p className="mt-2 text-[11px] md:text-xs text-slate-400 items-center flex gap-1">
        across {activeCount} active deal{activeCount === 1 ? "" : "s"}
        <Dot size={10} />
        next release {daysUntil(nextDeadline)}
      </p>
      <div className="mt-4 flex gap-1 h-1.5">
        <div
          className="rounded-full bg-blue-400"
          style={{ width: `${inPct}%` }}
        />
        <div className="rounded-full bg-blue-600 flex-1" />
      </div>
      <div className="border-t border-slate-500 w-full mt-4 mb-4"></div>
      <div className=" flex flex-col gap-2">
        {/* Incoming */}
        <div className="flex items-center justify-between w-full">
            <div className="flex items-center justify-between gap-2 ">
                <p className="w-1.5 h-1.5 bg-blue-400 rounded-full"></p>
                <div className="flex flex-col gap-1">
                    <p className="text-white font-medium text-xs md:text-sm">Coming to you</p>
                    <p className="text-slate-400 text-[11px] hidden md:flex items-center gap-1">{`${incomingCount} deal${incomingCount>1?"s":""} selling `}<Dot size={10} /> buyer paid, not released yet</p>
                </div>
            </div>
            <p className="text-white font-semibold tracking-wide leading-none text-xs md:text-sm">
                {money(incoming)}
            </p>
        </div>
        {/* Outgoing */}
        <div className="flex items-center justify-between w-full ">
            <div className="flex items-center justify-between gap-2">
                <p className="w-1.5 h-1.5 bg-blue-600 rounded-full"></p>
                <div className="flex flex-col gap-1">
                    <p className="text-white font-medium text-xs md:text-sm">Your money held</p>
                    <p className="text-slate-400 text-[11px] hidden md:flex items-center gap-1">{`${outgoingCount} deal${outgoingCount>1?"s":""} buying `}<Dot size={10} /> not released to seller yet</p>
                </div>
            </div>
            <p className="text-white font-semibold tracking-wide leading-none text-xs md:text-sm">
                {money(outgoing)}
            </p>
        </div>
      </div>
    </div>
  );
};
export default EscrowPanel;
