import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";

interface Tile {
  href: string;
  tamil: string;
  english: string;
  count: number;
}

export function MoreWriting({ counts }: { counts: Record<string, number> }) {
  const tiles: Tile[] = [
    ...CATEGORIES.map((c) => ({
      href: `/${c.slug}`,
      tamil: c.tamil,
      english: c.english,
      count: counts[c.slug] ?? 0,
    })),
    { href: "/media", tamil: "குயில்", english: "Media", count: counts.media ?? 0 },
    { href: "/gallery", tamil: "தேன் குருவி", english: "Gallery", count: counts.gallery ?? 0 },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <p className="flex items-center gap-2 font-body text-xs tracking-[0.2em] uppercase text-amber">
        <span className="inline-block h-px w-6 bg-amber" />
        More
      </p>

      <div className="mt-6 grid gap-x-8 gap-y-10 sm:grid-cols-2">
        {tiles.map((t) => (
          <div key={t.href}>
            <Link href={t.href} className="group flex items-baseline gap-2">
              <span className="font-tamil-body text-lg group-hover:text-amber transition-colors">
                {t.tamil}
              </span>
              <span className="text-xs tracking-[0.1em] uppercase text-muted">{t.english}</span>
            </Link>
            <p className="mt-2 font-display text-base tabular-nums">
              {t.count === 0
                ? "Nothing published here yet."
                : `${t.count} ${t.count === 1 ? "entry" : "entries"}`}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
