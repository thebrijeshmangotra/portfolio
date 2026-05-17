"use client";

import React, { useEffect } from "react";
import { useTheme } from "next-themes";
import { Toggle } from "@/components/ui/toggle";
import { Moon, Sun } from "lucide-react";

const ThemeToggler = () => {
  const { resolvedTheme, systemTheme, setTheme } = useTheme();

  const handleTheme = () => {
    if (resolvedTheme === "light") setTheme("dark");
    else setTheme("light");
  };

  useEffect(() => {
    if (systemTheme === "dark") setTheme("dark");
  }, [setTheme, systemTheme]);

  return (
    <Toggle variant="outline" onClick={handleTheme}>
      {resolvedTheme === "light" ? (
        <Sun className="h-[1.2rem] w-[1.2rem] text-primary transition-all" />
      ) : (
        <Moon className="h-[1.2rem] w-[1.2rem] text-primary transition-all" />
      )}
    </Toggle>
  );
};

export default ThemeToggler;
