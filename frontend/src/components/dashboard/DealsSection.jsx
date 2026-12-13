import { Link } from "react-router-dom";
import { MoveRight, Handshake, CheckCircle2, ChevronRight } from "lucide-react";
import { daysUntil, money } from "@/lib/dealDisplay";
const STATS = [
  {
    key: "active",
    label: "Active",
    suffix: "in escrow",
    zero: "nothing in escrow",
  },
  {
    key: "awaitingPayment",
    label: "Awaiting payment",
    suffix: "unpaid",
    zero: "nothing unpaid",
  },
  { key: "completed", label: "Completed", suffix: "settled", zero: "none yet" },
  {
    key: "disputed",
    label: "Disputed",
    suffix: "under review",
    zero: "nothing under review",
  },
];
const ACTION_LABEL = {
  PAY: "Pay now",
  SHIP: "Mark shipped",
  DELIVER: "Mark delivered",
  RELEASE: "Release funds",
  CANCEL_REQUEST: "Review cancellation",
};
const DealsSection = ({ dealStats, needsYou = [] }) => {
  const hasAnyDeal = STATS.some((s) => (dealStats?.[s.key]?.count ?? 0) > 0);
  return (
    <div className="mt-4 md:mt-8">
      <div className="flex items-baseline justify-between">
        <h2 className="text text-gray-900 font-semibold">Your deals</h2>
        <Link
          to="/deals"
          className="text-sm text-blue-500 flex items-center gap-1 hover:text-blue-600 transition-all duration-200"
        >
          View all <MoveRight size={14} />
        </Link>
      </div>
      <div className="mt-2 block border border-gray-300 bg-white rounded-lg  grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-gray-200">
        {STATS.map(({ key, label, suffix, zero }) => {
          const stat = dealStats?.[key] ?? { count: 0, amount: 0 };
          const empty = stat.count === 0;
          return (
            <div key={key} className="px-6 py-5 flex flex-col gap-1">
              <p className="text-xs text-gray-400 uppercase font-semibold">
                {label}
              </p>
              <p
                className={`text-sm md:text-2xl font-semibold ${
                  empty ? "text-gray-500" : "text-gray-900"
                }`}
              >
                {stat.count}
              </p>
              <p
                className={`text-[11px] md:text-xs ${empty ? "text-gray-400" : "text-gray-500"}`}
              >
                {empty ? zero : `${money(stat.amount)} ${suffix}`}
              </p>
            </div>
          );
        })}
      </div>
      {/* needs you */}
      {!hasAnyDeal ? (
        <Empty
          icon={<Handshake size={22} className="text-gray-400" />}
          title="No deals yet."
          sub="Create one and share the link with the other party."
          cta
        />
      ) : needsYou.length === 0 ? (
        <>
          <Heading count={0} />
          <Empty
            icon={<CheckCircle2 size={22} className="text-gray-400" />}
            title="Nothing needs you right now."
            sub="Every open deal is waiting on someone else."
          />
        </>
      ) : (
        <>
          <Heading count={needsYou.length} />
          <div className="mt-3 flex flex-col gap-2 ">
            {needsYou.map((d) => {
              const due = daysUntil(d.due_at);
              const late = due === "overdue";
              return (
                <Link
                  key={d.deal_id}
                  to={`/deals/${d.deal_id}`}
                  className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors rounded-lg border border-gray-300 bg-white"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-gray-900">{d.title}</p>
                    <p className="mt-0.5 text-xs text-gray-500">
                      {money(d.amount)}
                      <span className="hidden sm:inline"> · you're the {d.my_role.toLowerCase()}</span>
                      <span className="sm:hidden"> · {d.my_role === "BUYER" ? "buying" : "selling"}</span>
                      {due && (
                        <span className={late ? "font-semibold text-red-700" : ""}>
                          {" · "}{late ? "overdue" : `due ${due}`}
                        </span>
                      )}
                    </p>
                  </div>
                  <span className="hidden sm:inline shrink-0 text-xs font-semibold text-blue-700">
                    {ACTION_LABEL[d.action] ?? "Open"}
                  </span>
                  <ChevronRight size={16} className="shrink-0 text-gray-400" />
                </Link>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
const Heading = ({ count }) => (
  <div className="mt-6 flex items-center gap-2">
    <h2 className="text-base font-semibold text-gray-900">Needs you</h2>
    {count > 0 && (
      <span className="rounded-full bg-gray-900 px-2 py-0.5 text-[11px] font-semibold text-white">
        {count}
      </span>
    )}
  </div>
);

const Empty = ({ icon, title, sub, cta }) => (
  <div className="mt-3 flex flex-col items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-10 text-center">
    {icon}
    <p className="mt-3 text-sm font-semibold text-gray-900">{title}</p>
    <p className="mt-1 text-xs text-gray-500">{sub}</p>
    {cta && (
      <Link
        to="/deals"
        className="mt-4 rounded-md bg-blue-700 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800"
      >
        Create a deal
      </Link>
    )}
  </div>
);
export default DealsSection;
