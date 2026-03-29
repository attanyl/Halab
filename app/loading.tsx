export default function RootLoading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-6">
      <div className="heritage-panel mx-auto max-w-sm space-y-6 p-10 text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#e5e2dd] border-t-[#9b3f25]" />
        <div className="space-y-3">
          <div className="mx-auto h-5 w-40 animate-pulse rounded-full bg-[#e5e2dd]" />
          <div className="mx-auto h-4 w-56 animate-pulse rounded-full bg-[#e5e2dd]" />
        </div>
      </div>
    </div>
  );
}
