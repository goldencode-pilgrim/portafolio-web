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
  { id: 0, nomen: 'Nebo', imago: 'Nebo.png',descriptione:'Nebo es un torbellino de energía, a menudo antipático y borde con los que le rodean y suele hablar sin pensar. Los que le conocen bien saben, sin embargo, que detrás de su máscara de falsa confianza se halla la inseguridad. A medida que avanza la historia y va madurando, también se le va notando más tranquilo y compasivo que antes. Tiene una cierta tendencia al TDAH y a la inestabilidad emocional.', citatio:'¡No hay nadie que pueda detenerme!'},
  { id: 1, nomen: 'Orch', imago: 'Orch.png', descriptione:'Para los que le rodean, Orch es un personaje misterioso al que es muy difícil acceder. No suele tomarse muy bien las críticas, a las que por lo general reacciona poniéndose a la defensiva. También resulta antipático y férreo en ocasiones. Es malhablado, tosco y tiende a ver las cosas en blanco y negro, aunque también posee su lado sentimental.', citatio:'La vida es como el espacio exterior, muchas luces pero en el fondo todo es un vacío nigérrimo inagotable.' },
  { id: 2, nomen: 'Belén', imago: 'Belén.png', descriptione:'Belén es una chica joven vivaracha, parlanchina y exuberante. Presenta rasgos de la personalidad histriónica, especialmente una necesidad constante de ser el centro de atención. Le cuesta controlar sus impulsos sexuales y no es capaz de elegir bien sus relaciones amorosas. Dado su ingenio para las dinámicas interpersonales y la manipulación, emplea su atractivo sexual como un medio para obtener sus fines, cosificándose en el proceso y degradándose', citatio:'¡Nadie entiende mi belleza!' },
  { id: 3, nomen: 'Gordi', imago: 'Gordi.png', descriptione:'Gordi es una burócrata por naturaleza: ordenada, eficiente e incluso excesivamente controladora. Le gusta sobreorganizarle la vida a los demás. Le cuesta procesar información nueva y mantenerse actualizada con lo que sucede a su alrededor, lo que lleva a problemas y a su estrecha visión del mundo.', citatio:'Mejor planear que improvisar.' },
];

// Rellena `descriptione` y `citatio` cuando tengas los textos.
