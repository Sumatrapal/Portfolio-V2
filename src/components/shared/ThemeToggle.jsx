import { Moon, Sun } from "lucide-react";

function ThemeToggle({ dark, onToggle }) {
  return (
    <button
      className="icon-button"
      type="button"
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={onToggle}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

export default ThemeToggle;
