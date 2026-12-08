const TransferSummary = ({ rows, total }) => {
  return (
    <div>
      <div className="border-t border-b border-gray-200 py-4 flex flex-col gap-2">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between">
            <span className="text-xs text-gray-500">{label}</span>
            <span className="text-xs text-gray-900 font-semibold">{value}</span>
          </div>
        ))}
      </div>
      {total && (
        <div className="flex items-center justify-between py-4">
          <span className="text-xs text-gray-900 font-semibold">
            {total[0]}
          </span>
          <span className="text-xs text-gray-900 font-semibold">
            {total[1]}
          </span>
        </div>
      )}
    </div>
  );
};
export default TransferSummary;
