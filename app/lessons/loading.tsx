export default function LessonsLoading() {
  return (
    <div className="min-h-screen bg-[#fcf9f4] px-6 py-10">
      <div className="mx-auto max-w-[1400px] space-y-8">
        {/* Page header skeleton */}
        <div className="space-y-3">
          <div className="h-8 w-36 animate-pulse rounded-full bg-[#e5e2dd]" />
          <div className="h-4 w-80 animate-pulse rounded-full bg-[#e5e2dd]" />
        </div>

        {/* Lesson cards grid */}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="heritage-panel space-y-4 p-6">
              <div className="flex items-center justify-between">
                <div className="h-5 w-20 animate-pulse rounded-full bg-[#e5e2dd]" />
                <div className="h-5 w-5 animate-pulse rounded-full bg-[#e5e2dd]" />
              </div>
              <div className="h-7 w-3/4 animate-pulse rounded-full bg-[#e5e2dd]" />
              <div className="space-y-2">
                <div className="h-3 w-full animate-pulse rounded-full bg-[#e5e2dd]" />
                <div className="h-3 w-4/5 animate-pulse rounded-full bg-[#e5e2dd]" />
              </div>
              <div className="flex items-center justify-between pt-2">
                <div className="h-4 w-20 animate-pulse rounded-full bg-[#e5e2dd]" />
                <div className="h-4 w-12 animate-pulse rounded-full bg-[#e5e2dd]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
