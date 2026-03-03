import { Link } from 'react-router-dom';
import { DuaCard } from '../../components/cards/DuaCard';
import { useRecentDua } from '../../hooks/useRecentDua';
import { useAppStore } from '../../store/useAppStore';
import { duas } from '../../utils/mockData';

export function HomePage() {
  useRecentDua();
  const lastRead = useAppStore((state) => state.lastRead);
  const recentlyViewed = duas.find((dua) => dua.id === lastRead);

  return (
    <section className="space-y-5">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Mburoja</h1>
        <p className="text-sm text-slate-500">Highlighted Duas, Morning & Evening, Recently Viewed</p>
      </header>

      <div className="space-y-3">
        <h2 className="text-base font-semibold">Highlighted Duas</h2>
        <DuaCard dua={duas[0]} />
      </div>

      <div className="space-y-3">
        <h2 className="text-base font-semibold">Morning & Evening</h2>
        <DuaCard dua={duas[0]} />
      </div>

      <div className="space-y-3">
        <h2 className="text-base font-semibold">Recently Viewed</h2>
        {recentlyViewed ? <DuaCard dua={recentlyViewed} /> : <p className="text-sm text-slate-500">No recent dua yet.</p>}
      </div>

      <Link to="/categories" className="inline-flex rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
        Browse Categories
      </Link>
    </section>
  );
}
