"use client";
import Image from "next/image";
import Link from "next/link";

import LanguageSwitcher from "@/Components/PublicSite/LanguageSwitcher";
import {
  type Locale,
  messages,
  type PublicPage,
  publicPath,
} from "@/i18n/public";

export default function Menu({
  locale = "it",
  page = "home",
  id,
}: { locale?: Locale; page?: PublicPage; id?: string } = {}) {
  const m = messages[locale];
  const items = [
    {
      label: m.home,
      href: publicPath(locale, "home"),
      active: page === "home" || page === "about",
    },
    {
      label: m.writings.toUpperCase(),
      href: publicPath(locale, "writings"),
      active: page === "writings" || page === "writing",
    },
  ];
  return (
    <header className="flex min-h-[72px] items-center justify-between border-b border-zinc-300 px-5 sm:px-8">
      <Link href={publicPath(locale, "home")}>
        <Image
          src="/assets/logo_il_diario_distorto.png"
          alt={m.logo}
          width={48}
          height={48}
          className="block h-12 w-12"
        />
      </Link>
      <nav aria-label={m.nav}>
        <ul className="list-none flex flex-wrap items-center justify-end gap-3 px-0 text-[13px] font-semibold tracking-wide text-zinc-800 sm:gap-8">
          {items.map((item) => {
            const isActive = item.active;
            return (
              <li key={item.label}>
                <Link
                  className={`pb-1 text-zinc-800 transition-colors visited:text-zinc-800 hover:text-zinc-800 active:text-zinc-800 focus:text-zinc-800 ${
                    isActive
                      ? "underline decoration-2 underline-offset-4"
                      : "no-underline hover:no-underline"
                  }`}
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <LanguageSwitcher locale={locale} page={page} id={id} />
          </li>
        </ul>
      </nav>
    </header>
  );
}
