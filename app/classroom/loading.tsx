export default function ClassroomLoading() {
  return (
    <div className="min-h-screen bg-[#fcf9f4] px-6 py-10">
      <div className="mx-auto grid max-w-[1320px] gap-8 xl:grid-cols-[1.08fr_0.92fr]">
        {/* Main lesson area */}
        <section className="space-y-6">
          {/* Progress bar skeleton */}
          <div className="heritage-panel p-5">
            <div className="flex items-center gap-5">
              <div className="h-10 w-10 animate-pulse rounded-full bg-[#e5e2dd]" />
              <div className="h-3 flex-1 animate-pulse rounded-full bg-[#e5e2dd]" />
              <div className="h-8 w-16 animate-pulse rounded-full bg-[#e5e2dd]" />
            </div>
          </div>

          {/* Prompt area skeleton */}
          <div className="heritage-panel overflow-hidden bg-[#f6f3ee] p-10 sm:p-14">
            <div className="space-y-10 text-center">
              <div className="space-y-4">
                <div className="mx-auto h-4 w-40 animate-pulse rounded-full bg-[#e5e2dd]" />
                <div className="mx-auto h-12 w-72 animate-pulse rounded-full bg-[#e5e2dd]" />
                <div className="mx-auto h-4 w-64 animate-pulse rounded-full bg-[#e5e2dd]" />
              </div>

              {/* Play button skeleton */}
              <div className="flex justify-center">
                <div className="h-24 w-24 animate-pulse rounded-full bg-[#e5e2dd]" />
              </div>

              {/* Answer options skeleton */}
              <div className="grid gap-4 md:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="rounded-[1.7rem] border-2 border-[#e5e2dd] p-6">
                    <div className="flex items-center gap-4">
                      <div className="h-11 w-11 animate-pulse rounded-[1rem] bg-[#e5e2dd]" />
                      <div className="h-5 w-32 animate-pulse rounded-full bg-[#e5e2dd]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sidebar */}
        <aside className="space-y-6 xl:pt-20">
          <div className="heritage-panel overflow-hidden">
            <div className="h-52 animate-pulse bg-[#e5e2dd]" />
            <div className="space-y-5 p-6">
              <div className="h-6 w-40 animate-pulse rounded-full bg-[#e5e2dd]" />
              <div className="space-y-2">
                <div className="h-3 w-full animate-pulse rounded-full bg-[#e5e2dd]" />
                <div className="h-3 w-5/6 animate-pulse rounded-full bg-[#e5e2dd]" />
                <div className="h-3 w-2/3 animate-pulse rounded-full bg-[#e5e2dd]" />
              </div>
            </div>
          </div>

          <div className="heritage-panel p-6">
            <div className="flex items-center justify-between">
              <div className="h-4 w-28 animate-pulse rounded-full bg-[#e5e2dd]" />
              <div className="h-4 w-10 animate-pulse rounded-full bg-[#e5e2dd]" />
            </div>
            <div className="mt-5 grid grid-cols-5 gap-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-11 animate-pulse rounded-full bg-[#e5e2dd]" />
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
