export function SettingsPanel({ theme, onToggleTheme }) {
  const isDark = theme === "dark";

  return (
    <div className="settings-card">
      <h2>Appearance Settings</h2>
      <p className="description">
        Customize how the application looks. Your choice is saved automatically.
      </p>

      <div className="setting-row">
        <div>
          <strong>Dark Mode</strong>
          <p className="status-text">
            Current theme: {isDark ? "Dark" : "Light"}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className={`toggle-btn ${isDark ? "active" : ""}`}
          aria-pressed={isDark}
        >
          {isDark ? "Switch to Light" : "Switch to Dark"}
        </button>
      </div>
    </div>
  );
}