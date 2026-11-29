"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES } from "@/lib/categories";
import { LogoMark } from "./LogoMark";
import { SubscribeForm } from "./SubscribeForm";
import { ThemeToggle } from "./ThemeToggle";

function NavLink({ href, tamil, english }: { href: string; tamil: string; english: string }) {
  return (
    <Link href={href} className="group flex shrink-0 flex-col items-center leading-tight">
      <span className="font-tamil-body text-sm transition-colors group-hover:text-amber">
        {tamil}
      </span>
      <span className="text-[0.6rem] tracking-[0.12em] uppercase text-muted transition-colors group-hover:text-amber/80">
        {english}
      </span>
    </Link>
  );
}

export function TopNav() {
  const [subscribeOpen, setSubscribeOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-4 px-4 lg:px-6 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <LogoMark size={32} />
          <span className="font-display text-base sm:hidden xl:inline">Yuvraj Sampath</span>
        </Link>

        <nav
          aria-label="Sections"
          className="hidden flex-nowrap justify-center gap-x-3 sm:flex sm:flex-1 lg:gap-x-5"
        >
          {CATEGORIES.map((c) => (
            <NavLink key={c.slug} href={`/${c.slug}`} tamil={c.tamil} english={c.english} />
          ))}
          <NavLink href="/media" tamil="குயில்" english="Media" />
          <NavLink href="/books" tamil="வானம்பாடி" english="Books" />
          <NavLink href="/gallery" tamil="தேன் குருவி" english="Gallery" />
        </nav>

        <div className="flex shrink-0 items-center gap-3 lg:gap-4">
          <Link href="/about" className="text-sm text-muted transition-colors hover:text-amber">
            About
          </Link>
          <ThemeToggle />

          <div className="relative">
            <button
              type="button"
              onClick={() => setSubscribeOpen((v) => !v)}
              className="rounded-full bg-amber px-4 py-1.5 text-sm font-medium text-amber-ink transition-opacity hover:opacity-90"
            >
              Subscribe
            </button>
            {subscribeOpen && (
              <div className="absolute right-0 top-full mt-2 w-72 rounded-md border border-line bg-surface p-4 shadow-lg">
                <p className="mb-2 text-sm text-muted">Get new writing by email</p>
                <SubscribeForm />
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
