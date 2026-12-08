import TransferFormSkeleton from "@/components/skeleton/TransferFormSkeleton";
const TransferPageSkeleton = () => {
  return (
    <div className="w-full max-w-[640px] mx-auto p-4 pb-20 mt-15 flex flex-col gap-2 animate-pulse-slow">
      <div className="flex flex-col w-full items-start gap-1 mb-2">
        <div className="bg-gray-200 h-8 w-20 rounded"></div>
        <div className="bg-gray-200 h-3 w-80 rounded"></div>
      </div>
      <div>
        <div className="border-b border-gray-200 flex">
          {[0, 1, 2, 3].map((t) => (
            <div key={t} className="flex-1 py-3.5 flex justify-center ">
              <div className="bg-gray-200 w-14 h-5 rounded"></div>
            </div>
          ))}
        </div>
        <div className="bg-gray-200 h-3 w-80 rounded mt-2.5 mb-2.5"></div>
      </div>
      <div className="bg-white rounded-lg px-6 py-5 border border-gray-300 w-full">
        <TransferFormSkeleton />
      </div>
      
    </div>
  );
};

export default TransferPageSkeleton;
