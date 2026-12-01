import { type Locale, messages } from "@/i18n/public";
export default function PageHero({ locale = "it" }: { locale?: Locale } = {}) {
  return (
    <div
      style={{
        backgroundImage: "url(/assets/immagine_copertina_home.png)",
      }}
      className="relative flex h-[500px] w-full items-center justify-center bg-cover bg-center"
    >
      <div className="absolute inset-0 bg-black/25" />
      <h1 className="blockquote relative z-10 px-6 text-center text-3xl text-white md:text-5xl">
        {messages[locale].hero}
      </h1>
    </div>
  );
}
