import Link from "next/link";

import { type Locale, messages, publicPath } from "@/i18n/public";

type BreadcrumbProps = {
  currentTitle: string;
  locale?: Locale;
};

export default function Breadcrumb({
  currentTitle,
  locale = "it",
}: BreadcrumbProps) {
  return (
    <nav
      aria-label={messages[locale].breadcrumb}
      className="mb-6 text-sm text-zinc-600"
    >
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link
            href={publicPath(locale, "writings")}
            className="transition hover:text-zinc-900 hover:underline"
          >
            {messages[locale].writings}
          </Link>
        </li>
        <li aria-hidden="true" className="text-zinc-400">
          /
        </li>
        <li
          className="max-w-[75ch] truncate font-medium text-zinc-800"
          aria-current="page"
          title={currentTitle}
        >
          {currentTitle}
        </li>
      </ol>
    </nav>
  );
}
