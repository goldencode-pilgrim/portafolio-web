<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { pelliculae, idDeYouTube, disponibleEnYouTube, embedDeYouTube } from '@/lib/pelliculae';


const enYouTube = ref<Record<number, boolean>>({});

onMounted(async () => {
  for (const pellicula of pelliculae.filter(p => p.url)) {
    enYouTube.value[pellicula.id] = await disponibleEnYouTube(idDeYouTube(pellicula.url!));
  }
});
</script>


<template>
  <div class=" relative isolate bg-gray-900 min-h-full w-full font-sans text-center p-6 grid content-start grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
    <img class="absolute inset-0 -z-10 w-full h-full object-cover opacity-19 pointer-events-none" src="/imagines/pelicula/Bgpelicula.jpeg" alt=""/>

    <template v-for="pellicula in pelliculae" :key="pellicula.id">
      
      <div v-if="enYouTube[pellicula.id]" class="text-white">

        <iframe
          class="w-full aspect-video rounded-t-md border border-black"
          :src="embedDeYouTube(idDeYouTube(pellicula.url!))"
          :title="pellicula.titulo"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
          loading="lazy"
        ></iframe>
        <p class="text-sm italic mt-1">{{ pellicula.titulo }} </p>
      </div>

    
      <RouterLink
        v-else
        :to="{ name: 'pelicula', params: { id: pellicula.id } }"
        class="block text-white"
      >
        <div class="overflow-hidden rounded-t-md border border-black bg-black">
          <video
            v-if="pellicula.video"
            class="w-full aspect-video object-cover"
            :src="`/video/${pellicula.video}#t=0.1`"
            muted
            preload="metadata"
          ></video>
        </div>
        <p class="text-sm italic mt-1">{{ pellicula.titulo }} </p>
      </RouterLink>
    </template>
  </div>
</template>


<style scoped>

</style>
