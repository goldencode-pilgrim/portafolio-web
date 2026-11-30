<script setup lang="ts">
import Carrousel from '@/components/ui/carrousel/Carrousel.vue';
import { ludi } from '@/lib/dataludi';

const imaginum = ludi.map(l => l.imago);

const enlaces = Object.fromEntries(
  ludi.map(l => [l.imago, l.ruta ?? '/']),
);
</script>


<template>

  <div class=" relative isolate h-full w-full overflow-hidden bg-violet-950 text-white font-sans flex flex-col items-center justify-center gap-6 p-6 text-center">
   <img class="absolute inset-0 -z-10 w-full h-full object-cover opacity-19 pointer-events-none" src="/imagines/videojuegos/Bgludielectronici.jpeg" alt=""/>

    <h1 class="text-3xl font-bold">Ludi Electronici</h1>

  
    <Carrousel
      basePath="/imagines/videojuegos"
      :photos="imaginum"
      :enlaces="enlaces"
      :columnas="1"
      :autoplay-delay="3000"
    />
  </div>
</template>


<style scoped>

</style>
