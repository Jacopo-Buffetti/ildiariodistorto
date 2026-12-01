import Link from "next/link";

import { type Locale, messages, publicPath } from "@/i18n/public";
function GDPRLinks({ locale }: { locale: Locale }) {
  return (
    <div className="flex items-center gap-2">
      <Link
        href={publicPath(locale, "privacy")}
        className="cursor-pointer text-white no-underline visited:text-white hover:text-white active:text-white focus:text-white"
      >
        {messages[locale].privacy}
      </Link>
      <span className="text-white">-</span>
      <Link
        href={publicPath(locale, "terms")}
        className="cursor-pointer text-white no-underline visited:text-white hover:text-white active:text-white focus:text-white"
      >
        {messages[locale].terms}
      </Link>
    </div>
  );
}

export default function Footer({ locale = "it" }: { locale?: Locale } = {}) {
  return (
    <footer className="mt-auto flex min-h-[62px] flex-wrap items-center justify-between gap-2 bg-zinc-950 px-5 text-xs text-zinc-200 sm:px-8">
      <p className="tracking-wide">
        © 2026 Il Diario Distorto - {messages[locale].rights}
      </p>
      <div className="flex items-center gap-5">
        <GDPRLinks locale={locale} />
      </div>
    </footer>
  );
}
