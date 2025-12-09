"use client";

import { X, Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Lives", href: "#lives" },
  { label: "Conteúdo", href: "#conteudo" },
  { label: "C9/Parcerias", href: "#parcerias" },
  { label: "Contato", href: "#contato" }
];

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <button
        aria-label="Abrir menu de navegação"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg border border-gray-800 bg-gray-900/70 text-gray-300 hover:text-c9-accent hover:border-c9-accent transition"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <nav
            className="fixed top-16 left-0 right-0 z-50 bg-gray-950 border-b border-gray-800 lg:hidden"
            aria-label="Navegação principal"
          >
            <div className="flex flex-col">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="px-6 py-4 text-sm font-semibold text-gray-300 hover:text-c9-accent hover:bg-gray-900/50 transition border-b border-gray-800 last:border-b-0"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </>
      )}
    </>
  );
}

