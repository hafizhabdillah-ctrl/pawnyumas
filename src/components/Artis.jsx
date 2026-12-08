import { useState } from "react";
import { FaInstagram, FaXTwitter, FaMugHot, FaLink, FaCircleInfo } from "react-icons/fa6";
import { SiKofi } from "react-icons/si";
import { useLanguage } from "../i18n/LanguageContext";
import artists from "../data/artists";

const platforms = {
  instagram: { label: "Instagram", Icon: FaInstagram },
  x: { label: "X", Icon: FaXTwitter },
  trakteer: { label: "Trakteer", Icon: FaMugHot },
  kofi: { label: "Ko-fi", Icon: SiKofi },
};

const statusStyles = {
  open: "bg-emerald-100 text-emerald-800",
  waitlist: "bg-amber-100 text-amber-800",
  closed: "bg-stone-200 text-stone-700",
};

const statusDots = {
  open: "bg-emerald-600",
  waitlist: "bg-amber-600",
  closed: "bg-stone-500",
};

export default function Artis() {
  const { t } = useLanguage();

  if (artists.length === 0) return null;

  return (
    <section id="artis" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-soga-600">
          {t.artis.eyebrow}
        </span>
        <h2 className="mt-3 font-display text-3xl font-semibold text-brown-900 sm:text-4xl">
          {t.artis.title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-brown-600 sm:text-base">
          {t.artis.desc}
        </p>
      </div>

      <div className="mx-auto mt-6 flex max-w-2xl items-start gap-3 rounded-2xl bg-soga-600/5 p-4 text-sm leading-relaxed text-brown-700">
        <FaCircleInfo className="mt-0.5 h-4 w-4 shrink-0 text-soga-600" />
        <p>{t.artis.note}</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {artists.map((artist) => (
          <ArtistCard key={artist.name} artist={artist} t={t.artis} />
        ))}
      </div>
    </section>
  );
}

function ArtistCard({ artist, t }) {
  const { name, avatar, specialties, status = "none", links } = artist;

  return (
    <div className="flex flex-col rounded-2xl border border-brown-900/5 bg-white p-5 shadow-sm shadow-brown-900/5">
      <div className="flex items-center gap-4">
        <Avatar name={name} src={avatar} />
        <div className="min-w-0">
          <h3 className="truncate font-display text-base font-semibold text-brown-900">
            {name}
          </h3>
          {status === "none" ? (
            <span className="mt-1 inline-flex items-center rounded-full border border-brown-900/10 px-2.5 py-0.5 text-xs font-medium text-brown-600">
              {t.status.none}
            </span>
          ) : (
            <span
              className={`mt-1 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                statusStyles[status] ?? statusStyles.closed
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${statusDots[status] ?? statusDots.closed}`} />
              {t.status[status] ?? status}
            </span>
          )}
        </div>
      </div>

      <ul className="mt-4 flex flex-wrap gap-2">
        {specialties.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-soga-600/10 px-3 py-1 text-xs font-medium text-soga-700"
          >
            {t.specialties[tag] ?? tag}
          </li>
        ))}
      </ul>

      {links.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-brown-900/5 pt-4">
          {links.slice(0, 2).map(({ platform, url }) => {
            const { label, Icon } = platforms[platform] ?? { label: platform, Icon: FaLink };
            return (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brown-700 transition-colors hover:text-soga-600"
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Avatar({ name, src }) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt=""
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-14 w-14 shrink-0 rounded-full object-cover ring-1 ring-brown-900/10"
      />
    );
  }

  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <span
      aria-hidden="true"
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-soga-600 font-display text-lg font-semibold text-cream-50"
    >
      {initials}
    </span>
  );
}
