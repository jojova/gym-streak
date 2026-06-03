import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  Dumbbell,
  LayoutDashboard,
  ListChecks,
  Flame,
  LogIn,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/authStore";
import { useThemeStore } from "@/store/themeStore";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";

const navItems = [
  { to: "/dashboard", label: "Home", icon: LayoutDashboard },
  { to: "/routines", label: "Routines", icon: ListChecks },
  { to: "/exercises", label: "Exercises", icon: Dumbbell },
];

function ThemeIcon({ theme }: { theme: "light" | "dark" | "system" }) {
  if (theme === "light") return <Sun size={16} />;
  if (theme === "dark") return <Moon size={16} />;
  return <Monitor size={16} />;
}

export default function AppLayout() {
  const { isLoading, isGuest } = useAuthStore();
  const { theme, setTheme } = useThemeStore();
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

  function cycleTheme() {
    if (theme === "system") setTheme("light");
    else if (theme === "light") setTheme("dark");
    else setTheme("system");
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
      <header className="sticky top-0 z-10 bg-background border-b px-4 py-3 flex items-center justify-between">
        <button onClick={handleLogoClick} className="flex items-center gap-2">
          <Flame className="text-orange-500" size={20} />
          <span className="font-semibold text-base tracking-tight">
            Gym Streak
          </span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={cycleTheme}
            className="text-muted-foreground hover:text-foreground transition-colors p-1"
            title={`Theme: ${theme}`}
          >
            <ThemeIcon theme={theme} />
          </button>

          {isGuest ? (
            <NavLink to="/login">
              <Button variant="outline" size="sm" className="gap-1.5">
                <LogIn size={14} />
                Sign in
              </Button>
            </NavLink>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => supabase.auth.signOut()}
            >
              Sign out
            </Button>
          )}
        </div>
      </header>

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
