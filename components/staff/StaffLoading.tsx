export default function StaffLoading() {
  return <main className="min-h-screen bg-[#fffaf4] px-5 py-8 sm:px-8">
    <div className="mx-auto max-w-5xl" role="status" aria-live="polite" aria-busy="true">
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3 text-sm font-medium text-[#df0873]">
          <span className="h-5 w-5 rounded-full border-2 border-pink-200 border-t-[#df0873] motion-safe:animate-spin" aria-hidden="true"/>
          正在載入園務內容…
        </div>
        <div className="mt-4 h-6 w-40 rounded-lg bg-slate-100 motion-safe:animate-pulse"/>
      </div>
      <div className="mt-7 space-y-4 rounded-3xl bg-white p-6 shadow-sm" aria-hidden="true">
        <div className="h-5 w-32 rounded-lg bg-slate-100 motion-safe:animate-pulse"/>
        <div className="h-12 rounded-xl bg-slate-100 motion-safe:animate-pulse"/>
        <div className="h-12 rounded-xl bg-slate-100 motion-safe:animate-pulse"/>
      </div>
    </div>
  </main>;
}
