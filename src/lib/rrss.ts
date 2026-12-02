// Datos del "linktree" de la sección RRSS (perfil @gnoseologywithgolden).
export interface Nexus {
  id: number;
  nomen: string;
  url: string;
  imago?: string;
  /** Descripción que aparece bajo el nombre (opcional) */
  descriptio?: string;
  /** Encabezado de sección previo al enlace (opcional, como en Linktree) */
  caput?: string;
  /** Color de fondo del enlace (opcional, como en Linktree) */
  color?: string;
  /** Icono de la plataforma (nombre de Iconify, ej: 'simple-icons:x'); sin él, no se dibuja */
  icono?: string;
  /** Imagen propia para el icono (ruta en /imagines/…), para plataformas sin icono en librerías */
  iconoImagen?: string;

}

export const fundus = {
  imago: '/imagines/RRSS/fondo.png',
  alt: 'Fondo de la sección RRSS',
};


export const profilum = {
  imago: '/imagines/maici/logo.png',
  nomen: 'Golden the pilgrim',
  titulus: '@gnoseologywithgolden',
  bio: 'Artes visuales 2D y narrativas 🎨✍🏻 y artes interactivas digitales 🎮 | 🇪🇸 |ESP/ENG | ✝️🇻🇦 | Multifandom | WIP',
  citatio: 'Sólo la Belleza de la Cruz nos salvará, no las ideologías.',
};

export const nexus: Nexus[] = [
  // { id: 0, nomen: 'Golden the pilgrim', url: 'https://x.com/goldenthpilgrim/status/2101242502623748226', color: 'bg-linear-to-r from-black via-gray-500 to-white text-white', icono: 'simple-icons:x' },
  {
    id: 1,
    nomen: 'Bluesky',
    url: 'https://bsky.app/profile/goldenpilgrimarts.bsky.social/post/3mw4n6ayjpv2g',
    color: 'bg-linear-to-r from-blue-900 via-blue-500 to-white text-white',
    icono: 'simple-icons:bluesky', caput: 'Mis RRSS'
  },
  {
    id: 2,
    nomen: 'Mis ensayos.',
    url: 'https://substack.com/@gnoseologiacongolden',
    color: 'bg-linear-to-r from-orange-500 via-orange-400 to-white text-white',
    icono: 'simple-icons:substack',
  },
  { id: 3, nomen: 'YouTube', url: 'https://www.youtube.com/@elgoldenresena_arts1478/videos', color: 'bg-linear-to-r from-red-600 via-red-900 to-white text-white ', icono: 'simple-icons:youtube' },
  { id: 4, nomen: 'IG', url: 'https://www.instagram.com/goldenarthethics/', color: 'bg-gradient-to-br from-violet-500 via-rose-500 via-red-500 via-orange-500 to-yellow-500', icono: 'simple-icons:instagram' },
  { id: 5, nomen: 'Mí Odysee', url: 'https://odysee.com/@Gnoseolog%C3%ADaconGolden:8', color: 'bg-gradient-to-br from-pink-600 via-pink-500 via-orange-600 via-orange-500 to-yellow-500 text-white ', icono: 'simple-icons:odysee' },
  { id: 6, nomen: 'Game Jolt', url: 'http://gamejolt.com/invite/GoldenResena', color: 'bg-gradient-to-br from-gray-900 via-gray-300 via-green-900 to-lime-500 text-white', icono: 'simple-icons:gamejolt' },
  { id: 7, nomen: 'Listal', url: 'https://goldencriticas.listal.com/', color: 'bg-linear-to-r from-black via-gray-500 to-gray-900', iconoImagen: '/imagines/RRSS/listal.svg' },
  { id: 8, nomen: 'DeviantArt', url: 'https://www.deviantart.com/gr-artreview', color: 'bg-radial from-green-600 from-40% to-black text-white', icono: 'simple-icons:deviantart' },
];

// URLs extraídas de linktr.ee/goldencriticag. Los enlaces de promoción de la
// propia plataforma Linktree se han omitido a propósito.
