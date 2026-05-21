import { Route, Routes } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import CaseStudiesPage from "./pages/CaseStudiesPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ContactSuccessPage from "./pages/ContactSuccessPage";
import LoginPage from "./pages/LoginPage";
import DashboardHomePage from "./pages/dashboard/DashboardHomePage";
import DashboardProjectsPage from "./pages/dashboard/DashboardProjectsPage";
import DashboardReportsPage from "./pages/dashboard/DashboardReportsPage";
import DashboardSettingsPage from "./pages/dashboard/DashboardSettingsPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/:serviceSlug" element={<ServiceDetailPage />} />
        <Route path="case-studies" element={<CaseStudiesPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="contact/success" element={<ContactSuccessPage />} />
        <Route path="login" element={<LoginPage />} />
      </Route>

      <Route path="dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardHomePage />} />
        <Route path="projects" element={<DashboardProjectsPage />} />
        <Route path="reports" element={<DashboardReportsPage />} />
        <Route path="settings" element={<DashboardSettingsPage />} />
      </Route>

      {/* ROUTING QUESTION: VERIFY WHETHER UNKNOWN LEGACY EXPORT SCREENS NEED DEDICATED URLS BEYOND THE ROUTES ABOVE. */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
