"use client";

import { CheckIcon } from "@heroicons/react/24/outline";
import { Editor } from "@hugerte/hugerte-react";
import { useState } from "react";

import FormWritings from "@/Components/FormWritings/FormWritings";
import type {
  TaleTranslations,
  Translation,
  TranslationLocale,
} from "@/i18n/translations";

const emptyTranslation = (): Translation => ({
  title: "",
  description: "",
  published: false,
});
const labels = { it: "Italiano", es: "Español", en: "English" } as const;
type Tab = keyof typeof labels;

export default function TranslationEditor({ taleId }: { taleId: string }) {
  const [tab, setTab] = useState<Tab>("it");
  const [drafts, setDrafts] = useState<TaleTranslations>({});
  const [saved, setSaved] = useState<TaleTranslations>({});
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const endpoint = `/api/tales/${encodeURIComponent(taleId)}/translations`;

  async function selectTab(next: Tab) {
    setTab(next);
    setMessage("");
    setError(false);
    if (next === "it" || loaded || busy) return;
    setBusy(true);
    try {
      const res = await fetch(endpoint, { cache: "no-store" });
      const data = (await res.json()) as {
        translations?: TaleTranslations;
        message?: string;
      };
      if (!res.ok) throw new Error(data.message || "Caricamento non riuscito.");
      setDrafts(data.translations ?? {});
      setSaved(data.translations ?? {});
      setLoaded(true);
    } catch (err) {
      setError(true);
      setMessage(err instanceof Error ? err.message : "Errore di rete.");
    } finally {
      setBusy(false);
    }
  }

  function update(locale: TranslationLocale, patch: Partial<Translation>) {
    setDrafts((previous) => ({
      ...previous,
      [locale]: { ...(previous[locale] ?? emptyTranslation()), ...patch },
    }));
    setMessage("");
  }

  async function save(locale: TranslationLocale) {
    setBusy(true);
    setMessage("");
    setError(false);
    try {
      const res = await fetch(endpoint, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          translation: drafts[locale] ?? emptyTranslation(),
        }),
      });
      const data = (await res.json()) as {
        translation?: Translation;
        message?: string;
      };
      if (!res.ok || !data.translation)
        throw new Error(data.message || "Salvataggio non riuscito.");
      const translation = data.translation;
      setDrafts((previous) => ({ ...previous, [locale]: translation }));
      setSaved((previous) => ({ ...previous, [locale]: translation }));
      setMessage("Traduzione salvata correttamente.");
    } catch (err) {
      setError(true);
      setMessage(err instanceof Error ? err.message : "Errore di rete.");
    } finally {
      setBusy(false);
    }
  }

  const draft = tab === "it" ? null : (drafts[tab] ?? emptyTranslation());
  return (
    <div className="w-full max-w-4xl">
      <nav
        className="mb-6 flex flex-wrap gap-2"
        aria-label="Lingua dello scritto"
      >
        {(["it", "es", "en"] as const).map((locale) => (
          <button
            key={locale}
            type="button"
            disabled={busy}
            aria-pressed={tab === locale}
            className={`group inline-flex cursor-pointer items-center gap-2 rounded-2xl border px-5 py-3 text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${tab === locale ? "border-emerald-300 bg-gradient-to-br from-emerald-50 to-green-100 text-emerald-800" : "border-zinc-200 bg-white text-zinc-700 hover:border-emerald-200"}`}
            onClick={() => void selectTab(locale)}
          >
            {labels[locale]}
            {locale !== "it" && loaded && (
              <span className="text-xs font-medium">
                {JSON.stringify(drafts[locale] ?? emptyTranslation()) !==
                JSON.stringify(saved[locale] ?? emptyTranslation())
                  ? "• Non salvato"
                  : saved[locale]?.published
                    ? "• Pubblicato"
                    : saved[locale]?.title
                      ? "• Bozza"
                      : "• Da tradurre"}
              </span>
            )}
          </button>
        ))}
      </nav>
      <div hidden={tab !== "it"}>
        <FormWritings mode="edit" taleId={taleId} />
      </div>
      {tab !== "it" && (
        <section className="w-full text-zinc-700">
          <p className="mb-6 text-sm text-zinc-600">
            Tipo e copertina sono condivisi con lo scritto italiano. La
            pubblicazione della traduzione sarà effettiva quando saranno
            disponibili le pagine pubbliche.
          </p>
          {!loaded && busy && <p>Caricamento…</p>}
          {!loaded && !busy && (
            <button
              type="button"
              className="rounded border px-3 py-2"
              onClick={() => void selectTab(tab)}
            >
              Riprova
            </button>
          )}
          {loaded && draft && (
            <form
              className="w-full space-y-6"
              onSubmit={(event) => {
                event.preventDefault();
                void save(tab);
              }}
            >
              <fieldset
                disabled={busy}
                className="m-0 min-w-0 space-y-6 border-0 p-0"
              >
                <div>
                  <label
                    htmlFor={`title-${tab}`}
                    className="block text-sm font-medium text-zinc-700"
                  >
                    Titolo
                  </label>
                  <input
                    id={`title-${tab}`}
                    type="text"
                    className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-zinc-800 focus:border-zinc-500 focus:outline-none"
                    value={draft.title}
                    maxLength={500}
                    onChange={(event) =>
                      update(tab, { title: event.target.value })
                    }
                  />
                </div>
                <div>
                  <label
                    htmlFor={`translation-${tab}`}
                    className="block text-sm font-medium text-zinc-700"
                  >
                    Contenuto
                  </label>
                  <div className="mt-1 overflow-hidden rounded border border-zinc-300">
                    <Editor
                      key={tab}
                      init={{
                        height: 320,
                        menubar: false,
                        browser_spellcheck: true,
                        contextmenu_never_use_native: false,
                        plugins: "lists link code",
                        toolbar:
                          "undo redo | styles | bold italic | bullist numlist | link | code",
                      }}
                      id={`translation-${tab}`}
                      value={draft.description}
                      disabled={busy}
                      onEditorChange={(value) =>
                        update(tab, { description: value })
                      }
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <label className="inline-flex cursor-pointer items-center gap-3">
                      <span className="text-sm font-medium text-zinc-700">
                        Pubblicato
                      </span>
                      <input
                        type="checkbox"
                        role="switch"
                        checked={draft.published}
                        className="sr-only peer"
                        onChange={(event) =>
                          update(tab, { published: event.target.checked })
                        }
                      />
                      <span
                        aria-hidden="true"
                        className={`relative h-6 w-12 rounded-full transition-colors duration-200 ease-in-out peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-500 ${draft.published ? "bg-gradient-to-br from-emerald-500 to-emerald-600" : "bg-gradient-to-br from-zinc-200 to-zinc-300"}`}
                      >
                        <span
                          className={`absolute left-0.5 top-0.5 inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ease-in-out ${draft.published ? "translate-x-6" : "translate-x-0"}`}
                        />
                      </span>
                    </label>
                  </div>
                </div>
                <div className="flex justify-end mt-24">
                  <button
                    className="
        group
        inline-flex
        cursor-pointer
        items-center
        gap-3
        rounded-2xl
        border
        border-emerald-200
        bg-gradient-to-br
        from-emerald-50
        to-green-100
        px-6
        py-3
        font-semibold
        text-emerald-800
        shadow-sm
        transition-all
        duration-200
        hover:-translate-y-0.5
        hover:border-emerald-300
        hover:shadow-lg
        active:translate-y-0
        active:scale-95
        disabled:cursor-not-allowed
        disabled:opacity-50
        disabled:hover:translate-y-0
        disabled:hover:shadow-sm
      "
                    type="submit"
                    disabled={busy}
                  >
                    <span
                      className="
          flex
          h-9
          w-9
          items-center
          justify-center
          rounded-xl
          bg-emerald-600
          text-white
          transition-all
          duration-300
          group-hover:rotate-12
          group-hover:scale-110
          group-disabled:rotate-0
          group-disabled:scale-100
        "
                    >
                      <CheckIcon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <span>{busy ? "Salvataggio..." : "Salva traduzione"}</span>
                  </button>
                </div>
              </fieldset>
            </form>
          )}
          {message && (
            <p
              role="status"
              className={`mt-4 text-sm ${error ? "text-red-700" : "text-emerald-700"}`}
            >
              {message}
            </p>
          )}
        </section>
      )}
    </div>
  );
}
