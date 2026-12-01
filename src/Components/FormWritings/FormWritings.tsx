"use client";

import { CheckIcon, PhotoIcon } from "@heroicons/react/24/outline";
import { Editor } from "@hugerte/hugerte-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import FullPageLoader from "@/Components/FullPageLoader/FullPageLoader";
import type { TaleImage } from "@/schemas/tales";
import { TALE_FORM_KEYS } from "@/schemas/tales";

type CoverImage = TaleImage;

type TaleResponse = {
  id?: string;
  _id?: string;
  title?: string | null;
  type?: string;
  description?: string;
  CoverImage?: CoverImage;
  error?: unknown;
  published?: boolean;
};

type FormWritingsProps = {
  mode?: "create" | "edit";
  taleId?: string;
};

export default function FormWritings({
  mode = "create",
  taleId,
}: FormWritingsProps) {
  const isEditMode = mode === "edit";
  const [titolo, setTitolo] = useState("");
  const [tipo, setTipo] = useState("Poesia");
  const [contenuto, setContenuto] = useState("");
  const [copertinaName, setCopertinaName] = useState("");
  const [coverPreview, setCoverPreview] = useState<string | undefined>();
  const prevObjectUrlRef = useRef<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [published, setPublished] = useState(true);

  useEffect(() => {
    const loadTale = async () => {
      if (!isEditMode) {
        return;
      }
      if (!taleId) {
        setError("ID scritto mancante");
        return;
      }

      setLoadingData(true);
      setError(null);
      try {
        const res = await fetch(`/api/tales/${encodeURIComponent(taleId)}`, {
          method: "GET",
          credentials: "include",
        });
        const data = (await res.json()) as TaleResponse;
        console.log("Fetched tale data:", data);
        if (!res.ok || data.error) {
          setError("Impossibile caricare lo scritto da modificare");
          return;
        }

        setTitolo(data.title ?? "");
        setTipo(data.type ?? "Poesia");
        setContenuto(data.description ?? "");
        setPublished(
          typeof data.published === "boolean" ? data.published : true
        );
        setCopertinaName(data.CoverImage?.name ?? "");
        setCoverPreview(data.CoverImage?.url ?? undefined);
      } catch {
        setError("Errore di rete durante il caricamento");
      } finally {
        setLoadingData(false);
      }
    };

    void loadTale();
  }, [isEditMode, taleId]);

  useEffect(() => {
    return () => {
      if (prevObjectUrlRef.current) {
        try {
          URL.revokeObjectURL(prevObjectUrlRef.current);
        } catch {}
        prevObjectUrlRef.current = null;
      }
    };
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setError(null);
    setSuccess(null);
    setLoading(true);

    // Prendi i valori direttamente dallo stato React
    const copertinaInput = (
      form.elements.namedItem("copertina") as HTMLInputElement
    )?.files?.[0];

    const formData = new FormData();
    formData.append(TALE_FORM_KEYS.title, titolo);
    formData.append(TALE_FORM_KEYS.tipo, tipo);
    formData.append(TALE_FORM_KEYS.description, contenuto);
    formData.append(TALE_FORM_KEYS.published, String(published));
    if (copertinaInput && copertinaInput.size > 0) {
      formData.append("CoverImage", copertinaInput, copertinaInput.name);
      formData.append("fileName", copertinaInput.name);
    }

    try {
      const endpoint =
        isEditMode && taleId
          ? `/api/tales/${encodeURIComponent(taleId)}`
          : "/api/tales/create";
      const method = isEditMode ? "PUT" : "POST";

      let res = await fetch(endpoint, {
        method,
        credentials: "include",
        body: formData,
      });

      if (isEditMode && res.status === 405) {
        res = await fetch(endpoint, {
          method: "PATCH",
          credentials: "include",
          body: formData,
        });
      }

      const data = (await res.json()) as {
        error?: unknown;
        code?: string;
        message?: string;
      };
      if (res.ok && !data.error && !data.code) {
        setSuccess(
          isEditMode
            ? "Scritto modificato con successo!"
            : "Racconto salvato con successo!"
        );

        if (!isEditMode) {
          setTitolo("");
          setTipo("Poesia");
          setContenuto("");
          setCopertinaName("");
          if (prevObjectUrlRef.current) {
            try {
              URL.revokeObjectURL(prevObjectUrlRef.current);
            } catch {}
            prevObjectUrlRef.current = null;
          }
          setCoverPreview(undefined);
          form.reset();
        }
      } else {
        const serverMessage =
          typeof data.message === "string"
            ? data.message
            : typeof data.error === "string"
              ? data.error
              : "Errore sconosciuto";
        setError("Errore dal server: " + serverMessage);
      }
    } catch (err) {
      setError("Errore di rete: " + String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="w-full space-y-6" onSubmit={onSubmit}>
      <FullPageLoader show={loadingData} message="Apro lo scritto" />
      <FullPageLoader
        show={loading}
        message={isEditMode ? "Salvo le modifiche" : "Salvo lo scritto"}
      />
      {error && <div className="text-red-600 font-semibold">{error}</div>}
      {success && <div className="text-green-700 font-semibold">{success}</div>}
      <div>
        <label
          htmlFor="tipo"
          className="block text-sm font-medium text-zinc-700"
        >
          Tipo
        </label>
        <select
          id="tipo"
          name="tipo"
          value={tipo}
          className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-zinc-800 focus:border-zinc-500 focus:outline-none"
          onChange={(e) => setTipo(e.target.value)}
        >
          <option>Poesia</option>
          <option>Racconto breve</option>
          <option>Pensiero</option>
        </select>
      </div>
      <div>
        <label
          htmlFor="titolo"
          className="block text-sm font-medium text-zinc-700"
        >
          Titolo
        </label>
        <input
          id="titolo"
          name="titolo"
          type="text"
          value={titolo}
          className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-zinc-800 focus:border-zinc-500 focus:outline-none"
          onChange={(e) => setTitolo(e.target.value)}
        />
      </div>
      <div>
        <label
          htmlFor="contenuto"
          className="block text-sm font-medium text-zinc-700"
        >
          Contenuto
        </label>
        <div className="mt-1 overflow-hidden rounded border border-zinc-300">
          <Editor
            init={{
              height: 320,
              menubar: false,
              browser_spellcheck: true,
              contextmenu_never_use_native: false,
              plugins: "lists link code",
              toolbar:
                "undo redo | styles | bold italic | bullist numlist | link | code",
            }}
            id="contenuto"
            textareaName="contenuto"
            value={contenuto}
            onEditorChange={(value) => setContenuto(value)}
          />
        </div>
        <input readOnly type="hidden" name="contenuto" value={contenuto} />
        <div className="mt-4">
          <div className="flex items-center justify-between">
            <label className="inline-flex items-center cursor-pointer gap-3">
              <span className="text-sm font-medium text-zinc-700">
                Pubblicato
              </span>
              <input
                id="published"
                name={TALE_FORM_KEYS.published}
                type="checkbox"
                checked={published}
                className="sr-only peer"
                onChange={(e) => setPublished(e.target.checked)}
              />

              <div
                aria-hidden
                className={`relative w-12 h-6 rounded-full transition-colors duration-200 ease-in-out focus:outline-none ${
                  published
                    ? "bg-gradient-to-br from-emerald-500 to-emerald-600"
                    : "bg-gradient-to-br from-zinc-200 to-zinc-300"
                }`}
              >
                <span
                  className={`absolute left-0.5 top-0.5 inline-block h-5 w-5 rounded-full bg-white shadow transform transition-transform duration-200 ease-in-out ${
                    published ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </div>
            </label>

            <input
              readOnly
              type="hidden"
              name={TALE_FORM_KEYS.published}
              value={String(published)}
            />
          </div>
        </div>
      </div>
      <div className="space-y-6">
        <div>
          <label
            htmlFor="copertina"
            className="block text-sm font-semibold text-zinc-700"
          >
            Copertina
          </label>

          <input
            id="copertina"
            name="copertina"
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              setCopertinaName(file?.name ?? "");
              // revoke previous object URL if any
              if (prevObjectUrlRef.current) {
                try {
                  URL.revokeObjectURL(prevObjectUrlRef.current);
                } catch {}
                prevObjectUrlRef.current = null;
              }
              if (file) {
                const objUrl = URL.createObjectURL(file);
                prevObjectUrlRef.current = objUrl;
                setCoverPreview(objUrl);
              } else {
                setCoverPreview(undefined);
              }
            }}
          />

          <div className="mt-2 flex items-center gap-4 justify-between">
            <label
              className="
        group
        inline-flex
        cursor-pointer
        items-center
        gap-3
        rounded-2xl
        border
        border-sky-200
        bg-white
        px-5
        py-3
        font-semibold
        text-zinc-800
        shadow-sm
        transition-all
        duration-200
        hover:-translate-y-0.5
        hover:border-sky-300
        hover:bg-sky-50
        hover:shadow-md
        active:translate-y-0
        active:scale-95
      "
              htmlFor="copertina"
            >
              <span
                className="
          flex
          h-9
          w-9
          items-center
          justify-center
          rounded-xl
          bg-sky-500
          text-white
          transition-all
          duration-300
          group-hover:rotate-6
          group-hover:scale-110
          group-hover:bg-sky-600
        "
              >
                <PhotoIcon className="h-5 w-5" aria-hidden="true" />
              </span>

              <span>Seleziona copertina</span>
            </label>

            {coverPreview ? (
              <Image
                unoptimized
                width={96}
                height={64}
                src={coverPreview}
                alt="Anteprima copertina"
                className="h-16 w-24 rounded object-cover border border-zinc-200"
              />
            ) : (
              <div className="h-16 w-24 rounded bg-zinc-50 border border-zinc-200 flex items-center justify-center text-xs text-zinc-400">
                Anteprima
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-4">
            <div></div>
            <div
              className={`
              mt-3
              flex
              min-h-12
              items-center
              rounded-xl
              border
              px-4
              py-3
              text-sm
              font-medium
              transition-all
              duration-200
              ${
                copertinaName
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-zinc-200 bg-zinc-50 text-zinc-500"
              }
              `}
            >
              <span className="truncate">
                {copertinaName || "Nessun file selezionato"}
              </span>
            </div>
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
            disabled={loading || loadingData}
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

            <span>
              {loading
                ? "Salvataggio..."
                : isEditMode
                  ? "Salva modifiche"
                  : "Pubblica"}
            </span>
          </button>
        </div>
      </div>
    </form>
  );
}
