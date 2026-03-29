export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-[#fcf9f4] px-6 py-10">
      <div className="mx-auto max-w-[1400px] space-y-8">
        {/* Header skeleton */}
        <div className="space-y-4">
          <div className="h-4 w-36 animate-pulse rounded-full bg-[#e5e2dd]" />
          <div className="h-12 w-80 animate-pulse rounded-full bg-[#e5e2dd]" />
          <div className="h-5 w-96 animate-pulse rounded-full bg-[#e5e2dd]" />
        </div>

        {/* Stat tiles */}
        <div className="grid gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="heritage-panel px-5 py-5">
              <div className="h-4 w-24 animate-pulse rounded-full bg-[#e5e2dd]" />
              <div className="mt-4 h-8 w-16 animate-pulse rounded-full bg-[#e5e2dd]" />
            </div>
          ))}
        </div>

        {/* Main content grid */}
        <section className="grid gap-8 xl:grid-cols-[1.08fr_0.92fr]">
          {/* Lesson cards skeleton */}
          <div className="heritage-panel p-8">
            <div className="space-y-3">
              <div className="h-4 w-24 animate-pulse rounded-full bg-[#e5e2dd]" />
              <div className="h-7 w-64 animate-pulse rounded-full bg-[#e5e2dd]" />
              <div className="h-4 w-full max-w-md animate-pulse rounded-full bg-[#e5e2dd]" />
            </div>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="rounded-[1.8rem] bg-[#f6f3ee] p-5">
                  <div className="h-4 w-16 animate-pulse rounded-full bg-[#e5e2dd]" />
                  <div className="mt-5 h-6 w-40 animate-pulse rounded-full bg-[#e5e2dd]" />
                  <div className="mt-3 space-y-2">
                    <div className="h-3 w-full animate-pulse rounded-full bg-[#e5e2dd]" />
                    <div className="h-3 w-3/4 animate-pulse rounded-full bg-[#e5e2dd]" />
                  </div>
                  <div className="mt-6 flex justify-between">
                    <div className="h-4 w-20 animate-pulse rounded-full bg-[#e5e2dd]" />
                    <div className="h-4 w-12 animate-pulse rounded-full bg-[#e5e2dd]" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Review queue skeleton */}
          <div className="space-y-6">
            <div className="heritage-panel p-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 animate-pulse rounded-full bg-[#e5e2dd]" />
                <div className="space-y-2">
                  <div className="h-4 w-28 animate-pulse rounded-full bg-[#e5e2dd]" />
                  <div className="h-3 w-48 animate-pulse rounded-full bg-[#e5e2dd]" />
                </div>
              </div>
              <div className="mt-5 grid grid-cols-7 gap-2">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div key={i} className="h-12 animate-pulse rounded-full bg-[#e5e2dd]" />
                ))}
              </div>
            </div>

            <div className="heritage-panel p-6">
              <div className="flex items-center justify-between">
                <div className="h-5 w-28 animate-pulse rounded-full bg-[#e5e2dd]" />
                <div className="h-5 w-5 animate-pulse rounded-full bg-[#e5e2dd]" />
              </div>
              <div className="mt-5 space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="rounded-[1.5rem] bg-[#f6f3ee] px-4 py-4">
                    <div className="h-5 w-48 animate-pulse rounded-full bg-[#e5e2dd]" />
                    <div className="mt-2 h-4 w-32 animate-pulse rounded-full bg-[#e5e2dd]" />
                    <div className="mt-1 h-3 w-24 animate-pulse rounded-full bg-[#e5e2dd]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
