import { computed, ref } from 'vue';

export function usePaginacion<T>(elementos: () => T[], inPagina = 4) {
  const nuncPaginae = ref(1);

  const totalPaginae = computed(() => Math.ceil(elementos().length / inPagina));

  /** Los elementos de la página actual */
  const lista = computed(() => {
    const inicio = (nuncPaginae.value - 1) * inPagina;
    return elementos().slice(inicio, inicio + inPagina);
  });

  /** Cambia de página validando el rango */
  const ireAdPaginam = (pagina: number) => {
    if (pagina >= 1 && pagina <= totalPaginae.value) {
      nuncPaginae.value = pagina;
    }
  };

  /** Los números de página para los botones numerados */
  const paginaNumeri = computed(
    () => [...Array(totalPaginae.value)].map((_, i) => i + 1),
  );

  return { nuncPaginae, totalPaginae, lista, ireAdPaginam, paginaNumeri };
}
