export function DashboardSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="glass-card h-44 p-6">
        <div className="h-3 w-28 rounded bg-black/10 dark:bg-white/10 mb-4" />
        <div className="h-9 w-48 rounded bg-black/10 dark:bg-white/10 mb-6" />
        <div className="grid grid-cols-2 gap-4">
          <div className="h-10 rounded-xl bg-black/10 dark:bg-white/10" />
          <div className="h-10 rounded-xl bg-black/10 dark:bg-white/10" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass-card h-24 p-4">
            <div className="h-3 w-20 rounded bg-black/10 dark:bg-white/10 mb-3" />
            <div className="h-6 w-24 rounded bg-black/10 dark:bg-white/10" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ListSkeleton({ count = 5 }) {
  return (
    <div className="space-y-3 animate-pulse">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="glass-card p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black/10 dark:bg-white/10" />
            <div>
              <div className="h-3.5 w-28 rounded bg-black/10 dark:bg-white/10 mb-2" />
              <div className="h-2.5 w-20 rounded bg-black/10 dark:bg-white/10" />
            </div>
          </div>
          <div className="h-4 w-16 rounded bg-black/10 dark:bg-white/10" />
        </div>
      ))}
    </div>
  );
}
