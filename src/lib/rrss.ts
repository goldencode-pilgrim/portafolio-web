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
}

export const profilum = {
  imago:'/public/imagines/maici/logo.png',
  nomen: 'Golden the pilgrim',
  titulus: '@gnoseologywithgolden',
  bio: 'Artes visuales 2D 🎨✍🏻 y artes interactivas digitales 🎮 | 🇪🇸 |ESP/ENG | ✝️🇻🇦 | Multifandom | WIP',
  citatio: 'Sólo la Belleza de la Cruz nos salvará, no las ideologías.',
};

export const nexus: Nexus[] = [
  { id: 0, nomen: 'Golden the pilgrim', url: 'https://x.com/goldenthpilgrim',caput: 'Mis RRSS' },
  {
    id: 1,
    nomen: 'Bluesky',
    url: 'https://bsky.app/profile/goldenpilgrimarts.bsky.social/post/3mw4n6ayjpv2g', },
  {
    id: 2,
    nomen: 'Mis ensayos.',
    url: 'https://substack.com/@gnoseologiacongolden',
    },
  { id: 3, nomen: 'YouTube', url: 'https://www.youtube.com/@elgoldenresena_arts1478/videos' },
  { id: 4, nomen: 'IG', url: 'https://www.instagram.com/goldenarthethics/profilecard/?igsh=MTJobGpqYzQ0cTR2eA==' },
  { id: 5, nomen: 'Mí Odysee', url: 'https://odysee.com/@Gnoseolog%C3%ADaconGolden:8' },
  { id: 6, nomen: 'Game Jolt', url: 'http://gamejolt.com/invite/GoldenResena' },
  { id: 7, nomen: 'Listal', url: 'https://goldencriticas.listal.com/' },
  { id: 8, nomen: 'DeviantArt', url: 'https://www.deviantart.com/gr-artreview' },
];

// URLs extraídas de linktr.ee/goldencriticag. Los enlaces de promoción de la
// propia plataforma Linktree se han omitido a propósito.
