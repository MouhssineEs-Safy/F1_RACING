import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "OVERVIEW", href: "#overview" },
    { label: "SPECS", href: "#specs" },
    { label: "TECHNOLOGY", href: "#technology" },
    { label: "TEAM", href: "#team" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-600 flex items-center justify-center font-bold text-white">
            F1
          </div>
          <span className="text-white font-bold text-lg hidden sm:inline">RACING</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs font-semibold text-gray-300 hover:text-red-500 transition-colors uppercase tracking-wider"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <button className="hidden sm:block f1-button px-6 py-2 text-xs">
            JOIN THE TEAM
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black border-t border-gray-900 p-4 space-y-4">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="block text-sm font-semibold text-gray-300 hover:text-red-500 transition-colors uppercase tracking-wider"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button className="w-full f1-button px-4 py-2 text-xs">
            JOIN THE TEAM
          </button>
        </div>
      )}
    </header>
  );
}
