export default function LoadingDashboard() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:gap-7 sm:px-6 sm:py-9 lg:px-8">
      <div className="panel skeleton h-36 rounded-3xl" />
      <div className="grid gap-4 md:gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <div className="panel skeleton h-34 rounded-3xl" />
        <div className="panel skeleton h-34 rounded-3xl" />
        <div className="panel skeleton h-34 rounded-3xl" />
      </div>
      <div className="grid gap-4 md:gap-5 xl:grid-cols-[2fr_1fr]">
        <div className="panel skeleton h-84 rounded-3xl" />
        <div className="panel skeleton h-84 rounded-3xl" />
      </div>
      <div className="panel skeleton h-56 rounded-3xl" />

      <div className="panel rounded-3xl p-4 sm:p-6">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="skeleton h-10 w-full rounded-xl sm:max-w-md" />
          <div className="flex gap-2">
            <div className="skeleton h-10 w-32 rounded-xl" />
            <div className="skeleton h-10 w-44 rounded-xl" />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
          <div className="grid grid-cols-6 gap-4 border-b border-[var(--border)] bg-[var(--bg-soft)]/45 px-4 py-3">
            <div className="skeleton h-4 rounded" />
            <div className="skeleton h-4 rounded" />
            <div className="skeleton h-4 rounded" />
            <div className="skeleton h-4 rounded" />
            <div className="col-span-2 skeleton h-4 rounded" />
          </div>

          <div className="space-y-0">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="grid grid-cols-6 gap-4 border-t border-[var(--border)] px-4 py-4"
              >
                <div className="skeleton h-4 rounded" />
                <div className="skeleton h-4 rounded" />
                <div className="skeleton h-4 rounded" />
                <div className="skeleton h-4 rounded" />
                <div className="skeleton h-4 rounded" />
                <div className="flex gap-2">
                  <div className="skeleton h-8 w-16 rounded-lg" />
                  <div className="skeleton h-8 w-16 rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
