export function cacheRecentDua(duaId: string) {
  localStorage.setItem('lastReadDua', duaId);
}

export function getCachedRecentDua() {
  return localStorage.getItem('lastReadDua');
}
