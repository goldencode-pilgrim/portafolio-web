export interface Pellicula {
  id: number;
  titulo: string;
  url?: string;
  video?:string;
  categoria: string;
  dies: string;
  technica: string;
}

export const pelliculae: Pellicula[] = [
  { id: 0, titulo: '¿Quién soy? Misión', video: 'video1.mp4', url:'https://youtu.be/1rc7-s1-4JY?si=L3BFgFpyPZoql92S', categoria: 'cortometraje', dies: '2024', technica: 'edición de video' },
  { id: 1, titulo: 'El honor ante todo', video: 'video2.mp4', url: 'https://youtu.be/7C9HYlHlCHc?si=wdn0h7usbqALXfph', categoria: 'video monataje de fotografías', dies: '2025', technica: 'fotomontaje' },
  { id: 2, titulo: 'Desnudo vers.cut', video: 'video3.mp4', url: 'https://youtu.be/9QGGHBYZwUo', categoria: 'cortometraje', dies: '2024', technica: 'edición de video' },
];

export function idDeYouTube(url: string): string {
  const m = url.match(/(?:youtu\.be\/|v=)([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : '';
}

export function embedDeYouTube(id: string): string {
  return `https://www.youtube.com/embed/${id}`;
}


export function disponibleEnYouTube(id: string): Promise<boolean> {
  if (!id) return Promise.resolve(false);
  return new Promise((res) => {
    const i = new Image();
    i.onload = () => res(i.naturalWidth > 120);
    i.onerror = () => res(false);
    i.src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  });
}


