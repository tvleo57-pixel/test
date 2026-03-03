import { Link } from 'react-router-dom';
import { categories } from '../../utils/mockData';

export function CategoriesPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Categories</h1>
      <ul className="space-y-3">
        {categories.map((category) => (
          <li key={category.id}>
            <Link to={`/categories/${category.slug}`} className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
              <span className="font-medium">{category.icon} {category.title}</span>
              <span className="text-sm text-slate-400">Open</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
