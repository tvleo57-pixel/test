import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { DuaCard } from '../../components/cards/DuaCard';
import { categories, duas } from '../../utils/mockData';

export function DuaListPage() {
  const { slug } = useParams();
  const category = useMemo(() => categories.find((entry) => entry.slug === slug), [slug]);
  const categoryDuas = useMemo(() => duas.filter((dua) => dua.category_id === category?.id), [category]);

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">{category?.title ?? 'Dua List'}</h1>
      <div className="space-y-3">
        {categoryDuas.map((dua) => (
          <DuaCard key={dua.id} dua={dua} />
        ))}
      </div>
    </section>
  );
}
