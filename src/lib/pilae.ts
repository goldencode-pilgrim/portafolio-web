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
 { id: 0, nomen: 'Marxismo-leninismo', imago: 'marxismleninism.png', descriptione:'Una ideología que aboga por la destrucción del estado burgués sustituyéndolo por una democracia totalitaria por medio de una dictadura del proletariado. También busca socializar la economía concentrado capitales en manos del estado.', citatio:'¡Proletarios de todos los países, uníos!' },
 { id: 1, nomen: 'Natcap', imago: 'natcap.png', descriptione:'Una ideología que aboga por una dictadura totalitaria y la privatización de la economía. Puede abogar o no por posturas culturales conservadoras, liberales, reaccionarias, etc.', citatio:'La democracia es incompatible con el libre mercado.' },
 { id: 2, nomen: 'Ankom', imago: 'Ankom.png', descriptione:'Una ideología que aboga por la abolición del estado y la colectivización de los medios de producción, así como abogar por una forma de gobierno asamblearia.', citatio:'Ni Dios, ni patria ni patrón.' },
 { id: 3, nomen: 'Ancap', imago: 'ancap.png', descriptione:'Una ideología que aboga por la abolición del estado y su sustitución por gobiernos privados contractualistas.', citatio:'El estado mínimo es comunista.' },
 { id: 4, nomen: 'Proteccionismo', imago: 'Protectionism.png', descriptione:'Una ideología que apoya una economía intervenida por el estado para incentivar el crecimiento de la industria y su protección. Es la versión más moderada de la izquierda autoritaria.', citatio:'No se puede esperar que una industria nueva compita en igualdad de condiciones con las ya establecidas en el extranjero sin el apoyo y la protección temporal del Estado' },
 { id: 5, nomen: 'Eco-conservadurismo', imago: 'Ecocon.png', descriptione:'Es la ideología que aboga por conservar las instituciones sociales que permiten la democracia liberal a la par de defender ciertas tradiciones y costumbres aunadas a la defensa del medio ambiente. Es la versión moderada de la derecha autoritaria.', citatio:'Conservemos la naturaleza y las buenas costumbres' },
 { id: 6, nomen: 'Socialismo liberal', imago: 'libsoc.png', descriptione:'Es una ideología que defiende la democracia liberal y las reformas como medio para llegar a una sociedad socialista. También suele defender valores humanistas e iluministas. Es la versión moderada de la izquierda liberal.', citatio:'La educación del pueblo es el camino al socialismo.' },
 { id: 7, nomen: 'Tecno-liberalismo', imago: 'technolib.png', descriptione:'Es una ideología que aboga por un gobierno de expertos técnicos elegidos democráticamente para orientar las decisiones políticas a la vez de defender el libre mercado como medio para la mejoría, eficiencia, progreso, etc.', citatio:'Los expertos deben gobernar porque saben lo que es mejor.' },

];

// Rellena `descriptione` y `citatio` cuando tengas los textos.
