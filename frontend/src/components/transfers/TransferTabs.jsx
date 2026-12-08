export const TABS = [
  { key: "deposit", label: "Deposit", note: "Top up a Vouch account with a debit or credit card." },
  { key: "send", label: "Send", note: "Pay another Vouch user by their account number." },
  { key: "transfer", label: "Transfer", note: "Shift money between two of your own accounts. Instant, no fee." },
  { key: "withdraw", label: "Withdraw", note: "Move money out to the bank account linked through Stripe." },
];
const TransferTabs = ({active,onChange}) =>{
    const current = TABS.find((t)=>t.key === active)
    return (
        <div>
            <div className="border-b border-gray-200 flex">
                {TABS.map((t)=>(
                    <button 
                    key={t.key}
                    onClick={()=>onChange(t.key)}
                    className={`flex-1 py-3 text-sm font-semibold border-b-2 cursor-pointer transition-all duration-200 ${
                        active === t.key 
                        ? "text-blue-700 border-blue-700"
                        :"text-gray-500 border-transparent hover:text-gray-600"
                    }`}>
                        {t.label}
                    </button>
                ))}

            </div>
            <p className="text-gray-500 text-xs py-2">{current?.note}</p>
        </div>
    )
}
export default TransferTabs;