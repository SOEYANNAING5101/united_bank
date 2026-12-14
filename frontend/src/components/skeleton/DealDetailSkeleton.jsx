const Bar = ({ className = "" }) => (
  <div className={`rounded animate-pulse-slow ${className}`} />
);

const DealDetailSkeleton = () => (
  <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-2" aria-busy="true">
    <span className="sr-only" role="status">Loading deal…</span>
    <div aria-hidden="true" className="flex flex-col gap-2">
      {/* Back link */}
      <Bar className="w-28 h-4 bg-gray-200" />

      {/* Header card */}
      <div className="border border-gray-300 bg-white rounded-lg px-6 py-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <Bar className="w-40 h-4 bg-gray-200" />
            <Bar className="w-56 h-3 bg-gray-100" />
          </div>
          <div className="flex flex-col items-end gap-2">
            <Bar className="w-20 h-4 bg-gray-200" />
            <Bar className="w-16 h-4 rounded-full bg-gray-100" />
          </div>
        </div>
        <div className="border-t border-gray-200 mt-4 mb-2" />
        <Bar className="w-44 h-3 bg-gray-100" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 items-start">
        <div className="flex flex-col gap-2 md:col-span-2">
          {/* Timeline */}
          <div className="border border-gray-300 bg-white rounded-lg px-6 py-5">
            <Bar className="w-16 h-3 bg-gray-200" />
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex gap-3 mt-4">
                <Bar className="w-2.5 h-2.5 rounded-full bg-gray-200 mt-1" />
                <div className="flex flex-col gap-1.5">
                  <Bar className="w-32 h-3 bg-gray-200" />
                  <Bar className="w-44 h-2.5 bg-gray-100" />
                </div>
              </div>
            ))}
          </div>
          {/* Details */}
          <div className="border border-gray-300 bg-white rounded-lg px-6 py-5">
            <Bar className="w-14 h-3 bg-gray-200" />
            <div className="grid grid-cols-2 gap-4 mt-3">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="flex flex-col gap-1.5">
                  <Bar className="w-20 h-2.5 bg-gray-100" />
                  <Bar className="w-28 h-3 bg-gray-200" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Your move */}
        <div className="border border-gray-300 bg-white rounded-lg px-6 py-5 flex flex-col gap-3">
          <Bar className="w-20 h-3 bg-gray-200" />
          <Bar className="w-full h-3 bg-gray-100" />
          <Bar className="w-3/4 h-3 bg-gray-100" />
          <Bar className="w-full h-9 rounded-md bg-gray-200 mt-2" />
          <Bar className="w-full h-9 rounded-md bg-gray-100" />
        </div>
      </div>
    </div>
  </div>
);

export default DealDetailSkeleton;