"use client";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

import SketchFrame from "@/Components/SketchFrame/SketchFrame";
import Spinner from "@/Components/Spinner/Spinner";
import { type Locale, messages } from "@/i18n/public";

import WritingCard from "./WritingCard";

type HomeCard = {
  key: string;
  taleId: string;
  imageUrl: string;
  typeText: string;
  type?: string | null;
  titleText: string;
};

interface HomeLatestWritingsProps {
  homeCards: HomeCard[];
  locale?: Locale;
}

const FILTER_CHANGE_EVENT = "writings-filter-change";

function subscribeToFilter(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(FILTER_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(FILTER_CHANGE_EVENT, onChange);
  };
}

function readFilter() {
  return new URLSearchParams(window.location.search).get("type") ?? "";
}

function readServerFilter() {
  return "";
}

export default function HomeLatestWritings({
  homeCards,
  locale = "it",
}: HomeLatestWritingsProps) {
  const m = messages[locale];
  const filterType = useSyncExternalStore(
    subscribeToFilter,
    readFilter,
    readServerFilter
  );
  const [query, setQuery] = useState("");
  const [debouncedFilter, setDebouncedFilter] = useState({
    type: filterType,
    query: "",
  });

  const loading =
    debouncedFilter.type !== filterType || debouncedFilter.query !== query;

  useEffect(() => {
    const handle = window.setTimeout(() => {
      setDebouncedFilter({ type: filterType, query });
    }, 200);
    return () => window.clearTimeout(handle);
  }, [filterType, query]);

  const filteredCards = useMemo(() => {
    const q = debouncedFilter.query.trim().toLowerCase();
    const type = debouncedFilter.type.toLowerCase();
    return homeCards.filter((card) => {
      const cardType = (card.type || card.typeText || "").toLowerCase();
      if (type && cardType !== type) return false;
      if (q.length >= 3 && !card.titleText.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [homeCards, debouncedFilter]);

  return (
    <section
      className="px-6 pb-12 pt-10 sm:px-10 sm:pb-16 sm:pt-14"
      aria-labelledby="ultimi-scritti"
    >
      <header className="mb-8 text-center">
        <h2
          id="ultimi-scritti"
          className="blockquote text-4xl font-semibold uppercase tracking-[0.18em] text-zinc-800"
        >
          {m.heading}
        </h2>
        <div className="mx-auto mt-4 h-[2px] w-20 bg-zinc-400" />
      </header>

      <div className="mx-auto max-w-[1200px] mb-6 container-filter">
        <SketchFrame className="h-full w-full">
          <div className="rounded-xl bg-white border border-zinc-200 p-6 shadow-sm">
            <div className="flex justify-center">
              <div className="flex w-full max-w-[760px] flex-col md:flex-row items-center gap-4 md:gap-6">
                <div className="flex flex-col w-full md:w-auto">
                  <label
                    htmlFor="filter-type"
                    className="mb-2 text-sm text-zinc-600"
                  >
                    {m.type}
                  </label>
                  <select
                    id="filter-type"
                    value={filterType}
                    className="w-full md:w-[220px] rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-700"
                    onChange={(e) => {
                      const val = e.target.value;
                      try {
                        const u = new URL(window.location.href);
                        if (val) u.searchParams.set("type", val);
                        else u.searchParams.delete("type");
                        history.replaceState(null, "", u.toString());
                        window.dispatchEvent(new Event(FILTER_CHANGE_EVENT));
                      } catch {
                        /* ignore */
                      }
                    }}
                  >
                    <option value="">{m.all}</option>
                    <option value="Pensiero">{m.categories.Pensiero}</option>
                    <option value="Poesia">{m.categories.Poesia}</option>
                    <option value="Racconto breve">
                      {m.categories["Racconto breve"]}
                    </option>
                  </select>
                </div>

                <div className="flex-1 flex flex-col w-full">
                  <label
                    htmlFor="search-title"
                    className="mb-2 text-sm text-zinc-600"
                  >
                    {m.title}
                  </label>
                  <input
                    id="search-title"
                    type="search"
                    value={query}
                    placeholder={m.search}
                    className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-700"
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="mt-3 text-center text-sm text-zinc-500">
              {query.trim().length > 0 && query.trim().length < 3 ? (
                <span>{m.searchHint}</span>
              ) : null}
            </div>
          </div>
        </SketchFrame>
      </div>

      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-fr">
        {loading && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/60">
            <Spinner size={48} message={m.busy} />
          </div>
        )}
        {filteredCards.length > 0 ? (
          filteredCards.map((card) => (
            <WritingCard key={card.key} card={card} locale={locale} />
          ))
        ) : (
          <p className="mt-6 text-center text-sm text-zinc-500 w-full col-span-full">
            {m.empty}
          </p>
        )}
      </div>
    </section>
  );
}
