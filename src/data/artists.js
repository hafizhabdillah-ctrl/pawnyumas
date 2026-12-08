/**
 * Artist Alley listing. Opt-in only: add an artist here only after they ask
 * to be listed, and update or remove their entry whenever they request it.
 *
 * Fields:
 *   name        Display name.
 *   avatar      Path to an image in public/artists/, e.g. "/artists/nama.webp".
 *               Use null to show the artist's initials instead.
 *   specialties Tag keys. Labels come from `artis.specialties` in
 *               src/i18n/translations.js; unknown keys are shown as written.
 *   status      Optional commission status, defaults to "none":
 *                 "open" | "waitlist" | "closed"  shown as a coloured badge
 *                 "none"  doesn't take commissions; shown as a neutral
 *                         "Berkarya untuk hobi" / "Creates for fun" tag
 *   links       Up to 2 entries of { platform, url }. Known platforms:
 *               instagram, x, trakteer, kofi. Anything else gets a generic icon.
 */
const artists = [
  {
    name: "Contoh Artis A",
    avatar: null,
    specialties: ["ilustrasi", "chibi"],
    status: "open",
    links: [
      { platform: "instagram", url: "#" },
      { platform: "trakteer", url: "#" },
    ],
  },
  {
    name: "Contoh Artis B",
    avatar: null,
    specialties: ["fursuit"],
    status: "none",
    links: [{ platform: "kofi", url: "#" }],
  },
];

export default artists;
