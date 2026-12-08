import { useCallback, useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaXmark, FaCircleInfo, FaPaw } from "react-icons/fa6";
import { useLanguage } from "../i18n/LanguageContext";
import gallery from "../data/gallery";

function localize(value, lang) {
  if (!value || typeof value === "string") return value;
  return value[lang] ?? value.id;
}

// Credits can be a plain name or { name, url }.
function toPerson(value) {
  if (!value) return null;
  return typeof value === "string" ? { name: value } : value;
}

function altText(photo) {
  const fursuiter = toPerson(photo.fursuiter);
  return photo.caption || (fursuiter ? `Fursuit ${fursuiter.name}` : "");
}

export default function Galeri() {
  const { t, lang } = useLanguage();
  const [openIndex, setOpenIndex] = useState(null);
  const close = useCallback(() => setOpenIndex(null), []);

  const photos = gallery.map((photo) => ({
    ...photo,
    caption: localize(photo.caption, lang),
  }));

  return (
    <section id="galeri" className="bg-cream-200/60 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-soga-600">
            {t.galeri.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-brown-900 sm:text-4xl">
            {t.galeri.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-brown-600 sm:text-base">
            {t.galeri.desc}
          </p>
        </div>

        <div className="mx-auto mt-6 flex max-w-2xl items-start gap-3 rounded-2xl bg-soga-600/5 p-4 text-sm leading-relaxed text-brown-700">
          <FaCircleInfo className="mt-0.5 h-4 w-4 shrink-0 text-soga-600" />
          <p>{t.galeri.note}</p>
        </div>

        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {photos.map((photo, idx) => (
            <figure
              key={photo.src}
              className="mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-brown-900/5 bg-white shadow-sm shadow-brown-900/5"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(idx)}
                className="group block w-full overflow-hidden"
              >
                <img
                  src={photo.src}
                  alt={altText(photo)}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
              <figcaption className="p-4">
                {photo.caption && (
                  <p className="text-sm font-medium text-brown-900">{photo.caption}</p>
                )}
                <Credits photo={photo} photoBy={t.galeri.photoBy} tone="light" />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {openIndex !== null && (
        <Lightbox
          photos={photos}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={close}
          t={t.galeri}
        />
      )}
    </section>
  );
}

function Credits({ photo, photoBy, tone }) {
  const fursuiter = toPerson(photo.fursuiter);
  const photographer = toPerson(photo.photographer);
  if (!fursuiter && !photographer) return null;
  const muted = tone === "dark" ? "text-cream-200/70" : "text-brown-600";
  const strong = tone === "dark" ? "text-cream-50" : "text-brown-800";

  return (
    <p className={`mt-1 flex flex-wrap items-center gap-x-2 text-xs ${muted}`}>
      {fursuiter && (
        <span className={`inline-flex items-center gap-1 font-semibold ${strong}`}>
          <FaPaw className="h-3 w-3 text-soga-500" />
          <PersonName person={fursuiter} />
        </span>
      )}
      {fursuiter && photographer && <span aria-hidden="true">·</span>}
      {photographer && (
        <span>
          {photoBy} <PersonName person={photographer} />
        </span>
      )}
    </p>
  );
}

function PersonName({ person }) {
  if (!person.url) return person.name;
  return (
    <a
      href={person.url}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-current/30 underline-offset-2 transition-colors hover:text-soga-500 hover:decoration-current"
    >
      {person.name}
    </a>
  );
}

function Lightbox({ photos, index, onChange, onClose, t }) {
  const closeRef = useRef(null);
  const count = photos.length;
  const photo = photos[index];

  const prev = useCallback(() => onChange((i) => (i - 1 + count) % count), [onChange, count]);
  const next = useCallback(() => onChange((i) => (i + 1) % count), [onChange, count]);

  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowLeft") prev();
      else if (event.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  // Lock page scroll and move focus into the dialog while it's open, then
  // hand focus back to the photo that opened it.
  useEffect(() => {
    const opener = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, []);

  const navButton =
    "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 transition-colors hover:bg-cream-50/20";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={altText(photo) || t.title}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-brown-900/90 p-4 backdrop-blur-sm sm:p-16"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={t.close}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 transition-colors hover:bg-cream-50/20"
      >
        <FaXmark className="h-5 w-5" />
      </button>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              prev();
            }}
            aria-label={t.prev}
            className={`${navButton} left-2 sm:left-4`}
          >
            <FaChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              next();
            }}
            aria-label={t.next}
            className={`${navButton} right-2 sm:right-4`}
          >
            <FaChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      <figure
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-full max-w-5xl flex-col items-center"
      >
        <img
          key={photo.src}
          src={photo.src}
          alt={altText(photo)}
          className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
        />
        <figcaption className="mt-4 text-center">
          {photo.caption && (
            <p className="text-sm font-medium text-cream-50">{photo.caption}</p>
          )}
          <div className="flex justify-center">
            <Credits photo={photo} photoBy={t.photoBy} tone="dark" />
          </div>
          <p className="mt-2 text-xs text-cream-200/60">
            {index + 1} / {count}
          </p>
        </figcaption>
      </figure>
    </div>
  );
}
