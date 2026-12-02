<script setup lang="ts">

</script>

<template>
   <div class="relative isolate overflow-hidden min-h-screen w-full bg-linear-to-b from-amber-300 via-amber-800 to-violet-900 text-white font-sans text-center flex flex-col gap-16">

    <img class="absolute inset-0 -z-10 w-full h-full object-cover opacity-17 pointer-events-none" src="/imagines/domus/fondodomus.jpg"/>

    
    <img
      class="mx-auto mt-9 w-11/12 max-w-6xl"
      src="/imagines/domus/títulodomusvue.png"
      alt="Gnoseología con Golden"
    />

    <!-- Banda central: cada tesela es un RouterLink a su sección;
         el icono de la sección cabalga entre la imagen y el borde negro,
         con un contorno blanco que sigue la silueta de la imagen -->
    <div class="w-full bg-black grid grid-cols-7 gap-1 py-[2.4vw] aspect-[1672/445]">
      <RouterLink to="/pingo/imagines" class="relative block group">
        <div class="overflow-hidden rounded-t-md border border-black h-full">
          <img class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" src="/imagines/domus/pingodomus.jpg" alt="Pingo" />
        </div>
        <img class="icono-borde absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 w-2/5 z-10 transition-transform duration-300 group-hover:scale-110" src="/imagines/domus/icons/pingoicon.png" alt="" />
      </RouterLink>
      <RouterLink to="/pictura/pinacotheca" class="relative block group">
        <div class="overflow-hidden rounded-t-md border border-black h-full">
          <img class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" src="/imagines/domus/pinturadomus.jpg" alt="Pintura" />
        </div>
        <img class="icono-borde absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 w-2/5 z-10 transition-transform duration-300 group-hover:scale-110" src="/imagines/domus/icons/picturaicon.png" alt="" />
      </RouterLink>
      <RouterLink to="/photographia/pinacotheca" class="relative block group">
        <div class="overflow-hidden rounded-t-md border border-black h-full">
          <img class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" src="/imagines/domus/photodomus.jpg" alt="Photographia" />
        </div>
        <img class="icono-borde absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 w-2/5 z-10 transition-transform duration-300 group-hover:scale-110" src="/imagines/domus/icons/photoicon.png" alt="" />
      </RouterLink>
      <RouterLink to="/maici" class="relative block group">
        <div class="overflow-hidden rounded-t-md border border-black h-full">
          <img class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" src="/imagines/domus/maicidomus.png" alt="Maici" />
        </div>
        <img class="icono-borde absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 w-2/5 z-10 transition-transform duration-300 group-hover:scale-110" src="/imagines/domus/icons/maiciicon.png" alt="" />
      </RouterLink>
      <RouterLink to="/pelicula/pinacotheca" class="relative block group">
        <div class="overflow-hidden rounded-t-md border border-black h-full">
          <img class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" src="/imagines/domus/peliculadomus.jpg" alt="Pellicula" />
        </div>
        <img class="icono-borde absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 w-2/5 z-10 transition-transform duration-300 group-hover:scale-110" src="/imagines/domus/icons/peliculaicon.png" alt="" />
      </RouterLink>
      <RouterLink to="/ludielectronici/collectione" class="relative block group">
        <div class="overflow-hidden rounded-t-md border border-black h-full">
          <img class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" src="/imagines/domus/videojuegosdomus.jpg" alt="Ludi electronici" />
        </div>
        <img class="icono-borde absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 w-2/5 z-10 transition-transform duration-300 group-hover:scale-110" src="/imagines/domus/icons/ludieicon.png" alt="" />
      </RouterLink>
      <RouterLink to="/rrss" class="relative block group">
        <div class="overflow-hidden rounded-t-md border border-black h-full">
          <img class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" src="/imagines/domus/rrssdomus.jpg" alt="RRSS" />
        </div>
        <img class="icono-borde absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 w-2/5 z-10 transition-transform duration-300 group-hover:scale-110" src="/imagines/domus/icons/rrssicon.png" alt="" />
      </RouterLink>
    </div>

    <!-- Banda inferior: ocupa TODO el resto de la pantalla, a sangre, sin deformar -->
    <img
      class="w-full flex-1 min-h-0 object-cover object-bottom"
      src="/imagines/domus/footerimagedomus.png"
      alt="Ilustración de personajes"
    />
   </div>
</template>


<style scoped>
/* Contorno blanco que sigue la silueta de cada icono
   (drop-shadows apilados de 1 px forman un borde sólido) */
.icono-borde {
  filter: drop-shadow(0 0 1px #fff) drop-shadow(0 0 1px #fff) drop-shadow(0 0 1px #fff);
}
</style>
