/**
 * Galeri photos. Only add a photo once everyone involved (the fursuiter in it
 * and the photographer) has agreed to it being shown here, and remove it
 * whenever any of them asks.
 *
 * Fields:
 *   src           Path to an image in public/gallery/, e.g. "/gallery/photowalk-01.webp".
 *   width, height Optional pixel size of the image. Lets the grid reserve the
 *                 right space before a lazy-loaded photo arrives.
 *   caption       Optional. A plain string, or { id, en } for a caption per language.
 *   fursuiter     Optional. Who's in the photo: a plain name ("Volni"), or
 *                 { name, url } to link the name to their social page.
 *   photographer  Optional. Photo credit, in the same string or { name, url } form.
 */
const pinusCaption = {
  id: "Photoshoot di Hutan Pinus Limpakuwus",
  en: "Photoshoot at Limpakuwus Pine Forest",
};

const gallery = [
  {
    src: "/gallery/jul-2026-01.webp",
    width: 1200,
    height: 1600,
    caption: "Sheshimatsuri New Small World",
    fursuiter: "Volni",
    photographer: "OxideXen",
  },
  {
    src: "/gallery/jul-2026-02.webp",
    width: 1600,
    height: 1200,
    caption: "Sheshimatsuri New Small World",
    fursuiter: "Volni",
    photographer: "OxideXen",
  },
  {
    src: "/gallery/nov-2026-01.webp",
    width: 1202,
    height: 1600,
    caption: pinusCaption,
    fursuiter: "Volni",
    photographer: "OxideXen",
  },
  {
    src: "/gallery/nov-2026-02.webp",
    width: 1200,
    height: 1600,
    caption: pinusCaption,
    fursuiter: "Kiko",
    photographer: "OxideXen",
  },
  {
    src: "/gallery/nov-2026-03.webp",
    width: 1200,
    height: 1600,
    caption: pinusCaption,
    fursuiter: "Kiko",
    photographer: "OxideXen",
  },
  {
    src: "/gallery/nov-2026-04.webp",
    width: 1200,
    height: 1600,
    caption: pinusCaption,
    fursuiter: "Kiko & Volni",
    photographer: "OxideXen",
  },
];

export default gallery;
