<script setup lang="ts">
import { photographiae } from '@/lib/photographiae';
</script>


<template>
  <div class=" relative isolate bg-gray-300 min-h-full w-full font-sans text-center p-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
    <img class="absolute inset-0 -z-10 w-full h-full object-cover opacity-19 pointer-events-none" src="/imagines/photo/Bgphoto.jpg" alt=""/>
    <RouterLink
      v-for="photographia in photographiae"
      :key="photographia.id"
      :to="{ name: 'photographia', params: { id: photographia.id } }"
      class="block"
    >
      <div class="overflow-hidden rounded-t-md border border-black">
        <img
          class="w-full h-auto transition-transform duration-200 hover:scale-105"
          :src="`/imagines/photo/${photographia.imago}`"
          :alt="photographia.titulo"
        />
      </div>
      <p class="text-black text-sm italic mt-1">{{ photographia.titulo }} </p>
    </RouterLink>
  </div>
</template>


<style scoped>

</style>
