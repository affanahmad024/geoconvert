import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/lib/auth-context";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Landing from "@/pages/Landing";
import Pricing from "@/pages/Pricing";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import ForgotPassword from "@/pages/ForgotPassword";
import VerifyEmail from "@/pages/VerifyEmail";
import AuthCallback from "@/pages/AuthCallback";
import Convert from "@/pages/Convert";
import Dashboard from "@/pages/Dashboard";
import Settings from "@/pages/Settings";
import Docs from "@/pages/Docs";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function AppLayout() {
  const { pathname } = useLocation();
  const hideFooter = [
    "/login",
    "/register",
    "/forgot-password",
    "/verify-email",
    "/auth/callback",
  ].includes(pathname);

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/auth/callback" element={<AuthCallback />} />
        <Route path="/convert" element={<Convert />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/history" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/docs" element={<Docs />} />
        <Route
          path="/blog"
          element={
            <PlaceholderPage
              title="Blog"
              desc="Latest news, tutorials, and industry insights."
            />
          }
        />
        <Route
          path="/about"
          element={
            <PlaceholderPage
              title="About"
              desc="Learn more about GeoConvert and our mission."
            />
          }
        />
        <Route
          path="/contact"
          element={
            <PlaceholderPage
              title="Contact Us"
              desc="Get in touch with our team."
            />
          }
        />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route
          path="/cookies"
          element={<Navigate to="/privacy#cookies" replace />}
        />
        <Route path="/gdpr" element={<Navigate to="/docs#gdpr" replace />} />
        <Route
          path="/status"
          element={
            <PlaceholderPage
              title="System Status"
              desc="Real-time platform status and uptime."
            />
          }
        />
        <Route
          path="/careers"
          element={
            <PlaceholderPage title="Careers" desc="Join the GeoConvert team." />
          }
        />
        <Route
          path="*"
          element={
            <PlaceholderPage
              title="404 — Page Not Found"
              desc="The page you're looking for doesn't exist."
            />
          }
        />
      </Routes>
      {!hideFooter && <Footer />}
    </>
  );
}

function PlaceholderPage({ title, desc }: { title: string; desc: string }) {
  return (
    <main className="pt-24 pb-12 min-h-screen">
      <div className="container-max px-6 text-center py-24">
        <h1 className="text-3xl font-bold text-white mb-4">{title}</h1>
        <p className="text-surface-400 max-w-lg mx-auto mb-8">{desc}</p>
        <p className="text-surface-600 text-sm">This page is coming soon.</p>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppLayout />
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#1e293b",
              color: "#f1f5f9",
              border: "1px solid #334155",
            },
          }}
        />
      </BrowserRouter>
    </AuthProvider>
  );
}
