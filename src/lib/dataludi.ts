// Datos de los videojuegos de la sección Ludi Electronici.
// Cada juego enlaza a su `ruta` desde el carrusel (por defecto '/')
export interface Ludus {
  id: number;
  nomen: string;
  /** Nombre del archivo dentro de public/imagines/videojuegos/ (con extensión) */
  imago: string;
  /** Ruta a la que navega el clic en su imagen (si no se define: '/') */
  ruta?: string;
  /** Descripción breve (opcional) */
  descriptio?: string;
  categoria: string;
  dies: string;
  status: string;
  video: string;
}

export const ludi: Ludus[] = [
  {
    id: 0,
    nomen: 'Fides et Desperatio (DANA)',
    imago: 'F&D-DANA-diariodesarrollo1-miniatura.png',
    ruta: '/ludielectronici/0',
    categoria: 'JRPG y survival horror.',
    dies: '2026-',
    status: 'WIP',
    video:'',
  },
  {
    id: 1,
    nomen: 'Polcompball',
    imago: 'Polcompass.png',
    ruta: '/ludielectronici/1',
    categoria: 'JRPG y puzzle',
    dies: '2023-',
    status: 'WIP',
    video:'',
  },
  {
    id: 2,
    nomen: 'Sunroja & Lunablack',
    imago: 'portadasunrojavue.png',
    ruta: '/ludielectronici/2',
    categoria: 'JRPG y hack and slash.',
    dies: '2019-',
    status: 'WIP',
    video:'',
  },
];


