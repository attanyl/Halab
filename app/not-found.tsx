import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-6">
      <div className="heritage-panel mx-auto max-w-lg space-y-6 p-10 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#fff1ea] text-[#9b3f25]">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-[12px] font-black uppercase tracking-[0.22em] text-[#9b3f25]">404</p>
        <h1 className="text-3xl font-black tracking-tight text-[#1f1b18]">Page not found</h1>
        <p className="text-sm leading-7 text-[#66534d]">
          The page you are looking for does not exist or may have been moved. Head back to continue learning Aleppo Arabic.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link href="/" className="pressable-button rounded-full bg-[#9b3f25] px-7 py-4 text-sm font-extrabold text-white">
            Back to home
          </Link>
          <Link href="/dashboard" className="rounded-full bg-white px-7 py-4 text-sm font-extrabold text-[#2b2623] shadow-[0_12px_24px_rgba(124,88,67,0.08)]">
            Go to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
