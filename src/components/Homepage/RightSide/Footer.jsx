"use client";
import React from "react";
import { useTheme } from "next-themes";

const Footer = () => {
  const { theme } = useTheme();
  return (
    <div className="text-sm text-muted mt-12 mb-12 leading-7">
      Designed in{" "}
      <a className="underline" href="https://www.figma.com/" target="_blank">
        Figma
      </a>{" "}
      and coded in{" "}
      <a
        className="underline"
        href="https://code.visualstudio.com/"
        target="_blank"
      >
        VS Code.
      </a>{" "}
      Built with{" "}
      <a className="underline" href="https://nextjs.org/" target="_blank">
        Next.js
      </a>{" "}
      and{" "}
      <a className="underline" href="https://tailwindcss.com/" target="_blank">
        Tailwind CSS
      </a>{" "}
      &{" "}
      <a className="underline" href="https://ui.shadcn.com/" target="_blank">
        Shadcn/UI
      </a>
      , deployed with{" "}
      <a className="underline" href="https://vercel.com/" target="_blank">
        Vercel
      </a>
      . All text is in the{" "}
      <a
        className="underline"
        href="https://fonts.google.com/share?selection.family=DM+Serif+Text|Poppins:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400;1,500"
        target="_blank"
      >
        Poppines & DM Serif Text
      </a>{" "}
      typeface & a bit of {theme === "light" ? "💜" : "💚"}
    </div>
  );
};

export default Footer;
