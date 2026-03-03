import { Link } from 'react-router-dom';

export function OnboardingPage() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[390px] flex-col justify-center gap-6 p-6">
      <h1 className="text-3xl font-bold text-slate-900">Welcome to Mburoja</h1>
      <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
        <li>Browse duas by category.</li>
        <li>Read Arabic with transliteration and translation.</li>
        <li>Save favorites and continue where you left off.</li>
      </ul>
      <Link to="/home" className="inline-flex w-full justify-center rounded-lg bg-emerald-600 px-4 py-3 font-semibold text-white">
        Continue to Home
      </Link>
    </div>
  );
}
