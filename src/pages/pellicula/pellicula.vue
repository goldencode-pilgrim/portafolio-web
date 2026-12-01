<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import { pelliculae, idDeYouTube, disponibleEnYouTube, embedDeYouTube } from '@/lib/pelliculae';

const route = useRoute();
const zoom = ref(false);

const pellicula = computed(() =>
  pelliculae.find((p) => p.id === Number(route.params.id)),
);

// ¿La obra de esta ficha está disponible en YouTube?
// Si está caída (o mientras se comprueba) se usa el vídeo local.
const enYouTube = ref(false);

watchEffect(async () => {
  enYouTube.value = false;
  const url = pellicula.value?.url;
  if (url) enYouTube.value = await disponibleEnYouTube(idDeYouTube(url));
});
</script>


<template>
  <div class="bg-gray-900 min-h-full w-full text-white font-sans text-center flex flex-col items-center gap-4 p-6">
    <template v-if="pellicula">
      <!-- Obra enlazada a YouTube: reproductor embebido -->
      <iframe 
        v-if="pellicula.url" 
        class="w-full max-w-xl aspect-video rounded-md border border-black"
        :src="embedDeYouTube(idDeYouTube(pellicula.url))"
        :title="pellicula.titulo"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
        loading="lazy"
      ></iframe>

      <!-- Obra local: vídeo con controles -->
      <video
        v-else-if="pellicula.video"
        controls
        autoplay
        class="w-full max-w-xl h-auto rounded-md border border-black"
        :src="`/video/${pellicula.video}`"
      ></video>
      <h1 class="text-2xl font-bold italic">{{ pellicula.titulo }}</h1>
      <p v-if="pellicula.dies" class="text-sm opacity-75">Dies: {{ pellicula.dies }}</p>
      <p v-if="pellicula.categoria" class="text-sm opacity-75">Categoria: {{ pellicula.categoria }}</p>
      <p v-if="pellicula.technica" class="text-sm opacity-75">Technica: {{ pellicula.technica }}</p>
    </template>

    <template v-else>
      <h1 class="text-2xl font-bold">Película no encontrada</h1>
      <p>No existe ninguna película con id: {{ route.params.id }}</p>
    </template>

    <RouterLink :to="{ name: 'pinacotheca-pelicula' }" class="underline">← Volver a las películas</RouterLink>
  </div>
</template>


<style scoped>

</style>
