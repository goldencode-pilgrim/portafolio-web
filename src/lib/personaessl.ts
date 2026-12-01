// Datos de los personajes de "Sunroja & Lunablack".
// El `id` de cada personaje genera la URL dinámica:
//   /ludielectronici/2/personae0, personae1, ...
export interface PersonaSl {
  id: number;
  nomen: string;
  /** Nombre del archivo dentro de public/imagines/ludici/ */
  imago?: string;
  /** Descripción del personaje (opcional) */
  descriptione?: string;
  /** Cita característica (opcional) */
  citatio?: string;
}

export const personaeSl: PersonaSl[] = [
  { id: 0, nomen: 'Nebo', imago: 'Nebo.png' },
  { id: 1, nomen: 'Orch', imago: 'Orch.png' },
  { id: 2, nomen: 'Belén', imago: 'Belén.png' },
  { id: 3, nomen: 'Gordi', imago: 'Gordi.png' },
];

// Rellena `descriptione` y `citatio` cuando tengas los textos.
