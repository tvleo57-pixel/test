import { useEffect } from 'react';
import { getCachedRecentDua } from '../services/cache/offlineCache';
import { useAppStore } from '../store/useAppStore';

export function useRecentDua() {
  const setLastRead = useAppStore((state) => state.setLastRead);

  useEffect(() => {
    const cached = getCachedRecentDua();
    if (cached) {
      setLastRead(cached);
    }
  }, [setLastRead]);
}
