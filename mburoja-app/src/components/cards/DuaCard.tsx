import { Link } from 'react-router-dom';
import type { Dua } from '../../utils/mockData';

export function DuaCard({ dua }: { dua: Dua }) {
  return (
    <Link to={`/duas/${dua.id}`} className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">{dua.title}</p>
      <p className="mt-1 line-clamp-2 text-sm text-slate-500">{dua.translation}</p>
    </Link>
  );
}
