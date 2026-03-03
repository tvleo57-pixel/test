import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { AudioPlayer } from '../../components/player/AudioPlayer';
import { cacheRecentDua } from '../../services/cache/offlineCache';
import { useAppStore } from '../../store/useAppStore';
import { duas } from '../../utils/mockData';

export function DuaDetailPage() {
  const { duaId } = useParams();
  const dua = useMemo(() => duas.find((item) => item.id === duaId), [duaId]);
  const favorites = useAppStore((state) => state.favorites);
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);

  if (!dua) {
    return <p className="text-sm text-slate-500">Dua not found.</p>;
  }

  cacheRecentDua(dua.id);

  const isFavorite = favorites.includes(dua.id);

  return (
    <article className="space-y-4">
      <h1 className="text-2xl font-bold">{dua.title}</h1>
      <section className="rounded-xl bg-white p-4 shadow-sm" dir="rtl">
        <p className="font-arabic text-3xl leading-loose text-slate-900">{dua.arabic_text}</p>
      </section>
      <section className="rounded-xl bg-white p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-600">Transliteration</h2>
        <p>{dua.transliteration}</p>
      </section>
      <section className="rounded-xl bg-white p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-600">Translation</h2>
        <p>{dua.translation}</p>
      </section>
      <AudioPlayer audioUrl={dua.audio_url} />
      <button
        type="button"
        onClick={() => toggleFavorite(dua.id)}
        className="w-full rounded-lg bg-emerald-600 px-4 py-3 font-semibold text-white"
      >
        {isFavorite ? 'Remove from Favorites' : 'Save to Favorites'}
      </button>
    </article>
  );
}
