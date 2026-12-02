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

}

export const fundus = {
  imago: '/imagines/RRSS/fondo.png',
  alt: 'Fondo de la sección RRSS',
};


export const profilum = {
  imago: '/imagines/maici/logo.png',
  nomen: 'Golden the pilgrim',
  titulus: '@gnoseologywithgolden',
  bio: 'Artes visuales 2D 🎨✍🏻 y artes interactivas digitales 🎮 | 🇪🇸 |ESP/ENG | ✝️🇻🇦 | Multifandom | WIP',
  citatio: 'Sólo la Belleza de la Cruz nos salvará, no las ideologías.',
};

export const nexus: Nexus[] = [
  { id: 0, nomen: 'Golden the pilgrim', url: 'https://x.com/goldenthpilgrim', caput: 'Mis RRSS', color: 'bg-blue-500 text-white hover:bg-blue-400' },
  {
    id: 1,
    nomen: 'Bluesky',
    url: 'https://bsky.app/profile/goldenpilgrimarts.bsky.social/post/3mw4n6ayjpv2g',
    color: 'bg-sky-500 text-white hover:bg-sky-400',
  },
  {
    id: 2,
    nomen: 'Mis ensayos.',
    url: 'https://substack.com/@gnoseologiacongolden',
    color: 'bg-orange-500 text-white hover:bg-orange-400',
  },
  { id: 3, nomen: 'YouTube', url: 'https://www.youtube.com/@elgoldenresena_arts1478/videos', color: 'bg-red-600 text-white hover:bg-red-500' },
  { id: 4, nomen: 'IG', url: 'https://www.instagram.com/goldenarthethics/profilecard/?igsh=MTJobGpqYzQ0cTR2eA==', color: 'bg-fuchsia-600 text-white hover:bg-fuchsia-500' },
  { id: 5, nomen: 'Mí Odysee', url: 'https://odysee.com/@Gnoseolog%C3%ADaconGolden:8', color: 'bg-emerald-600 text-white hover:bg-emerald-500' },
  { id: 6, nomen: 'Game Jolt', url: 'http://gamejolt.com/invite/GoldenResena', color: 'bg-indigo-500 text-white hover:bg-indigo-400' },
  { id: 7, nomen: 'Listal', url: 'https://goldencriticas.listal.com/', color: 'bg-teal-600 text-white hover:bg-teal-500' },
  { id: 8, nomen: 'DeviantArt', url: 'https://www.deviantart.com/gr-artreview', color: 'bg-lime-600 text-white hover:bg-lime-500' },
];

// URLs extraídas de linktr.ee/goldencriticag. Los enlaces de promoción de la
// propia plataforma Linktree se han omitido a propósito.
