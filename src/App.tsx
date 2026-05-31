import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Dashboard from "@/pages/Dashboard";
import Routines from "@/pages/Routines";
import Session from "@/pages/Session";
import Exercises from "@/pages/Exercises";
import Login from "@/pages/Login";
import NotFound from "@/pages/NotFound";

// Layout
import AppLayout from "@/components/AppLayout";
import AuthProvider from "@/components/AuthProvider";
import ThemeProvider from "@/components/ThemeProvider";

import { Toaster } from "sonner";

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Toaster position="top-center" richColors />
          <Routes>
            {/* Public */}
            <Route path="/login" element={<Login />} />

            {/* App */}
            <Route element={<AppLayout />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/routines" element={<Routines />} />
              <Route path="/session/:sessionId" element={<Session />} />
              <Route path="/exercises" element={<Exercises />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

