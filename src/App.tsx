import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { GuzoProvider } from './hooks/useGuzoStore';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { DestinationsPage } from './pages/DestinationsPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { TripPlannerPage } from './pages/TripPlannerPage';
import { SavedPlacesPage } from './pages/SavedPlacesPage';
import { DeveloperPage } from './pages/DeveloperPage';

export default function App() {
  return (
    <GuzoProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/destinations" element={<DestinationsPage />} />
            <Route path="/destinations/:slug" element={<DestinationDetailPage />} />
            <Route path="/experiences" element={<ExperiencesPage />} />
            <Route path="/planner" element={<TripPlannerPage />} />
            <Route path="/saved" element={<SavedPlacesPage />} />
            <Route path="/developer" element={<DeveloperPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </GuzoProvider>
  );
}
