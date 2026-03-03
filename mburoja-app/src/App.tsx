import { Navigate, Route, Routes } from 'react-router-dom';
import { TabLayout } from './components/navigation/TabLayout';
import { HomePage } from './pages/Home/HomePage';
import { CategoriesPage } from './pages/Categories/CategoriesPage';
import { DuaListPage } from './pages/DuaList/DuaListPage';
import { DuaDetailPage } from './pages/DuaDetail/DuaDetailPage';
import { FavoritesPage } from './pages/Favorites/FavoritesPage';
import { SettingsPage } from './pages/Settings/SettingsPage';
import { SplashPage } from './pages/Splash/SplashPage';
import { OnboardingPage } from './pages/Onboarding/OnboardingPage';

export default function App() {
  return (
    <Routes>
      <Route path="/splash" element={<SplashPage />} />
      <Route path="/onboarding" element={<OnboardingPage />} />
      <Route element={<TabLayout />}>
        <Route path="/home" element={<HomePage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/categories/:slug" element={<DuaListPage />} />
        <Route path="/duas/:duaId" element={<DuaDetailPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}
