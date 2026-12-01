import type { Metadata } from "next";

import Footer from "@/Components/Footer/Footer";
import Menu from "@/Components/Manu/Menu";
import { legal } from "@/i18n/legal";
import {
  alternatives,
  type Locale,
  messages,
  ogLocales,
  publicPath,
} from "@/i18n/public";

export function legalMetadata(
  locale: Locale,
  page: "privacy" | "terms"
): Metadata {
  const title = messages[locale][page];
  const url = publicPath(locale, page);
  return {
    title,
    alternates: { canonical: url, languages: alternatives(page) },
    openGraph: { type: "website", locale: ogLocales[locale], title, url },
  };
}
function paragraph(value: string) {
  const email = "jacopo.buffetti@gmail.com";
  if (value.includes(email)) {
    const [before, after] = value.split(email);
    return (
      <>
        {before}
        <a href={`mailto:${email}`}>{email}</a>
        {after}
      </>
    );
  }
  if (value.includes("Vercel")) {
    const [before, after] = value.split("Vercel");
    return (
      <>
        {before}
        <a href="https://vercel.com" target="_blank" rel="noreferrer">
          Vercel
        </a>
        {after}
      </>
    );
  }
  return value;
}
export default function LegalPage({
  locale,
  page,
}: {
  locale: "es" | "en";
  page: "privacy" | "terms";
}) {
  const copy = legal[locale][page];
  const isPrivacy = page === "privacy";
  const h1Style = isPrivacy
    ? { fontSize: "2rem", fontWeight: 700, marginBottom: "1rem", color: "#111" }
    : undefined;
  const h2Style = isPrivacy
    ? {
        fontSize: "1.35rem",
        fontWeight: 700,
        marginTop: "1.8rem",
        marginBottom: "0.6rem",
        color: "#111",
      }
    : undefined;
  const pStyle = isPrivacy
    ? { marginBottom: "0.9rem", color: "#111" }
    : undefined;
  const ulStyle = isPrivacy
    ? {
        marginBottom: "1rem",
        paddingLeft: "1.4rem",
        listStyleType: "disc" as const,
        color: "#111",
      }
    : undefined;
  const liStyle = isPrivacy
    ? { marginBottom: "0.35rem", listStyleType: "disc" as const }
    : undefined;
  return (
    <>
      <Menu locale={locale} page={page} />
      <div
        style={{
          maxWidth: "800px",
          margin: "40px auto",
          padding: "0 20px",
          lineHeight: "1.6",
          color: "#111",
        }}
      >
        <h1 style={h1Style}>{messages[locale][page]}</h1>
        <p style={pStyle}>
          <strong>{copy.updated}</strong>
        </p>
        {copy.sections.map((section) => (
          <section key={section.heading}>
            <h2 style={h2Style}>{section.heading}</h2>
            {section.paragraphs.map((value) => (
              <p key={value} style={pStyle}>
                {paragraph(value)}
              </p>
            ))}
            {section.list && (
              <ul style={ulStyle}>
                {section.list.map((value) => (
                  <li key={value} style={liStyle}>
                    {value}
                  </li>
                ))}
              </ul>
            )}
            {section.after?.map((value) => (
              <p key={value} style={pStyle}>
                {value}
              </p>
            ))}
          </section>
        ))}
      </div>
      <Footer locale={locale} />
    </>
  );
}
