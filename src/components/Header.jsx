import React, { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Анх ачаалахад Dark mode асаалттай эсэхийг шалгах
  useEffect(() => {
    if (document.documentElement.classList.contains("dark")) {
      setIsDark(true);
    }
  }, []);

  // Dark болон Light горимыг солих үйлдэл
  const toggleDarkMode = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  };

  const menuItems = [
    { name: "About", href: "#about" },
    { name: "Work", href: "#work" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-900 transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Лого хэсэг */}
        <div className="text-3xl font-bold tracking-tighter text-gray-900 dark:text-white">
          munguu
        </div>

        {/* Том дэлгэцийн цэс (Desktop) */}
        <div className="hidden md:flex items-center gap-6">
          <nav className="flex items-center gap-6">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="h-6 w-[1px] bg-gray-200 dark:bg-gray-800 mx-2"></div>

          {/* Dark Mode товч болон CV татах */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all"
            >
              {isDark ? <Sun size={24} /> : <Moon size={24} />}
            </button>
            <button className="bg-gray-900 dark:bg-white text-white dark:text-gray-950 px-4 py-1.5 rounded-xl font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-all">
              Download CV
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            className="p-2 text-gray-600 dark:text-gray-400"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-900 p-6 shadow-xl animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col gap-4">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-lg text-gray-600 dark:text-gray-400 font-medium p-2 border-b border-gray-50 dark:border-gray-900"
              >
                {item.name}
              </a>
            ))}

            <div className="flex items-center justify-between p-2 mt-2">
              <span className="text-gray-600 dark:text-gray-400 font-medium">
                Switch Theme
              </span>
              <button
                onClick={toggleDarkMode}
                className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-lg"
              >
                {isDark ? <Sun size={24} /> : <Moon size={24} />}
              </button>
            </div>

            <button className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-950 py-3 rounded-xl font-medium mt-4">
              Download CV
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
