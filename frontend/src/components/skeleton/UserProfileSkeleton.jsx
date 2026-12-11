const Bar = ({ className = "" }) => (
  <div className={`rounded animate-pulse-slow ${className}`} />
);

// One label + value pair, same size as <Field>
const FieldBar = ({ w = "w-28", full }) => (
  <div className={`flex flex-col gap-2 ${full ? "sm:col-span-2" : ""}`}>
    <Bar className="w-20 h-2.5 bg-gray-200" />
    <Bar className={`${w} h-4 bg-gray-300`} />
  </div>
);

// Card with a header (title + right-hand action) and a 2-column field grid
const CardBar = ({ titleW, actionW = "w-10", children }) => (
  <div className="mt-3.5 bg-white border border-gray-200 rounded-xl">
    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
      <Bar className={`${titleW} h-4 bg-gray-300`} />
      <Bar className={`${actionW} h-3.5 bg-gray-200`} />
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 p-6">{children}</div>
  </div>
);

const UserProfileSkeleton = () => (
  <div className="mt-15 max-w-4xl mx-auto px-4 pt-8 pb-16" aria-busy="true">
    <span className="sr-only" role="status">Loading profile…</span>

    <div aria-hidden="true">
      {/* Title + subtitle */}
      <Bar className="w-28 h-7 bg-gray-300" />
      <Bar className="mt-3 w-64 max-w-full h-4 bg-gray-200" />

      {/* Identity card */}
      <div className="mt-6 bg-white border border-gray-200 rounded-xl p-6 flex flex-wrap items-center gap-4 md:gap-5">
        <Bar className="w-15 h-15 shrink-0 rounded-full bg-gray-300" />
        <div className="flex-1 min-w-0 flex flex-col gap-2">
          <Bar className="w-40 h-5 bg-gray-300" />
          <Bar className="w-52 max-w-full h-3.5 bg-gray-200" />
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <Bar className="w-32 h-7 rounded-full bg-gray-200" />
          <Bar className="w-28 h-3 bg-gray-200" />
        </div>
      </div>

      {/* Personal details */}
      <CardBar titleW="w-32" actionW="w-36">
        <FieldBar w="w-36" />
        <FieldBar w="w-24" />
      </CardBar>

      {/* Contact */}
      <CardBar titleW="w-20">
        <FieldBar w="w-28" />
        <FieldBar w="w-16" />
        <FieldBar w="w-72 max-w-full" full />
        <FieldBar w="w-24" />
        <FieldBar w="w-24" />
      </CardBar>

      {/* Financial profile */}
      <CardBar titleW="w-36">
        <FieldBar w="w-24" />
        <FieldBar w="w-20" />
        <FieldBar w="w-16" full />
      </CardBar>
    </div>
  </div>
);

export default UserProfileSkeleton;