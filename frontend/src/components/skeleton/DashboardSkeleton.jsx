const DashboardSkeleton = () => {
  return (
    <div className="w-full max-w-7xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-2 animate-pulse-slow">
      <div className="flex w-full md:flex-row flex-col items-start gap-2 justify-between">
        <div className="flex flex-col gap-2">
          <div className="bg-gray-200 h-3 w-36 rounded"></div>
          <div className="bg-gray-300 h-5 w-56 rounded"></div>
        </div>
        <div className="bg-gray-300 rounded-md h-8 w-28"></div>
      </div>

      {/* Escrow and Balance card */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          <div className="h-full px-6 py-5 rounded-lg bg-slate-900">
            <div className="flex items-center justify-between">
              <div className="h-3 w-24 bg-gray-700 rounded"></div>
              <div className="h-3 w-30 bg-gray-700 rounded"></div>
            </div>
            <div className="mt-2 h-9 w-50 bg-gray-700 rounded"></div>
            <div className="mt-2 h-3 w-80 bg-gray-700 rounded"></div>
            <div className="mt-4 h-1.5 w-full bg-gray-700 rounded"></div>
            <div className="border-t border-slate-500 w-full mt-4 mb-4"></div>
            <div className=" flex flex-col gap-4">
              {/* Incoming */}
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center justify-between gap-2 ">
                  <div className="w-1.5 h-1.5 bg-gray-700 rounded-full"></div>
                  <div className="h-5 w-30 bg-gray-700 rounded"></div>
                </div>
                <div className="h-5 w-25 bg-gray-700 rounded"></div>
              </div>
              {/* Outgoing */}
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center justify-between gap-2 ">
                  <div className="w-1.5 h-1.5 bg-gray-700 rounded-full"></div>
                  <div className="h-5 w-30 bg-gray-700 rounded"></div>
                </div>
                <div className="h-5 w-25 bg-gray-700 rounded"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="h-full px-6 py-5 rounded-lg bg-white border border-gray-300">
            <div className="flex items-center justify-between">
              <div className="h-3 w-24 bg-gray-200 rounded"></div>
              <div className="h-3 w-30 bg-gray-200 rounded"></div>
            </div>
            <div className="mt-2 h-9 w-50 bg-gray-200 rounded"></div>
            <p className="mt-2 h-3 w-40 bg-gray-200 rounded"></p>
            <div className="mt-4 h-1.5 w-full bg-gray-200 rounded"></div>
            <div className="border-t border-gray-300 w-full mt-4 mb-4"></div>
            <div className=" flex flex-col gap-4">
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center justify-between gap-2 ">
                  <div className="w-1.5 h-1.5 bg-gray-200 rounded-full"></div>
                  <div className="h-5 w-25 bg-gray-200 rounded"></div>
                </div>
                <div className="h-5 w-25 bg-gray-200 rounded"></div>
              </div>
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center justify-between gap-2 ">
                  <div className="w-1.5 h-1.5 bg-gray-100 rounded-full"></div>
                  <div className="h-5 w-25 bg-gray-200 rounded"></div>
                </div>
                <div className="h-5 w-25 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deal section */}
      <div className="mt-4 md:mt-8">
        <div className="flex items-baseline justify-between">
          <div className="bg-gray-300 h-5 w-25 rounded"></div>
          <div className="bg-gray-200 h-5 w-36 rounded"></div>
        </div>
        <div className="mt-2 block border border-gray-300 bg-white rounded-lg grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-gray-200">
          {[1, 2, 3, 4].map((i) => {
            return (
              <div key={i} className="px-6 py-5 flex flex-col gap-3">
                <div className="bg-gray-200 h-3 w-20 rounded"></div>
                <div className="bg-gray-300 h-8 w-8 rounded"></div>
                <p className="bg-gray-200 h-3 w-25 rounded"></p>
              </div>
            );
          })}
        </div>
        <div className="mt-6 flex items-center gap-2">
          <div className="bg-gray-300 h-5 w-25 rounded"></div>

          <div className="rounded-full h-5 w-5 bg-gray-300"></div>
        </div>
        <div className="mt-3 flex flex-col gap-2 ">
          {[1, 2, 3].map((i) => {
            return (
              <div key={i} className="flex items-center gap-4 px-5 py-4 rounded-lg border border-gray-300 bg-white">
                <div className="min-w-0 flex-1">
                  <div className="bg-gray-300 h-4 w-25 rounded"></div>
                  <div className="flex gap-1 mt-0.5">
                    <div className="bg-gray-200 h-3 w-10 rounded"></div>
                    <div className="bg-gray-200 h-3 w-20 rounded"></div>
                    <div className="bg-gray-200 h-3 w-15 rounded"></div>
                  </div>
                </div>
                <div className="bg-gray-200 h-5 w-25 rounded"></div>
                <div className="w-3 h-3 bg-gray-200 rounded-full" />
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          {/* <RecentActivity /> */}
          Recent activity
        </div>
        {/* Move money */}
        <div className="lg:col-span-2 block border border-gray-300 bg-white rounded-lg px-6 py-5 flex flex-col">
          <div className="mb-4 h-3 w-24 bg-gray-200 rounded"></div>

          <div className="flex items-center justify-between py-3">
            <div className="h-3 w-20 bg-gray-200 rounded " />
            <div className="w-3 h-3 bg-gray-200 rounded-full" />
          </div>

          <div className="border-t border-gray-200 w-full"></div>
          <div className="flex items-center justify-between py-3">
            <div className="h-3 w-20 bg-gray-200 rounded " />
            <div className="w-3 h-3 bg-gray-200 rounded-full" />
          </div>
          <div className="border-t border-gray-200 w-full"></div>
          <div className="flex items-center justify-between py-3">
            <div className="h-3 w-20 bg-gray-200 rounded " />
            <div className="w-3 h-3 bg-gray-200 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
export default DashboardSkeleton;
