import { useEffect } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { SettingsPanel } from "./components/SettingsPanel";
import "./App.css";

export default function App() {
  const [theme, setTheme] = useLocalStorage("app-theme", "light");

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  function handleToggleTheme() {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }

  return (
    <main className="app-container">
      <h1>Theme Switcher</h1>
      <SettingsPanel theme={theme} onToggleTheme={handleToggleTheme} />
    </main>
  );
}