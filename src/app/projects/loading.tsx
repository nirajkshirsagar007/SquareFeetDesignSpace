import { Skeleton } from "@/components/ui/Skeleton";

/**
 * Loading UI for /projects.
 * Next.js shows this automatically while the Server Component fetches data.
 * Mirrors the exact structure of projects/page.tsx so layout does not shift
 * when real content arrives.
 */
export default function ProjectsLoading() {
  return (
    <div role="status" aria-label="Loading projects" className="pt-nav">
      <div className="container-site pt-16 md:pt-24">

        {/* ── Page header ── mirrors <h1> "Selected Work" */}
        <header className="mb-16 md:mb-24">
          <Skeleton className="h-14 w-56 sm:h-16 sm:w-64 md:h-20 md:w-72 lg:h-24 lg:w-80" />
          <Skeleton className="mt-3 h-14 w-40 sm:h-16 sm:w-48 md:h-20 md:w-56 lg:h-24 lg:w-64" />
        </header>

        {/* ── Control panel ── mirrors ProjectsGrid filter + search row */}
        <div className="flex flex-col gap-6 border-b border-border pb-8 mb-16">
          {/* Top row: search bar + counter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Skeleton className="h-11 w-full sm:max-w-md" />
            <Skeleton className="h-3.5 w-32" />
          </div>
          {/* Bottom row: category tabs */}
          <div className="flex items-center gap-6 sm:gap-8 overflow-hidden">
            {["All", "Res", "Com", "Hos", "Ins", "Mix"].map((key) => (
              <Skeleton key={key} className="h-3.5 w-14 shrink-0" />
            ))}
          </div>
        </div>

        {/* ── Projects grid ── mirrors grid-cols-1 md:grid-cols-2 */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i}>
              {/* Card image — matches ProjectsGrid aspectClass override */}
              <Skeleton className="aspect-[4/3] md:aspect-[3/4] lg:aspect-[4/5] w-full" />
              {/* Card caption */}
              <div className="mt-5 flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <Skeleton className="h-3 w-8 mb-2" />
                  <Skeleton className="h-5 w-3/4 mb-2" />
                  <Skeleton className="h-3.5 w-1/2" />
                </div>
                <Skeleton className="h-4 w-4 shrink-0 mt-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
