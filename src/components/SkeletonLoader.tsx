/**
 * Skeleton shimmer loader that matches the profile + repo grid layout.
 * Pure CSS animation — no JS state needed.
 */
export function SkeletonLoader() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* ── Profile skeleton ── */}
      <div className="lg:col-span-4">
        <div className="glass-panel rounded-xl p-8 flex flex-col items-center">
          {/* Avatar */}
          <div className="w-32 h-32 rounded-full skeleton-shimmer mb-6" />
          {/* Name */}
          <div className="h-7 w-48 rounded skeleton-shimmer mb-2" />
          {/* Username */}
          <div className="h-4 w-32 rounded skeleton-shimmer mb-6" />
          {/* Bio */}
          <div className="h-16 w-full rounded skeleton-shimmer mb-6" />
          {/* Stats */}
          <div className="flex gap-6 w-full mb-6 border-y border-white/5 py-4">
            <div className="flex-1 flex flex-col items-center gap-2">
              <div className="h-5 w-12 rounded skeleton-shimmer" />
              <div className="h-3 w-16 rounded skeleton-shimmer" />
            </div>
            <div className="w-px bg-white/5" />
            <div className="flex-1 flex flex-col items-center gap-2">
              <div className="h-5 w-8 rounded skeleton-shimmer" />
              <div className="h-3 w-16 rounded skeleton-shimmer" />
            </div>
          </div>
          {/* Meta rows */}
          <div className="w-full space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full skeleton-shimmer shrink-0" />
                <div
                  className="h-4 rounded skeleton-shimmer"
                  style={{ width: `${70 + i * 8}%` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Repos skeleton ── */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        {/* Heatmap skeleton */}
        <div className="glass-substrate rounded-xl p-6 border border-white/5 space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-white/5">
            <div className="h-4 w-36 rounded skeleton-shimmer" />
            <div className="h-3 w-48 rounded skeleton-shimmer" />
          </div>
          <div className="h-20 w-full rounded skeleton-shimmer" />
          <div className="flex justify-between items-center pt-2 border-t border-white/5">
            <div className="h-3 w-32 rounded skeleton-shimmer" />
            <div className="h-3 w-24 rounded skeleton-shimmer" />
          </div>
        </div>

        {/* Section header */}
        <div className="flex justify-between items-center mb-2">
          <div className="h-6 w-48 rounded skeleton-shimmer" />
          <div className="h-4 w-16 rounded skeleton-shimmer" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="glass-panel rounded-xl p-6 flex flex-col h-48"
            >
              {/* Title row */}
              <div className="flex justify-between items-start mb-4">
                <div className="h-5 w-32 rounded skeleton-shimmer" />
                <div className="w-16 h-5 rounded-full skeleton-shimmer" />
              </div>
              {/* Description */}
              <div className="space-y-2 mb-auto">
                <div className="h-4 w-full rounded skeleton-shimmer" />
                <div className="h-4 w-2/3 rounded skeleton-shimmer" />
              </div>
              {/* Footer metrics */}
              <div className="flex items-center gap-4 mt-6">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full skeleton-shimmer" />
                  <div className="h-3 w-10 rounded skeleton-shimmer" />
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full skeleton-shimmer" />
                  <div className="h-3 w-8 rounded skeleton-shimmer" />
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full skeleton-shimmer" />
                  <div className="h-3 w-12 rounded skeleton-shimmer" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
