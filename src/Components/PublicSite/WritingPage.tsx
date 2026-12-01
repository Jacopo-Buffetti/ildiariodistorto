import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Breadcrumb from "@/Components/Breadcrumb/Breadcrumb";
import Footer from "@/Components/Footer/Footer";
import Menu from "@/Components/Manu/Menu";
import {
  alternatives,
  type Locale,
  messages,
  ogLocales,
  publicPath,
} from "@/i18n/public";
import {
  availableLanguages,
  getPublicTale,
  localizedTale,
  type PublicTale,
} from "@/i18n/public-db";
import { stripHtml } from "@/utils/html-text";

function normalizeCoverSource(value?: string): string | null {
  if (!value) return null;
  if (value.startsWith("http://") || value.startsWith("https://")) return value;
  if (value.includes("/public/")) {
    const [, fromPublic] = value.split("/public/");
    return fromPublic ? `/${fromPublic.replace(/^\/+/, "")}` : null;
  }
  return value.startsWith("/") ? value : `/${value}`;
}
function cover(tale: PublicTale) {
  return (
    normalizeCoverSource(tale.CoverImage?.url) ||
    normalizeCoverSource(tale.CoverImage?.relativePath) ||
    normalizeCoverSource(tale.CoverImage?.path) ||
    "/assets/taccuino.png"
  );
}
function plain(html: string) {
  return stripHtml(
    html
      .replaceAll(/<\s*br\s*\/?\s*>/gi, "\n")
      .replaceAll(/<\/(p|div|li|h1|h2|h3|h4|h5|h6)>/gi, "\n")
  )
    .replaceAll(/\n{3,}/g, "\n\n")
    .trim();
}
function excerpt(text: string) {
  const singleLine = text.replaceAll(/\s+/g, " ").trim();
  if (singleLine.length <= 155) return singleLine;
  const cut = singleLine.slice(0, 155);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trim()}...`;
}
export async function writingMetadata(
  locale: Locale,
  id: string
): Promise<Metadata> {
  const tale = await getPublicTale(id);
  const translation = tale && localizedTale(tale, locale);
  if (!tale || !translation)
    return {
      title: tale
        ? messages[locale].missingTranslation
        : messages[locale].notFound,
      robots: { index: false, follow: true },
    };
  const title = translation.title.trim() || messages[locale].untitled;
  const description = excerpt(plain(translation.description));
  const url = publicPath(locale, "writing", id);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: alternatives("writing", availableLanguages(tale), id),
    },
    openGraph: {
      type: "article",
      locale: ogLocales[locale],
      title,
      description,
      url,
      images: [cover(tale)],
    },
  };
}
export default async function WritingPage({
  locale,
  id,
}: {
  locale: Locale;
  id: string;
}) {
  const tale = await getPublicTale(id);
  if (!tale) notFound();
  const translation = localizedTale(tale, locale);
  const m = messages[locale];
  if (!translation)
    return (
      <>
        <Menu locale={locale} page="writing" id={id} />
        <main className="mx-auto w-full max-w-[980px] px-6 py-14 sm:px-10">
          <Breadcrumb currentTitle={m.missingTranslation} locale={locale} />
          <h1 className="blockquote text-4xl text-zinc-900">
            {m.missingTranslation}
          </h1>
          <Link
            className="text-zinc-800 underline"
            href={publicPath("it", "writing", id)}
          >
            {m.original}
          </Link>
        </main>
        <Footer locale={locale} />
      </>
    );
  const title = translation.title.trim() || m.untitled;
  return (
    <>
      <Menu locale={locale} page="writing" id={id} />
      <main className="mx-auto w-full max-w-[980px] px-6 pb-14 pt-10 sm:px-10 sm:pt-14">
        <Breadcrumb currentTitle={title} locale={locale} />
        <article className="bg-white p-6 sm:p-10">
          <Image
            unoptimized
            src={cover(tale)}
            alt={title}
            width={980}
            height={550}
            className="block h-auto w-full rounded-[10px] border border-zinc-300 object-cover"
          />
          <h1 className="blockquote mt-8 text-4xl text-zinc-900 sm:text-5xl">
            {title}
          </h1>
          <div className="mt-8 whitespace-pre-line text-lg leading-relaxed text-zinc-800">
            {plain(translation.description) || m.missing}
          </div>
        </article>
      </main>
      <Footer locale={locale} />
    </>
  );
}
