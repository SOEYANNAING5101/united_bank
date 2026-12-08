import { AlertCircle } from "lucide-react";
const AmountInput = ({ value, onChange, error }) => {
      const handleQuickAdd = (valueToAdd) => {
    const currentAmount = parseFloat(value) || 0;
    onChange(String(Math.round((currentAmount + valueToAdd)*100)/100));
  };
    const handleAmountChange = (e) => {
    const value = e.target.value;
    if (value === "" || /^\d{0,7}(\.\d{0,2})?$/.test(value)) {
      onChange(value);
    }
  };
  return (
    <div className="">
    
      <div
        className={`flex flex-col items-center justify-center w-full px-4 py-3 rounded-md  ${
          error
            ? "border border-red-400 focus:ring-red-500"
            : "border border-gray-300  "
        }`}
      >
        <label className="text-gray-500 text-xs">
          Amount
        </label>
        <div className="flex justify-center items-center mb-3">
          <span className="text-gray-900 text-2xl mr-1 font-bold">
            $
          </span>
          <input
            value={value}
            inputMode="decimal"
            onChange={handleAmountChange}
            className="text-2xl font-bold text-gray-900 w-full max-w-[200px] bg-transparent text-center placeholder-gray-300 focus:outline-none p-2"
            placeholder="0.00"
            required
          ></input>
        </div>
        <div className="flex justify-center gap-3 md:gap-4 mb-2">
          {[100, 500, 1000].map((val) => (
            <button
              key={val}
              type="button"
              onClick={()=>handleQuickAdd(val)}
              className="px-2.5 text-xs transition-colors cursor-pointer py-1 bg-white border border-gray-300 rounded-full hover:bg-gray-50 hover:border-gray-400"
            >
              +${val}
            </button>
          ))}
        </div>
      </div>
      {/* Error message for amount */}
      {error && (
        <div className="mt-1 text-red-400 flex gap-2 items-center">
          <AlertCircle size={14} />
          <span className="text-xs">{error}</span>
        </div>
      )}
    </div>
  );
};
export default AmountInput;
