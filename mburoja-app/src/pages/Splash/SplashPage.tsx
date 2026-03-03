import { Link } from 'react-router-dom';

export function SplashPage() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[390px] flex-col items-center justify-center bg-emerald-600 p-6 text-center text-white">
      <h1 className="text-3xl font-bold">Mburoja</h1>
      <p className="mt-2 text-sm text-emerald-100">Daily duas for every moment.</p>
      <Link to="/onboarding" className="mt-8 rounded-lg bg-white px-4 py-2 font-semibold text-emerald-700">
        Start
      </Link>
    </div>
  );
}
