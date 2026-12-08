import { useEffect, useState } from "react";
import Icon from "./Icon";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("griko-theme", next);
    } catch (e) {}
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      onClick={toggleTheme}
      aria-label={isDark ? "Attiva il tema chiaro" : "Attiva il tema scuro"}
      title={isDark ? "Tema chiaro" : "Tema scuro"}
    >
      <Icon name={isDark ? "sun" : "moon"} size={17} />
    </button>
  );
}
