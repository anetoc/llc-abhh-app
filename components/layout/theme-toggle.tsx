"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const options = [
    { value: "light", label: "☀️" },
    { value: "dark", label: "🌙" },
    { value: "system", label: "⚙️" },
  ] as const;

  return (
    <div className="flex bg-gray-200 dark:bg-gray-800 rounded-lg p-0.5">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => setTheme(opt.value)}
          className={`px-2 py-1 rounded-md text-xs transition-colors ${
            theme === opt.value
              ? "bg-white dark:bg-gray-700 shadow-sm"
              : "text-gray-500"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
