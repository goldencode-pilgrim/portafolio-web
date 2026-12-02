<script setup lang="ts">
import { nexus, profilum,fundus } from '@/lib/rrss';
import { Icon } from '@iconify/vue';
</script>


<template>
 
  <div class="relative isolate bg-linear-to-b from-amber-500 via-amber-800 to-violet-900 min-h-full text-white">
    <img class="absolute inset-0 -z-10 w-full h-full object-cover opacity-45 pointer-events-none" :src="fundus.imago" :alt="fundus.alt"/>
    <div class="max-w-md mx-auto px-4 py-10 flex flex-col items-center gap-3 text-center">
      <div class="w-24 h-24 rounded-full bg-black text-white flex items-center justify-center text-4xl font-bold border-4 border-white shadow-md">
        <img :src="profilum.imago" :alt="profilum.nomen" class="w-full h-full object-cover rounded-full">
      </div>
      <h2 class="text-xl font-bold mt-2 text-white">{{ profilum.nomen }}</h2>
      <h1 class="text-xl font-bold mt-2 text-white">"Aunando tradición y vanguardia"</h1>
      <p class="text-sm text-white">{{ profilum.titulus }}</p>
      <p class="text-sm whitespace-pre-line text-white">{{ profilum.bio }}</p>
      <p class="text-sm italic text-white font-semibold">{{ profilum.citatio }}</p>

      <!-- Enlaces (mismo orden que en el linktree original) -->
      <div class="w-full flex flex-col gap-3 mt-6">
        <template v-for="nexusItem in nexus" :key="nexusItem.id">
          <h3 v-if="nexusItem.caput" class="text-center font-bold mt-3">{{ nexusItem.caput }}</h3>
          <a
            :href="nexusItem.url"
            target="_blank"
            rel="noopener noreferrer"
            :class="`relative block w-full ${nexusItem.color || 'bg-gray-200'} border border-gray-300 rounded-lg px-4 py-3 shadow-sm hover:bg-gray-50 hover:scale-[1.02] transition text-center`"
          >
            <!-- Icono de la plataforma en la esquina izquierda -->
            <img
              v-if="nexusItem.iconoImagen"
              :src="nexusItem.iconoImagen"
              class="absolute left-3 top-1/2 -translate-y-1/2 size-6 rounded-md"
              alt=""
              aria-hidden="true"
            />
            <Icon
              v-else-if="nexusItem.icono"
              :icon="nexusItem.icono"
              class="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-white"
              aria-hidden="true"
            />
            <span class="font-medium">{{ nexusItem.nomen }}</span>
            <span
              v-if="nexusItem.descriptio"
              class="block text-xs text-gray-600 mt-1 whitespace-pre-line"
            >{{ nexusItem.descriptio }}</span>
          </a>
        </template>
      </div>
    </div>
  </div>
</template>


<style scoped>

</style>
