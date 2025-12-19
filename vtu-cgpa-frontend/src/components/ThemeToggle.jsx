export default function ThemeToggle() {
  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <button
      onClick={toggleTheme}
      className="glass rounded-full px-4 py-2 text-sm
                 hover:scale-105 transition"
    >
      🌗
    </button>
  );
}
