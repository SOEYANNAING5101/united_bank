const Bar = ({ className = "" }) => (
  <div className={`rounded animate-pulse-slow ${className}`} />
);

const DealListSkeleton = ({ count = 4 }) => (
  <div className="flex flex-col gap-2 py-4" aria-busy="true">
    <span className="sr-only" role="status">Loading deals…</span>
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="border border-gray-300 bg-white rounded-lg px-6 py-5" aria-hidden="true">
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
        <div className="border-t border-gray-200 mt-3 mb-2" />
        <Bar className="w-44 h-3 bg-gray-100" />
      </div>
    ))}
  </div>
);

export default DealListSkeleton;