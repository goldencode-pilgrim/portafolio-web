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
  { id: 0, nomen: 'Víctor',imago: 'Victor.png', descriptione: 'Un joven cura tradicional, dado a la intelectualidad y en busca de salvar a las almas. Sin embargo lucha con su curiositas, cólera y dificultad para las relaciones sociales.', citatio: 'Sólo Dios es soberano.' },
  { id: 1, nomen: 'David', imago: 'David.png', descriptione: 'Un joven polícia que lucha por la justicia y por la patria a menoscabo de su concordia con sus compañeros tibios o corruptos. Es reservado y le cuesta llevarse bien con los demás.', citatio: 'La justicia debe triunfar por el bien de España.' },
  { id: 2, nomen: 'Tonina/Antonio', imago: 'Tonina.png', descriptione: 'Un joven con disforia sexual que lucha por encontrar su identidad y buscar su propósito. Posee un gran potencial y destreza en las inginerías pero su caos no le deja desarrollarse.', citatio: 'Cada persona tiene un camino único que recorrer, yo quiero elegir el mío.' },
  { id: 3, nomen: 'Amparo', imago: 'Amparo.png', descriptione: 'Una enfermera de mediana edad enfocada en su comunidad, aunque en ocasiones sea por razones narcicistas. Apoya cualquier idea política del momento, rechazando a los que no piensan como ella por ser "fachas".', citatio: 'No podemos estar en paz como sociedad, sin igualdad y compresión.' },
];

// Esquema básico sin datos reales todavía: añade `imago`, `descriptione`
// y `citatio` cuando los tengas. Las imágenes irán en public/imagines/ludici/.
// (Los nombres son provisionales, tomados del título del juego.)
