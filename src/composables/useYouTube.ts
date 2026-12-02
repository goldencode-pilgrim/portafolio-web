import { computed, ref, watchEffect } from 'vue';
import { disponibleEnYouTube, embedDeYouTube, idDeYouTube } from '@/lib/pelliculae';


export function useYouTube(url: () => string | undefined) {
  const disponible = ref(false);

  /** URL del reproductor embebido ('' si no hay enlace) */
  const embed = computed(() => {
    const u = url();
    return u ? embedDeYouTube(idDeYouTube(u)) : '';
  });

  watchEffect(async () => {
    disponible.value = false;
    const u = url();
    if (u) disponible.value = await disponibleEnYouTube(idDeYouTube(u));
  });

  return { disponible, embed };
}
