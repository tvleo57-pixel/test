import { DuaCard } from '../../components/cards/DuaCard';
import { useAppStore } from '../../store/useAppStore';
import { duas } from '../../utils/mockData';

export function FavoritesPage() {
  const favorites = useAppStore((state) => state.favorites);
  const favoriteDuas = duas.filter((dua) => favorites.includes(dua.id));

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Favorites</h1>
      {favoriteDuas.length === 0 ? (
        <p className="text-sm text-slate-500">No favorites yet.</p>
      ) : (
        <div className="space-y-3">
          {favoriteDuas.map((dua) => (
            <DuaCard key={dua.id} dua={dua} />
          ))}
        </div>
      )}
    </section>
  );
}
