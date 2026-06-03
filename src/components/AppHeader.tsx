import { Flame, LogIn, Sun, Moon, Monitor } from "lucide-react";
import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useThemeStore } from "@/store/themeStore";

interface Props {
  onLogoClick?: () => void;
  isGuest?: boolean;
  onSignOut?: () => void;
  hideLogo?: boolean;
}

function ThemeIcon({ theme }: { theme: "light" | "dark" | "system" }) {
  if (theme === "light") return <Sun size={16} />;
  if (theme === "dark") return <Moon size={16} />;
  return <Monitor size={16} />;
}

export default function AppHeader({
  onLogoClick,
  isGuest,
  onSignOut,
  hideLogo = false,
}: Props) {
  const { theme, setTheme } = useThemeStore();

  function cycleTheme() {
    if (theme === "system") setTheme("light");
    else if (theme === "light") setTheme("dark");
    else setTheme("system");
  }

  return (
    <header className="sticky top-0 z-10 bg-background border-b px-4 py-3 flex items-center justify-between">
      {!hideLogo ? (
        <button onClick={onLogoClick} className="flex items-center gap-2">
          <Flame size={20} className="text-orange-500" />
          <span className="font-semibold text-base tracking-tight">
            GymStreak
          </span>
        </button>
      ) : (
        <div />
      )}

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
          <Button variant="ghost" size="sm" onClick={onSignOut}>
            Sign out
          </Button>
        )}
      </div>
    </header>
  );
}
