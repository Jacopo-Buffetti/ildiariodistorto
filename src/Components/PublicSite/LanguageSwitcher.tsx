"use client";

import {
  languageNames,
  type Locale,
  locales,
  messages,
  type PublicPage,
  publicPath,
} from "@/i18n/public";

function LanguageFlag({ locale }: { locale: Locale }) {
  return (
    <svg
      aria-hidden="true"
      className="block h-7 w-7 rounded-full"
      focusable="false"
      viewBox="0 0 60 60"
    >
      {locale === "it" ? (
        <>
          <path d="M0 0h60v60H0z" fill="#fff" />
          <path d="M0 0h20v60H0z" fill="#009246" />
          <path d="M40 0h20v60H40z" fill="#ce2b37" />
        </>
      ) : locale === "es" ? (
        <>
          <path d="M0 0h60v60H0z" fill="#AA151B" />
          <path d="M0 15h60v30H0z" fill="#F1BF00" />
        </>
      ) : (
        <>
          <path d="M0 0h60v60H0z" fill="#012169" />
          <path d="M0 0l60 60M60 0L0 60" stroke="#fff" strokeWidth="12" />
          <path
            d="M-2 2l30 30M32 28l30 30M58-2L28 28M32 32L2 62"
            stroke="#c8102e"
            strokeWidth="4"
          />
          <path d="M30 0v60M0 30h60" stroke="#fff" strokeWidth="18" />
          <path d="M30 0v60M0 30h60" stroke="#c8102e" strokeWidth="10" />
        </>
      )}
    </svg>
  );
}

export default function LanguageSwitcher({
  locale,
  page,
  id,
}: {
  locale: Locale;
  page: PublicPage;
  id?: string;
}) {
  return (
    <div
      aria-label={messages[locale].language}
      className="flex shrink-0 items-center gap-1"
      role="group"
    >
      {locales.map((value) => (
        <button
          key={value}
          aria-label={languageNames[value]}
          aria-pressed={locale === value}
          className="relative inline-flex h-10 w-10 shrink-0 cursor-pointer appearance-none items-center justify-center rounded-full border-0 bg-transparent p-0 shadow-none outline-none transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500"
          title={languageNames[value]}
          type="button"
          onClick={() => {
            if (value === locale) return;
            const path = publicPath(value, page, id);
            window.location.assign(
              path + window.location.search + window.location.hash
            );
          }}
        >
          <LanguageFlag locale={value} />
          {locale === value && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
              focusable="false"
              viewBox="0 0 40 40"
            >
              <path
                d="M20 2.4 C30 1.8 37.5 10 37.6 20 C38 30 29.5 37.5 19.8 37.4 C9.5 38 2 29.5 2.5 19.5 C2.1 9.5 10.1 2.1 20.6 2.6"
                stroke="#555555"
                strokeLinecap="round"
                strokeWidth="1.05"
              />
              <path
                d="M7 8.3 C12.3 2.2 23.8 0.9 31.3 7 M36 25 C33.5 34 25.2 38.8 16.4 37.7 M4.3 28 C1 21.3 2.1 14.2 5.2 10.1"
                opacity="0.55"
                stroke="#777777"
                strokeLinecap="round"
                strokeWidth="0.55"
              />
            </svg>
          )}
        </button>
      ))}
    </div>
  );
}
