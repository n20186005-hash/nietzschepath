import type { Metadata } from "next";
import Link from "next/link";
import MapGuide from "../../components/MapGuide";
import { mapGuideCopy } from "../../content/mapGuide";
import { getMapGuideMetadata } from "../../content/mapGuideMetadata";
import { HERO_IMAGE } from "../../content/trailData";

export const metadata: Metadata = getMapGuideMetadata("en");

export default function EnglishMapPage() {
  return (
    <main lang="en" className="min-h-screen bg-stone-50 text-stone-900 dark:bg-[#0a0a0a] dark:text-stone-100">
      <header className="relative overflow-hidden border-b border-stone-200 dark:border-stone-900">
        <div className="absolute inset-0">
          <img src={HERO_IMAGE} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 to-stone-50 dark:from-black/75 dark:to-[#0a0a0a]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Link className="underline underline-offset-4" href="/en">← Nietzsche Path guide</Link>
          <h1 className="mt-6 max-w-4xl font-serif text-4xl tracking-tight text-black dark:text-white md:text-6xl">
            {mapGuideCopy.en.h1}
          </h1>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-6 py-12">
        <MapGuide locale="en" />
      </div>
      <footer className="border-t border-stone-200 bg-stone-100 px-6 py-12 text-sm dark:border-stone-900 dark:bg-black">
        <div className="mx-auto max-w-6xl space-y-4">
          <p>Nietzsche Path is an independent travel guide.</p>
          <nav aria-label="Site policies" className="flex flex-wrap gap-4 underline underline-offset-4">
            <Link href="/privacy-policy">Privacy policy (French)</Link>
            <Link href="/terms-of-service">Terms of service (French)</Link>
            <Link href="/cookie-settings">Cookie settings (French)</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
