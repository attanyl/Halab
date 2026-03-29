export default function PhrasesLoading() {
  return (
    <div className="min-h-screen bg-[#fcf9f4] px-6 py-10">
      <div className="mx-auto max-w-[1400px] space-y-8">
        {/* Page header skeleton */}
        <div className="space-y-3">
          <div className="h-8 w-48 animate-pulse rounded-full bg-[#e5e2dd]" />
          <div className="h-4 w-96 animate-pulse rounded-full bg-[#e5e2dd]" />
        </div>

        {/* Phrase cards grid */}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="heritage-panel space-y-4 p-6">
              <div className="h-6 w-3/4 animate-pulse rounded-full bg-[#e5e2dd]" />
              <div className="h-4 w-1/2 animate-pulse rounded-full bg-[#e5e2dd]" />
              <div className="space-y-2">
                <div className="h-3 w-full animate-pulse rounded-full bg-[#e5e2dd]" />
                <div className="h-3 w-5/6 animate-pulse rounded-full bg-[#e5e2dd]" />
              </div>
              <div className="flex items-center gap-3 pt-2">
                <div className="h-8 w-8 animate-pulse rounded-full bg-[#e5e2dd]" />
                <div className="h-4 w-24 animate-pulse rounded-full bg-[#e5e2dd]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
