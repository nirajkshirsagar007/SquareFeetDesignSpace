import { Skeleton } from "@/components/ui/Skeleton";

/**
 * Loading UI for /projects/[slug].
 * Next.js shows this automatically while the Server Component fetches data.
 * Mirrors the exact structure of projects/[slug]/page.tsx so layout does
 * not shift when real content arrives.
 */
export default function ProjectDetailLoading() {
  return (
    <div role="status" aria-label="Loading project">

      {/* ── 1. Hero ── full-width image placeholder */}
      <section className="relative min-h-[70vh] md:min-h-[85vh] w-full pt-nav overflow-hidden">
        <Skeleton className="absolute inset-0" />
        {/* Title shimmer overlaid at bottom-left — matches hero text position */}
        <div className="absolute bottom-12 md:bottom-24 left-0 right-0">
          <div className="container-site">
            <Skeleton className="h-10 w-72 sm:h-12 sm:w-96 md:h-16 md:w-[480px] lg:h-20 lg:w-[560px]" />
            <Skeleton className="mt-4 h-3.5 w-48 md:h-4 md:w-64" />
          </div>
        </div>
      </section>

      {/* ── 2. Project info & concept ── */}
      <section className="section-py border-b border-border">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">

            {/* Left: metadata DL — matches <dl> with 4 entries */}
            <div className="lg:col-span-3">
              <div className="flex flex-col gap-6 border-l border-border pl-6">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i}>
                    <Skeleton className="h-3 w-20 mb-2" />
                    <Skeleton className="h-4 w-28" />
                  </div>
                ))}
              </div>
            </div>

            {/* Right: concept text */}
            <div className="lg:col-span-8 lg:col-start-5">
              <Skeleton className="h-8 w-44 mb-6" />
              {/* Description paragraph shimmer */}
              <Skeleton className="h-6 w-full mb-3" />
              <Skeleton className="h-6 w-11/12 mb-3" />
              <Skeleton className="h-6 w-4/5 mb-6" />
              {/* Concept paragraph shimmer */}
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-11/12 mb-2" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Materials & gallery ── */}
      <section className="section-py">
        <div className="container-site">
          <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-12">

            {/* Materials list */}
            <div className="lg:col-span-4">
              <Skeleton className="h-3 w-28 mb-6" />
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 mb-3">
                  <Skeleton className="h-px w-5 shrink-0" />
                  <Skeleton className="h-4 w-32" />
                </div>
              ))}
            </div>
          </div>

          {/* Gallery grid — 3 image placeholders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="aspect-square w-full" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
