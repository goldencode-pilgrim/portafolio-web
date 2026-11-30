<script setup lang="ts">

</script>


<template>
  <!-- Título centrado arriba, textos centrados y captura centrada con borde negro
       (maquetación de la referencia), con separación proporcional entre elementos -->
  <div class="flex flex-col items-center w-full max-w-5xl md:mx-auto my-8 gap-6 px-5 text-white">
    <h1 class="font-bold text-3xl lg:text-5xl text-center">
      De consilio — Polcompball
    </h1>

    <p class="text-base lg:text-lg">
      Aquí irá la presentación del proyecto: de qué trata, cómo se juega y
      qué lo hace especial. Sustituye este texto por la información real
      cuando la tengas.
    </p>

    <p class="text-base lg:text-lg">
      También puedes añadir los créditos del equipo, las herramientas
      utilizadas y enlaces relevantes (descarga, vídeo, etc.).
    </p>

    <iframe
      class="w-full max-w-2xl aspect-video border-4 border-black"
      src="https://youtu.be/So9BLjadqqc?si=6KvMxcTlK25uxInQ"
      title="Polcompball"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen
      loading="lazy"
    ></iframe>
  </div>
</template>


<style scoped>

</style>
