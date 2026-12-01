// Datos de los personajes (bolas) de Polcompball.
// El `id` de cada uno genera la URL dinámica:
//   /ludielectronici/1/pilae0, pilae1, ...
export interface Pila {
  id: number;
  nomen: string;
  /** Nombre del archivo dentro de public/imagines/ludici/ */
  imago?: string;
  /** Descripción del personaje (opcional) */
  descriptione?: string;
  /** Cita característica (opcional) */
  citatio?: string;
}

export const pilae: Pila[] = [
  { id: 0, nomen: 'Ancap', imago: 'ancap.png' },
  { id: 1, nomen: 'Ankom', imago: 'Ankom.png' },
  { id: 2, nomen: 'Natcap', imago: 'natcap.png' },
  { id: 3, nomen: 'Marxismo-leninismo', imago: 'marxismleninism.png' },
];

// Rellena `descriptione` y `citatio` cuando tengas los textos.
