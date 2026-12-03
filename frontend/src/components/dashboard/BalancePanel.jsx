import { money } from "@/lib/dealDisplay";
const COLORS = ["bg-slate-900", "bg-slate-400"];
const BalancePanel = ({ accounts }) => {
  let totalBalance = 0;
  for (const acc of accounts) {
    totalBalance += Number(acc.balance);
  }const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  return (
    <div className="h-full px-6 py-5 rounded-lg bg-white border border-gray-300">
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400 uppercase font-semibold">
          Your Balance
        </span>
        <p className="text-[11px] md:text-xs text-gray-500 items-center flex gap-1">
          available to spend
        </p>
      </div>
      <p className="mt-2 text-gray-900 font-semibold tracking-wide leading-none text-xl md:text-4xl">
        {money(totalBalance)}
      </p>
      <p className="mt-2 text-[11px] md:text-xs text-slate-400 items-center flex gap-1">
        {`across ${accounts?.length} account${accounts?.length > 1 ? "s" : ""}`}
      </p>
      <div className="mt-4 h-1.5 flex gap-1">
        {accounts?.map((account, i) => (
          <div
            key={i}
            className={`rounded-full ${COLORS[i]}`}
            style={{
              width:
                totalBalance > 0
                  ? `${(Number(account?.balance) / totalBalance) * 100}%`
                  : "0%",
            }}
          ></div>
        ))}
      </div>
      <div className="border-t border-gray-300 w-full mt-4 mb-4"></div>
      <div className=" flex flex-col gap-2">
        {accounts.map((account, i) => (
          <div key={i} className="flex items-center justify-between w-full">
            <div className="flex items-center justify-between gap-2 ">
                <p className={`w-1.5 h-1.5 ${COLORS[i]} rounded-full`}></p>
                <div className="flex flex-col gap-1">
                    <p className="text-gray-900 font-medium text-xs md:text-sm">{cap(account.account_type)}</p>
                    <p className="text-gray-500 text-[11px] hidden md:flex items-center">{account?.account_number}</p>
                </div>
            </div>
            <p className="text-gray-900 font-semibold tracking-wide leading-none text-xs md:text-sm">
                {money(account?.balance)}
            </p>
        </div>
        ))}
      </div>
    </div>
  );
};
export default BalancePanel;
