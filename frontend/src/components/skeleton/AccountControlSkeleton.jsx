const Bar = ({ className = "" }) => (
  <div className={`rounded bg-gray-200 animate-pulse-slow ${className}`} />
);

const AccountControlSkeleton = () => (
  <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-2" aria-busy="true">
    <span className="sr-only" role="status">Loading accounts…</span>

    {/* Header: title + Open account (desktop) */}
    <div className="flex items-center justify-between gap-1 mb-2" aria-hidden="true">
      <div className="flex flex-col gap-2">
        <p className="md:text-2xl text-xl font-semibold">Accounts</p>
        <Bar className="w-56 md:w-72 h-3" />
      </div>
      <Bar className="hidden md:block w-32 h-8 rounded-md" />
    </div>

    {/* Total card */}
    <div className="border border-gray-300 bg-white rounded-lg px-6 py-5" aria-hidden="true">
      <Bar className="w-44 h-3" />
      <Bar className="mt-3 w-32 md:w-40 h-6 md:h-7" />
    </div>

    {/* Desktop: table */}
    <div className="hidden md:block bg-white border border-gray-300 rounded-lg overflow-hidden" aria-hidden="true">
      <div className="grid grid-cols-12 gap-4 py-5 bg-gray-100 border-b border-gray-300">
        <div className="col-span-4 px-6"><Bar className="w-16 h-3 bg-gray-300" /></div>
        <div className="col-span-2 px-6"><Bar className="w-20 h-3 bg-gray-300" /></div>
        <div className="col-span-2 px-6"><Bar className="w-16 h-3 bg-gray-300" /></div>
        <div className="col-span-2 px-6"><Bar className="w-20 h-3 bg-gray-300" /></div>
        <div className="col-span-2 px-6 flex justify-end"><Bar className="w-16 h-3 bg-gray-300" /></div>
      </div>
      {[0, 1].map((i) => (
        <div key={i} className={`grid grid-cols-12 items-center gap-4 py-5 ${i === 0 ? "border-b border-gray-300" : ""}`}>
          <div className="col-span-4 px-6 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Bar className="w-20 h-4" />
              <Bar className="w-12 h-4" />
            </div>
            <Bar className="w-14 h-3" />
          </div>
          <div className="col-span-2 px-6"><Bar className="w-20 h-3.5" /></div>
          <div className="col-span-2 px-6"><Bar className="w-20 h-3.5" /></div>
          <div className="col-span-2 px-6"><Bar className="w-20 h-3.5" /></div>
          <div className="col-span-2 px-6 flex justify-end"><Bar className="w-20 h-4" /></div>
        </div>
      ))}
    </div>

    {/* Mobile: cards */}
    <div className="md:hidden flex flex-col gap-3" aria-hidden="true">
      {[0, 1].map((i) => (
        <div key={i} className="bg-white border border-gray-300 rounded-lg">
          <div className="flex items-center justify-between gap-2 px-6 py-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Bar className="w-20 h-4" />
                <Bar className="w-12 h-4" />
              </div>
              <Bar className="w-14 h-3" />
            </div>
            <div className="flex flex-col gap-2 items-end">
              <Bar className="w-14 h-3" />
              <Bar className="w-20 h-4" />
            </div>
          </div>
          <div className="px-6 py-5 border-t border-b border-dashed border-gray-300 flex flex-col gap-3">
            <Bar className="w-28 h-3" />
            {[0, 1, 2].map((j) => (
              <div key={j} className="flex justify-between">
                <Bar className="w-20 h-3" />
                <Bar className="w-20 h-3" />
              </div>
            ))}
          </div>
          <div className="px-6 py-5 flex justify-between">
            <Bar className="w-24 h-4" />
            <Bar className="w-4 h-4" />
          </div>
        </div>
      ))}
      <Bar className="h-11 rounded-md" />
    </div>
  </div>
);

export default AccountControlSkeleton;