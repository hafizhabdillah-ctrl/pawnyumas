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
 *   fursuiter     Optional. Name of the fursuiter in the photo.
 *   photographer  Optional. Photographer credit.
 */
const gallery = [
  {
    src: "/gallery/placeholder-1.svg",
    width: 800,
    height: 1000,
    caption: { id: "Photowalk di Alun-Alun Purwokerto", en: "Photowalk at Purwokerto town square" },
    fursuiter: "Contoh Fursuiter A",
    photographer: "Contoh Fotografer",
  },
  {
    src: "/gallery/placeholder-2.svg",
    width: 1200,
    height: 800,
    caption: { id: "Furmeet bulanan", en: "Monthly furmeet" },
    fursuiter: "Contoh Fursuiter B",
    photographer: "Contoh Fotografer",
  },
  {
    src: "/gallery/placeholder-3.svg",
    width: 900,
    height: 900,
    caption: { id: "Sesi foto di Baturraden", en: "Photo session in Baturraden" },
    fursuiter: "Contoh Fursuiter C",
    photographer: "Contoh Fotografer",
  },
  {
    src: "/gallery/placeholder-4.svg",
    width: 800,
    height: 1200,
    caption: { id: "Kolaborasi fursuit lokal", en: "Local fursuit collab" },
    fursuiter: "Contoh Fursuiter D",
    photographer: "Contoh Fotografer",
  },
];

export default gallery;
