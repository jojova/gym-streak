import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import { Dumbbell, LayoutDashboard, ListChecks } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/authStore";
import { supabase } from "@/lib/supabase";
import AppHeader from "@/components/AppHeader";

const navItems = [
  { to: "/dashboard", label: "Home", icon: LayoutDashboard },
  { to: "/routines", label: "Routines", icon: ListChecks },
  { to: "/exercises", label: "Exercises", icon: Dumbbell },
];

export default function AppLayout() {
  const { isLoading, isGuest } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  function handleLogoClick() {
    if (isGuest) {
      navigate("/");
      return;
    }
    if (location.pathname === "/dashboard") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/dashboard");
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="text-muted-foreground text-sm">Loading...</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto relative">
      <AppHeader
        onLogoClick={handleLogoClick}
        isGuest={isGuest}
        onSignOut={() => supabase.auth.signOut()}
      />
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-background border-t flex items-center justify-around px-2 py-2 z-10">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-lg text-xs transition-colors",
                isActive
                  ? "text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground",
              )
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
