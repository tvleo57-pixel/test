import { useAppStore } from '../../store/useAppStore';

export function SettingsPage() {
  const theme = useAppStore((state) => state.settings.theme);
  const updateTheme = useAppStore((state) => state.updateTheme);

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Settings</h1>
      <div className="rounded-xl bg-white p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-600">Theme</h2>
        <div className="mt-3 flex gap-2">
          {(['light', 'dark', 'system'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => updateTheme(mode)}
              className={`rounded-lg px-3 py-2 text-sm ${theme === mode ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'}`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
