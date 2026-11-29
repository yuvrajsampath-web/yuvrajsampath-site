"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CATEGORIES, CATEGORY_BY_SLUG, type CategorySlug } from "@/lib/categories";
import type { GalleryPhoto, MediaEntry, Writing } from "@/lib/types";
import {
  deleteGalleryPhoto,
  deleteMedia,
  deleteWriting,
  listGallery,
  listMedia,
  listWritings,
} from "@/lib/portal-data";
import { PORTAL_PATH } from "@/lib/portal-config";

type Tab = CategorySlug | "media" | "gallery";

export default function PortalDashboard() {
  const [writings, setWritings] = useState<Writing[] | null>(null);
  const [media, setMedia] = useState<MediaEntry[] | null>(null);
  const [gallery, setGallery] = useState<GalleryPhoto[] | null>(null);
  const [tab, setTab] = useState<Tab>("daily");

  async function refresh() {
    const [w, m, g] = await Promise.all([listWritings(), listMedia(), listGallery()]);
    setWritings(w);
    setMedia(m);
    setGallery(g);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data load on mount
    refresh();
  }, []);

  async function handleDeleteWriting(w: Writing) {
    if (!confirm(`Delete "${w.title ?? w.body.slice(0, 40)}"? This can't be undone.`)) return;
    await deleteWriting(w.id);
    refresh();
  }

  async function handleDeleteMedia(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This can't be undone.`)) return;
    await deleteMedia(id);
    refresh();
  }

  async function handleDeleteGalleryPhoto(id: string, caption: string) {
    if (!confirm(`Delete "${caption}"? This can't be undone.`)) return;
    await deleteGalleryPhoto(id);
    refresh();
  }

  const shownWritings = writings?.filter((w) => w.category === tab) ?? null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            href={`/${PORTAL_PATH}/writings/new?category=${c.slug}`}
            className="rounded-full border border-line px-3 py-1.5 text-sm whitespace-nowrap hover:border-amber hover:text-amber transition-colors"
          >
            + {c.tamil}
          </Link>
        ))}
        <Link
          href={`/${PORTAL_PATH}/media/new`}
          className="rounded-full border border-line px-3 py-1.5 text-sm whitespace-nowrap hover:border-amber hover:text-amber transition-colors"
        >
          + குயில்
        </Link>
        <Link
          href={`/${PORTAL_PATH}/gallery/new`}
          className="rounded-full border border-line px-3 py-1.5 text-sm whitespace-nowrap hover:border-amber hover:text-amber transition-colors"
        >
          + தேன் குருவி
        </Link>
      </div>

      <nav className="flex flex-wrap gap-x-6 gap-y-2 border-b border-line">
        {CATEGORIES.map((c) => (
          <button
            key={c.slug}
            onClick={() => setTab(c.slug)}
            className={
              "pb-2 text-sm border-b-2 -mb-px transition-colors " +
              (tab === c.slug
                ? "border-amber text-amber"
                : "border-transparent text-muted hover:text-current")
            }
          >
            {c.tamil}
          </button>
        ))}
        <button
          onClick={() => setTab("media")}
          className={
            "pb-2 text-sm border-b-2 -mb-px transition-colors " +
            (tab === "media"
              ? "border-amber text-amber"
              : "border-transparent text-muted hover:text-current")
          }
        >
          குயில்
        </button>
        <button
          onClick={() => setTab("gallery")}
          className={
            "pb-2 text-sm border-b-2 -mb-px transition-colors " +
            (tab === "gallery"
              ? "border-amber text-amber"
              : "border-transparent text-muted hover:text-current")
          }
        >
          தேன் குருவி
        </button>
      </nav>

      {tab !== "media" && tab !== "gallery" ? (
        <section>
          {shownWritings === null && <p className="text-muted">Loading…</p>}
          {shownWritings?.length === 0 && <p className="text-muted">Nothing published yet.</p>}
          <ul className="divide-y divide-line border-t border-b border-line">
            {shownWritings?.map((w) => (
              <li key={w.id} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wide text-muted">{w.publishedAt}</p>
                  {CATEGORY_BY_SLUG[w.category].hasTitle ? (
                    <p className="truncate font-tamil-body">{w.title}</p>
                  ) : (
                    <p className="font-tamil-body whitespace-pre-line">{w.body}</p>
                  )}
                </div>
                <div className="flex shrink-0 gap-3 text-sm">
                  <Link
                    href={`/${PORTAL_PATH}/writings/${w.id}/edit`}
                    className="text-amber hover:opacity-75 transition-opacity"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDeleteWriting(w)}
                    className="text-muted hover:text-red-500 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : tab === "media" ? (
        <section>
          {media === null && <p className="text-muted">Loading…</p>}
          {media?.length === 0 && <p className="text-muted">Nothing published yet.</p>}
          <ul className="divide-y divide-line border-t border-b border-line">
            {media?.map((m) => (
              <li key={m.id} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wide text-muted">
                    {m.kind} · {m.publishedAt}
                  </p>
                  <p className="truncate">{m.title}</p>
                </div>
                <div className="flex shrink-0 gap-3 text-sm">
                  <Link
                    href={`/${PORTAL_PATH}/media/${m.id}/edit`}
                    className="text-amber hover:opacity-75 transition-opacity"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDeleteMedia(m.id, m.title)}
                    className="text-muted hover:text-red-500 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section>
          {gallery === null && <p className="text-muted">Loading…</p>}
          {gallery?.length === 0 && <p className="text-muted">Nothing published yet.</p>}
          <ul className="divide-y divide-line border-t border-b border-line">
            {gallery?.map((g) => (
              <li key={g.id} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wide text-muted">{g.publishedAt}</p>
                  <p className="truncate">{g.caption}</p>
                </div>
                <div className="flex shrink-0 gap-3 text-sm">
                  <Link
                    href={`/${PORTAL_PATH}/gallery/${g.id}/edit`}
                    className="text-amber hover:opacity-75 transition-opacity"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDeleteGalleryPhoto(g.id, g.caption)}
                    className="text-muted hover:text-red-500 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
