import { useEffect } from "react";
import { useThemeStore, resolveTheme } from "@/store/themeStore";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme } = useThemeStore();

  useEffect(() => {
    const root = document.documentElement;
    const resolved = resolveTheme(theme);

    root.classList.remove("light", "dark");
    root.classList.add(resolved);

    if (theme === "system") {
      const media = window.matchMedia("(prefers-color-scheme: dark)");
      function handleChange() {
        root.classList.remove("light", "dark");
        root.classList.add(media.matches ? "dark" : "light");
      }
      media.addEventListener("change", handleChange);
      return () => media.removeEventListener("change", handleChange);
    }
  }, [theme]);

  return <>{children}</>;
}
