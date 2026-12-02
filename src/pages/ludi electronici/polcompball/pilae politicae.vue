<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { pilae } from '@/lib/pilae';

const router = useRouter();

// Sistema de paginación (como en la Colectione de Simpsons):
// 4 personajes por página, botones Anterior / numerados / Siguiente.
const inPagina = 4;
const nuncPaginae = ref(1);
const totalPaginae = Math.ceil(pilae.length / inPagina);

const listaPilae = computed(() => {
  const inicio = (nuncPaginae.value - 1) * inPagina;
  const fin = inicio + inPagina;
  return pilae.slice(inicio, fin);
});

const ireAdPaginam = (pagina: number) => {
  if (pagina >= 1 && pagina <= totalPaginae) {
    nuncPaginae.value = pagina;
  }
};

const paginaNumeri: number[] = [...Array(totalPaginae)].map((_, i) => i + 1);
</script>


<template>
  <div class="flex flex-col items-center gap-8 w-full max-w-3xl my-8 mx-auto text-white">
    <div class="text-center">
      <h1 class="font-bold text-xl lg:text-5xl mb-3">Pilae politicae</h1>
      <p class="mb-5 opacity-80">Elige un personaje para ver su ficha</p>
    </div>

    <!-- Rejilla 2×2: tarjetas con marco interior redondeado y retrato completo -->
    <div class="grid grid-cols-2 gap-8 mx-auto w-full">
      <div
        v-for="pila in listaPilae"
        :key="pila.id"
        class="cursor-pointer rounded-lg border border-black bg-black p-4 hover:bg-red-700 transition-colors"
        @click="router.push(`/ludielectronici/1/pilae${pila.id}`)"
      >
        <div class="h-[220px] rounded-lg border border-red-400/50 bg-red-900/40 overflow-hidden flex items-center justify-center">
          <img
            v-if="pila.imago"
            class="h-full w-full object-contain"
            :src="`/imagines/ludici/${pila.imago}`"
            :alt="pila.nomen"
          />
          <span v-else class="text-5xl font-bold">{{ pila.nomen.charAt(0) }}</span>
        </div>
        <h2 class="font-semibold text-lg text-center mt-2">{{ pila.nomen }}</h2>
      </div>
    </div>

    <!-- Paginación -->
    <div class="flex items-center justify-center gap-2 mt-4">
      <button
        @click="ireAdPaginam(nuncPaginae - 1)"
        :disabled="nuncPaginae === 1"
        class="px-4 py-2 rounded-md font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed bg-black hover:bg-red-700"
      >Anterior</button>
      <button
        v-for="pagina in paginaNumeri"
        :key="pagina"
        @click="ireAdPaginam(pagina)"
        class="w-10 h-10 rounded-md font-medium transition-colors"
        :class="nuncPaginae === pagina ? 'bg-red-700 text-white' : 'bg-black hover:bg-red-700'"
      >{{ pagina }}</button>
      <button
        @click="ireAdPaginam(nuncPaginae + 1)"
        :disabled="nuncPaginae === totalPaginae"
        class="px-4 py-2 rounded-md font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed bg-black hover:bg-red-700"
      >Siguiente</button>
    </div>
  </div>
</template>


<style scoped>

</style>
