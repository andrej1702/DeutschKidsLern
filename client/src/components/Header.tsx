import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

interface HeaderProps {
  showTranslationWidget?: boolean;
}

export default function Header({ showTranslationWidget = true }: HeaderProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark");
    setIsDark(isDarkMode);
  }, []);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between gap-4 px-4 mx-auto max-w-6xl">
        <a href="/" className="flex items-center gap-2" data-testid="link-home">
          <div className="flex items-center gap-0.5">
            <span className="text-xl font-bold text-red-500">K</span>
            <span className="text-xl font-bold text-orange-500">i</span>
            <span className="text-xl font-bold text-yellow-500">d</span>
            <span className="text-xl font-bold text-yellow-300">s</span>
            <span className="text-xl font-bold text-blue-500">G</span>
            <span className="text-xl font-bold text-indigo-500">o</span>
            <span className="text-xl font-bold text-foreground">German</span>
          </div>
        </a>
        
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </div>
    </header>
  );
}
