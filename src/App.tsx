import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import AuthProvider from "@/components/AuthProvider";
import ThemeProvider from "@/components/ThemeProvider";
import AppLayout from "@/components/AppLayout";
import RootRedirect from "@/components/RootRedirect";
import Dashboard from "@/pages/Dashboard";
import Routines from "@/pages/Routines";
import Session from "@/pages/Session";
import Exercises from "@/pages/Exercises";
import Login from "@/pages/Login";
import NotFound from "@/pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Toaster position="top-center" richColors />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<RootRedirect />} />
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/routines" element={<Routines />} />
              <Route path="/session/:sessionId" element={<Session />} />
              <Route path="/exercises" element={<Exercises />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

