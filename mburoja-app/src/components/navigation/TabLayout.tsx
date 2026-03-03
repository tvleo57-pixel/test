import { NavLink, Outlet } from 'react-router-dom';

const tabs = [
  { to: '/home', label: 'Home' },
  { to: '/categories', label: 'Categories' },
  { to: '/favorites', label: 'Favorites' },
  { to: '/settings', label: 'Settings' },
];

export function TabLayout() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[390px] flex-col bg-slate-50">
      <main className="flex-1 px-4 pb-24 pt-6">
        <Outlet />
      </main>
      <nav className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2 border-t border-slate-200 bg-white px-2 py-3">
        <ul className="grid grid-cols-4 gap-2 text-sm">
          {tabs.map((tab) => (
            <li key={tab.to}>
              <NavLink
                to={tab.to}
                className={({ isActive }) =>
                  `block rounded-lg px-2 py-2 text-center ${isActive ? 'bg-emerald-100 font-semibold text-emerald-700' : 'text-slate-500'}`
                }
              >
                {tab.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
