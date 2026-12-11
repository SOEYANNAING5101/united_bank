const Bar = ({ className = "" }) => (
  <div className={`rounded animate-pulse-slow ${className}`} />
);

const AccountDetailsSkeleton = () => (
  <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-4" aria-busy="true">
    <span className="sr-only" role="status">Loading account…</span>

    {/* Top bar: back link + buttons */}
    <div className="flex items-center justify-between gap-2" aria-hidden="true">
      <Bar className="w-32 h-4 bg-gray-200" />
      <div className="flex gap-1">
        <Bar className="w-28 h-8 bg-gray-200 rounded-md" />
        <Bar className="w-9 h-8 bg-gray-200 rounded-md" />
      </div>
    </div>

    {/* Stats card + limits card */}
    <div className="grid grid-cols-1 md:grid-cols-9 gap-4" aria-hidden="true">
      {/* Dark stats card */}
      <div className="md:col-span-4 px-6 py-5 rounded-lg bg-slate-900 flex flex-col">
        <div className="flex items-center justify-between">
          <Bar className="w-28 h-3 bg-slate-700" />
          <Bar className="w-14 h-4 bg-slate-700 rounded-full" />
        </div>
        <Bar className="mt-4 md:mt-5 w-40 md:w-52 h-7 md:h-9 bg-slate-700" />
        <div className="flex gap-6 mt-5 md:mt-7 mb-2 md:mb-10">
          <div className="flex flex-col gap-1.5">
            <Bar className="w-14 h-2.5 bg-slate-800" />
            <Bar className="w-20 h-3 bg-slate-700" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Bar className="w-14 h-2.5 bg-slate-800" />
            <Bar className="w-24 h-3 bg-slate-700" />
          </div>
        </div>
        <div className="mt-auto border-t border-slate-700 pt-3 flex justify-between">
          <div className="flex flex-col gap-1.5">
            <Bar className="w-20 h-2.5 bg-slate-800" />
            <Bar className="w-24 h-3.5 bg-slate-700" />
          </div>
          <div className="flex flex-col gap-1.5 items-end">
            <Bar className="w-20 h-2.5 bg-slate-800" />
            <Bar className="w-24 h-3.5 bg-slate-700" />
          </div>
        </div>
      </div>

      {/* Limits card */}
      <div className="md:col-span-5 bg-white border border-gray-300 rounded-lg">
        <div className="px-6 py-5 flex items-center justify-between">
          <Bar className="w-32 h-4 bg-gray-200" />
          <Bar className="w-12 h-3.5 bg-gray-200" />
        </div>
        <div className="px-6 py-5 border-t border-gray-300 flex justify-between">
          <Bar className="w-24 h-3.5 bg-gray-200" />
          <Bar className="w-20 h-3.5 bg-gray-200" />
        </div>
        {[0, 1].map((i) => (
          <div key={i} className="px-6 py-5 border-t border-gray-300 flex flex-col gap-2.5">
            <div className="flex justify-between">
              <Bar className="w-20 h-3.5 bg-gray-200" />
              <Bar className="w-36 h-3.5 bg-gray-200" />
            </div>
            <Bar className="w-full h-1.5 bg-gray-100 rounded-full" />
          </div>
        ))}
      </div>
    </div>

    {/* Activity card */}
    <div className="bg-white border border-gray-300 rounded-lg" aria-hidden="true">
      <div className="px-6 py-5 flex items-center justify-between">
        <Bar className="w-20 h-4 bg-gray-200" />
        <div className="flex items-center gap-3">
          <Bar className="w-8 h-8 bg-gray-200 rounded-md" />
          <Bar className="w-28 h-4 bg-gray-200" />
          <Bar className="w-8 h-8 bg-gray-200 rounded-md" />
        </div>
      </div>
      <div className="px-6 pb-6">
        <Bar className="w-36 h-2.5 bg-gray-200 mb-3" />
        <Bar className="w-full h-48 bg-gray-100 rounded-md" />
      </div>
      <div className="border-t border-gray-300 px-6 py-4 flex items-center justify-between">
        <Bar className="w-28 h-4 bg-gray-200" />
        <Bar className="w-36 h-9 bg-gray-200 rounded-md" />
      </div>
      {[0, 1, 2].map((i) => (
        <div key={i} className="px-6 py-4 border-t border-gray-300 flex items-center justify-between gap-4">
          <div className="flex flex-col gap-2">
            <Bar className="w-40 h-3.5 bg-gray-200" />
            <Bar className="w-24 h-2.5 bg-gray-100" />
          </div>
          <Bar className="w-20 h-3.5 bg-gray-200" />
        </div>
      ))}
    </div>
  </div>
);

export default AccountDetailsSkeleton;