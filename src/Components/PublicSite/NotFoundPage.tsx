import Link from "next/link";

import Footer from "@/Components/Footer/Footer";
import Menu from "@/Components/Manu/Menu";
import { type Locale, messages, publicPath } from "@/i18n/public";

export default function NotFoundPage({ locale }: { locale: Locale }) {
  return (
    <>
      <Menu locale={locale} page="home" />
      <main className="mx-auto w-full max-w-[980px] px-6 py-14 sm:px-10">
        <h1 className="blockquote text-4xl text-zinc-900">
          {messages[locale].notFound}
        </h1>
        <Link
          className="text-zinc-800 underline"
          href={publicPath(locale, "home")}
        >
          {messages[locale].home}
        </Link>
      </main>
      <Footer locale={locale} />
    </>
  );
}
