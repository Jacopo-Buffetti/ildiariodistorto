import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cache } from "react";

import { getTale } from "@/api/controllers/tales-db";
import Breadcrumb from "@/Components/Breadcrumb/Breadcrumb";
import Footer from "@/Components/Footer/Footer";
import Menu from "@/Components/Manu/Menu";
import { stripHtml } from "@/utils/html-text";

type TaleDetail = {
  id?: string;
  _id?: string;
  title?: string;
  description?: string;
  CoverImage?: {
    url?: string;
    path?: string;
    relativePath?: string;
  };
};

const fallbackCoverImage = "/assets/taccuino.png";

// Evita di interrogare il database due volte (metadata + pagina)
const getTaleCached = cache(getTale);

function normalizeCoverSource(value?: string): string | null {
  if (!value) {
    return null;
  }

  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }

  if (value.includes("/public/")) {
    const [, fromPublic] = value.split("/public/");
    return fromPublic ? `/${fromPublic.replace(/^\/+/, "")}` : null;
  }

  return value.startsWith("/") ? value : `/${value}`;
}

function resolveCoverImage(tale: TaleDetail): string {
  const cover = tale.CoverImage;
  return (
    normalizeCoverSource(cover?.url) ||
    normalizeCoverSource(cover?.relativePath) ||
    normalizeCoverSource(cover?.path) ||
    fallbackCoverImage
  );
}

function htmlToPlainText(html: string): string {
  return stripHtml(
    html
      .replaceAll(/<\s*br\s*\/?\s*>/gi, "\n")
      .replaceAll(/<\/(p|div|li|h1|h2|h3|h4|h5|h6)>/gi, "\n")
  )
    .replaceAll(/\n{3,}/g, "\n\n")
    .trim();
}

function buildDescription(text: string, maxLength: number = 155): string {
  const singleLine = text.replaceAll(/\s+/g, " ").trim();
  if (singleLine.length <= maxLength) {
    return singleLine;
  }
  const cut = singleLine.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trim()}...`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const taleResponse = await getTaleCached(id);

  if (!taleResponse || "error" in taleResponse) {
    return { title: "Scritto non trovato", robots: { index: false } };
  }

  const tale = taleResponse as unknown as TaleDetail;
  const title = (tale.title || "Senza titolo").trim();
  const description = buildDescription(htmlToPlainText(tale.description || ""));
  const coverImageUrl = resolveCoverImage(tale);

  return {
    title,
    description,
    alternates: {
      canonical: `/scritto/${id}`,
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/scritto/${id}`,
      images: [coverImageUrl],
    },
  };
}

export default async function ScrittoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const taleResponse = await getTaleCached(id);

  if (!taleResponse || "error" in taleResponse) {
    notFound();
  }

  const tale = taleResponse as unknown as TaleDetail;
  const title = (tale.title || "Senza titolo").trim();
  const text = htmlToPlainText(tale.description || "");
  const coverImageUrl = resolveCoverImage(tale);

  return (
    <>
      <Menu />
      <main className="mx-auto w-full max-w-[980px] px-6 pb-14 pt-10 sm:px-10 sm:pt-14">
        <Breadcrumb currentTitle={title} />
        <article className="bg-white p-6 sm:p-10">
          <Image
            unoptimized
            width={1200}
            height={800}
            style={{ height: "auto" }}
            src={coverImageUrl}
            alt={title}
            className="block w-full rounded-[10px] border border-zinc-300 object-cover"
          />

          <h1 className="blockquote mt-8 text-4xl text-zinc-900 sm:text-5xl">
            {title}
          </h1>

          <div className="mt-8 whitespace-pre-line text-lg leading-relaxed text-zinc-800">
            {text || "Contenuto non disponibile."}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
