<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { personae } from '@/lib/personae';

const router = useRouter();

// Sistema de paginación (como en la Colectione de Simpsons):
// 6 personajes por página, botones Anterior / numerados / Siguiente.
const inPagina = 6;
const nuncPaginae = ref(1);
const totalPaginae = Math.ceil(personae.length / inPagina);

const listaPersonae = computed(() => {
  const inicio = (nuncPaginae.value - 1) * inPagina;
  const fin = inicio + inPagina;
  return personae.slice(inicio, fin);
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
      <h1 class="font-bold text-xl lg:text-5xl mb-3">Personae</h1>
      <p class="mb-5 opacity-80">Elige un personaje para ver su ficha</p>
    </div>

    <!-- Rejilla 2×2: tarjetas con marco interior redondeado y retrato completo -->
    <div class="grid grid-cols-2 gap-8 mx-auto w-full">
      <div
        v-for="persona in listaPersonae"
        :key="persona.id"
        class="cursor-pointer rounded-lg border border-black bg-violet-950 p-4 hover:bg-violet-600 transition-colors"
        @click="router.push(`/ludielectronici/f&d-dana/personae${persona.id}`)"
      >
        <div class="h-[220px] rounded-lg border border-violet-400/50 bg-violet-900/60 overflow-hidden flex items-center justify-center">
          <img
            v-if="persona.imago"
            class="h-full w-full object-contain"
            :src="`/imagines/ludici/${persona.imago}`"
            :alt="persona.nomen"
          />
          <span v-else class="text-5xl font-bold">{{ persona.nomen.charAt(0) }}</span>
        </div>
        <h2 class="font-semibold text-lg text-center mt-2">{{ persona.nomen }}</h2>
      </div>
    </div>

    <!-- Paginación -->
    <div class="flex items-center justify-center gap-2 mt-4">
      <button
        @click="ireAdPaginam(nuncPaginae - 1)"
        :disabled="nuncPaginae === 1"
        class="px-4 py-2 rounded-md font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed bg-violet-900 hover:bg-violet-600"
      >Anterior</button>
      <button
        v-for="pagina in paginaNumeri"
        :key="pagina"
        @click="ireAdPaginam(pagina)"
        class="w-10 h-10 rounded-md font-medium transition-colors"
        :class="nuncPaginae === pagina ? 'bg-violet-600 text-white' : 'bg-violet-900 hover:bg-violet-600'"
      >{{ pagina }}</button>
      <button
        @click="ireAdPaginam(nuncPaginae + 1)"
        :disabled="nuncPaginae === totalPaginae"
        class="px-4 py-2 rounded-md font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed bg-violet-900 hover:bg-violet-600"
      >Siguiente</button>
    </div>
  </div>
</template>


<style scoped>

</style>
