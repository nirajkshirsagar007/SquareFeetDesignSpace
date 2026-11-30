import Link from "next/link";
import { brand } from "@/data/site";

/**
 * Branded 404 page.
 *
 * Inherits root layout (Navbar + Footer + FloatingWhatsApp) automatically.
 * Uses dark bg-ink background matching the Footer and project hero aesthetic.
 *
 * Does NOT use the Reveal component (framer-motion "use client") to keep
 * this page as a pure Server Component with no client boundary.
 *
 * CTA links are plain <Link> elements styled to work on the dark background —
 * the existing Button component variants (primary/outline) are designed for
 * the light canvas background and would be invisible here.
 */
export default function NotFound() {
  return (
    <div className="min-h-dvh bg-ink text-canvas flex flex-col">
      {/* Main content — vertically centred in remaining space below navbar */}
      <div className="pt-nav flex-1 flex items-center">
        <div className="container-site py-24">

          {/* Large decorative "404" — intentionally faint, typographic */}
          <span
            className="font-display block select-none text-[7rem] leading-none text-canvas/[0.07] sm:text-[9rem] lg:text-[12rem]"
            aria-hidden="true"
          >
            404
          </span>

          {/* Heading */}
          <h1 className="mt-2 font-display text-4xl leading-tight text-canvas sm:text-5xl md:text-6xl">
            Page Not Found
          </h1>

          {/* Subline */}
          <p className="mt-6 font-sans text-base leading-relaxed text-canvas/60 max-w-sm">
            This page doesn&apos;t exist — but great spaces do.
            Explore our portfolio or return home.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            {/* Primary: amber fill on dark background */}
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 font-sans text-sm tracking-widest uppercase bg-amber text-ink px-7 py-3.5 transition-all duration-300 hover:bg-canvas focus-visible:outline-2 focus-visible:outline-amber focus-visible:outline-offset-2 select-none"
            >
              View Our Work
            </Link>

            {/* Secondary: outlined, canvas-coloured */}
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 font-sans text-sm tracking-widest uppercase border border-canvas/30 text-canvas px-7 py-3.5 transition-all duration-300 hover:border-canvas hover:bg-canvas/10 focus-visible:outline-2 focus-visible:outline-canvas focus-visible:outline-offset-2 select-none"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>

      {/* Slim bottom strip — mirrors footer copyright style */}
      <div className="container-site py-6 border-t border-canvas/10">
        <p className="font-sans text-xs text-canvas/20">
          &copy; {new Date().getFullYear()} {brand.name}. All rights reserved.
        </p>
      </div>
    </div>
  );
}
