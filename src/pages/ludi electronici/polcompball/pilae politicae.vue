<script setup lang="ts">
import { useRouter } from 'vue-router';
import { pilae } from '@/lib/pilae';

const router = useRouter();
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
        v-for="pila in pilae"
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
  </div>
</template>


<style scoped>

</style>
