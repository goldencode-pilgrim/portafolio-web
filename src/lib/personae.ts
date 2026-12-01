// Datos de los personajes de "Fides et Desperatio" (DANA).
// El `id` de cada personaje es el que aparece en la URL dinámica:
//   /ludielectronici/f&d-dana/personae0, personae1, ...
export interface Persona {
  id: number;
  nomen: string;
  /** Nombre del archivo dentro de public/imagines/ludici/ (opcional) */
  imago?: string;
  /** Descripción del personaje (opcional) */
  descriptione?: string;
  /** Cita característica (opcional) */
  citatio?: string;
}

export const personae: Persona[] = [
  { id: 0, nomen: 'Víctor',imago: 'Victor.png', descriptione: 'El protagonista de la historia, un joven valiente y decidido.', citatio: 'La esperanza es lo último que se pierde.' },
  { id: 1, nomen: 'David', imago: 'David.png', descriptione: 'Un amigo de Victor, siempre presente para apoyarlo.', citatio: 'La amistad es el mejor refugio en los tiempos difíciles.' },
  { id: 2, nomen: 'Tonina', imago: 'Tonina.png', descriptione: 'Una figura misteriosa que aparece en momentos cruciales.', citatio: 'La verdad a menudo es más compleja de lo que parece.' },
  { id: 3, nomen: 'Amparo', imago: 'Amparo.png', descriptione: 'La voz de la razón en medio del caos.', citatio: 'La sabiduría viene con la experiencia.' },
];

// Esquema básico sin datos reales todavía: añade `imago`, `descriptione`
// y `citatio` cuando los tengas. Las imágenes irán en public/imagines/ludici/.
// (Los nombres son provisionales, tomados del título del juego.)
