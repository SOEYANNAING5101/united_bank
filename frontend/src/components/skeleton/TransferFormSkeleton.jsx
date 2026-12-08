const TransferFormSkeleton = () => {
  return (
    <div className="flex flex-col gap-4 animate-pulse-slow" aria-hidden='true'>
      <div className="flex flex-col gap-1">
        <div className="bg-gray-200 rounded w-12 h-3"></div>
        <div className="bg-gray-200 rounded-md  h-9 w-full "></div>
      </div>
      <div className="flex flex-col gap-1">
        <div className="bg-gray-200 rounded w-5 h-3"></div>
        <div className="bg-gray-200 rounded-md  h-9 w-full "></div>
      </div>
      <div
        className="flex flex-col items-center justify-center gap-2.5 w-full px-4 py-3 rounded-md border border-gray-300"
      >
        <div className="bg-gray-200 rounded w-12 h-2.5"></div>
        <div className="bg-gray-200 rounded w-35 h-7"></div>
        <div className="flex justify-center gap-3 md:gap-4 mb-2">
          {[1, 2, 3].map((val) => (
            <div key={val} className="bg-gray-200 rounded-full  w-12 h-5"></div>
          ))}
        </div>
      </div>
      <div>
        <div className="border-t border-b border-gray-200 py-4 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <div className="bg-gray-200 rounded w-24 h-2.5"></div>
            <div className="bg-gray-200 rounded w-15 h-2.5"></div>
          </div>
          <div className="flex items-center justify-between">
            <div className="bg-gray-200 rounded w-28 h-2.5"></div>
            <div className="bg-gray-200 rounded w-12 h-2.5"></div>
          </div>
          <div className="flex items-center justify-between">
            <div className="bg-gray-200 rounded w-18 h-2.5"></div>
            <div className="bg-gray-200 rounded w-20 h-2.5"></div>
          </div>
        </div>
      </div>
      <div className="flex gap-2">
        <div className="w-16 bg-gray-200 rounded-md h-9"></div>
        <div className="flex-1 bg-gray-200 rounded-md h-9"></div>
      </div>
    </div>
  );
};
export default TransferFormSkeleton;
