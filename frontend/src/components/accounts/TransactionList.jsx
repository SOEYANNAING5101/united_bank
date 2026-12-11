import { useState } from "react";
import { GlobeX } from "lucide-react";
import { useTransactionsHistory } from "@/hooks/useTransactionsHistory";
import { sgDay, monthLabel, dayHeading, sgTime } from "@/lib/dates";
import { money } from "@/lib/dealDisplay";

const FILTERS = [
  ["all", "All"],
  ["in", "In"],
  ["out", "Out"],
];
const afterColon = (s = "") =>
  s.includes(": ") ? s.split(": ").slice(1).join(": ") : s;
const describe = (t) => {
  const out = Number(t.amount) < 0;
  switch (t.transaction_type) {
    case "EXTERNAL_DEPOSIT":
      return { title: "Card deposit", sub: null };
    case "EXTERNAL_WITHDRAWAL":
      return { title: "Withdrawal to linked bank", sub: null };
    case "PEER_TRANSFER":
      return {
        title: out
          ? `Sent to ${t.counterparty}`
          : `Received from ${t.counterparty}`,
        sub: t.description || null,
      };
    case "INTERNAL_TRANSFER":
      return {
        title: out
          ? "Moved to your other account"
          : "Moved from your other account",
        sub: null,
      };
    case "DEAL_HOLD":
      return { title: "Paid into escrow", sub: afterColon(t.description) };
    case "DEAL_RELEASE":
      return { title: "Released from escrow", sub: afterColon(t.description) };
    case "DEAL_REFUND":
      return { title: "Escrow refund", sub: afterColon(t.description) };
    default:
      return { title: t.description || "Transaction", sub: null };
  }
};

const TransactionList = ({ account_id, month, netByDay }) => {
  const [filter, setFilter] = useState("all");
  const tx = useTransactionsHistory(account_id, month, filter);
  const rows = tx.data?.pages.flatMap((p) => p.transactions) ?? [];

  const groups = [];
  for (const t of rows) {
    const day = sgDay(t.created_at);
    const last = groups[groups.length - 1];
    if (last?.day === day) {
      last.items.push(t);
    } else {
      groups.push({ day, items: [t] });
    }
  }
  return (
    <div className="border-t border-gray-300">
      {/* Filter */}
      <div className="flex items-center justify-between px-6 py-4">
        <p className="text-gray-900 font-semibold">Transactions </p>
        <div className="grid grid-cols-3 border border-gray-300 rounded-md overflow-hidden">
          {FILTERS.map(([key, value]) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`min-h-9 text-xs cursor-pointer transition-all duration-200 border-r last:border-r-0 border-gray-300 px-3 py-2 ${
                filter === key
                  ? "text-blue-700 bg-blue-50"
                  : "bg-white text-gray-900 "
              }`}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      {/* Body */}
      {tx.isPending ? (
        <div className="px-4 md:px-6 pb-5 flex flex-col gap-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-10 rounded-md bg-gray-100 animate-pulse-slow"
            />
          ))}
        </div>
      ) : tx.isError ? (
        <div className="h-44 rounded-md flex flex-col gap-3 items-center justify-center">
          <GlobeX size={40} strokeWidth={1.6} className="text-gray-400" />

          <span className="text-sm text-gray-500">Couldn't load transaction list</span>
          <button
            type="button"
            onClick={() => tx.refetch()}
            className="flex items-center bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs text-white rounded-md cursor-pointer transition-all duration-200"
          >
            Try again
          </button>
        </div>
      ) : rows.length === 0 ? (
        <p className="px-4 md:px-6 pb-8 pt-2 text-center text-sm text-gray-500">
          {filter === "all"
            ? `No transactions in ${monthLabel(month)}.`
            : `No money ${filter} in ${monthLabel(month)}.`}
        </p>
      ) : (
        <>
          {groups.map((g) => {
            const net = netByDay[g.day];
            return (
              <div key={g.day}>
                {/* Header */}
                <div className="px-6 py-3 flex items-center justify-between bg-gray-100 border-t border-b border-gray-300">
                  <span className="text-xs font-semibold text-gray-500">
                    {dayHeading(g.day)}
                  </span>
                  {net != null && (
                    <span className="text-xs  text-gray-500">
                      {" "}
                      net {net >= 0 ? "+" : "−"} {money(Math.abs(net))}
                    </span>
                  )}
                </div>
                {/* Lists */}
                {g.items.map((t) => {
                  const amount = Number(t.amount);
                  const { title, sub } = describe(t);
                  return (
                    <div
                      key={t.transaction_id}
                      className="flex items-center justify-between gap-3 px-6 py-4 border-t border-gray-300 first:border-t-0"
                    >
                      <div className="flex flex-col gap-1 flex-1 min-w-0">
                        <p className="text-sm text-gray-900 font-semibold truncate">
                          {title}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {[sub, sgTime(t.created_at)]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      </div>
                      <p className="shrink-0 whitespace-nowrap text-gray-900 font-semibold text-sm">
                        {amount > 0 ? "+" : "-"} {money(Math.abs(amount))}
                      </p>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </>
      )}
      {rows.length > 0 &&
        (tx.hasNextPage ? (
          <div className="flex py-4 items-center justify-center border-t border-gray-300">
            <button
              type="button"
              onClick={() => tx.fetchNextPage()}
              disabled={tx.isFetchingNextPage}
              className="border border-gray-300 bg-white hover:bg-gray-50 text-gray-500 rounded-md text-xs p-2 cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-500"
            >
              {tx.isFetchingNextPage ? "Loading…" : "Load more"}
            </button>
          </div>
        ) : (
          <div className="flex py-6 items-center justify-center border-t border-gray-300 text-xs text-gray-500">
            That's everything for {monthLabel(month)}.
          </div>
        ))}
    </div>
  );
};
export default TransactionList;
