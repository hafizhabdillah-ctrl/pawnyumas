import { FaHandshakeAngle, FaChildReaching, FaUserLock, FaClock } from "react-icons/fa6";
import { useLanguage } from "../i18n/LanguageContext";

const icons = [FaHandshakeAngle, FaChildReaching, FaUserLock];

export default function Gabung() {
  const { t } = useLanguage();

  return (
    <section id="gabung" className="bg-cream-200/60 py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-soga-600">
            {t.gabung.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-brown-900 sm:text-4xl">
            {t.gabung.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-brown-700">
            {t.gabung.desc}
          </p>
          <button
            type="button"
            disabled
            className="mt-8 inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-soga-600/60 px-6 py-3 text-sm font-semibold text-cream-50"
          >
            <FaClock className="h-3.5 w-3.5" />
            {t.gabung.cta}
          </button>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-brown-900">
            {t.gabung.rulesTitle}
          </h3>
          <div className="mt-4 flex flex-col gap-4">
            {t.gabung.rules.map(({ title, desc }, idx) => {
              const Icon = icons[idx];
              return (
                <div
                  key={idx}
                  className="flex items-start gap-4 rounded-2xl border border-brown-900/5 bg-white p-5 shadow-sm shadow-brown-900/5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-soga-600 text-cream-50">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-display text-base font-semibold text-brown-900">
                      {title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-brown-600">
                      {desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
