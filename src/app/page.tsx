import type { Metadata } from "next";
import { TopNav } from "@/components/TopNav";
import { HomeHero } from "@/components/HomeHero";
import { MoreWriting } from "@/components/MoreWriting";
import { SiteFooter } from "@/components/SiteFooter";
import { getContentCounts, getLatestDaily } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const latest = await getLatestDaily();
  if (!latest) return {};
  const description = latest.body.replace(/\n+/g, " ").slice(0, 160);
  return {
    description,
    openGraph: { description },
    twitter: { description },
  };
}

export default async function HomePage() {
  const [latestDaily, counts] = await Promise.all([getLatestDaily(), getContentCounts()]);

  return (
    <div className="flex flex-col flex-1">
      <TopNav />
      <main className="flex-1">
        <HomeHero entry={latestDaily} />
        <MoreWriting counts={counts} />
      </main>
      <SiteFooter />
    </div>
  );
}
