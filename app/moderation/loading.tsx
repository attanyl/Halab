export default function ModerationLoading() {
  return (
    <div className="min-h-screen bg-[#fcf9f4] px-6 py-10">
      <div className="mx-auto max-w-[1400px] space-y-8">
        {/* Page header skeleton */}
        <div className="space-y-3">
          <div className="h-8 w-56 animate-pulse rounded-full bg-[#e5e2dd]" />
          <div className="h-4 w-80 animate-pulse rounded-full bg-[#e5e2dd]" />
        </div>

        {/* Moderation queue cards */}
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="heritage-panel p-6">
              <div className="h-6 w-32 animate-pulse rounded-full bg-[#e5e2dd]" />
              <div className="mt-4 space-y-3">
                <div className="h-4 w-full animate-pulse rounded-full bg-[#e5e2dd]" />
                <div className="h-4 w-2/3 animate-pulse rounded-full bg-[#e5e2dd]" />
              </div>
              <div className="mt-6 h-10 w-full animate-pulse rounded-full bg-[#e5e2dd]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
