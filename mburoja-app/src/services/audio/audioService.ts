export function preloadAudio(url: string) {
  const audio = new Audio(url);
  audio.preload = 'metadata';
  return audio;
}
