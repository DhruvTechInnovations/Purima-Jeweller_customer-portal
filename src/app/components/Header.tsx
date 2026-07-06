import { Link } from "react-router-dom";
import { Heart, User, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Collections", path: "/catalogue" },
    { name: "Schemes", path: "/schemes" },
    { name: "Store Locator", path: "/stores" },
    { name: "Blog", path: "/blog" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[var(--brand-maroon)]/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-1">
            <div className="">
              <span>
                <img
                  src="https://jplawsuvidha.com/Purnima%20Jewellers 3.png"
                  alt="pj"
                  width="70px"
                ></img>
              </span>
            </div>
            <div className="hidden sm:block">
              <span className="font-Poppins font-semibold text-2xl text-[var(--brand-maroon)]">
                Purnima Jeweller
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-[var(--brand-maroon)]/70 hover:text-[var(--brand-maroon)] font-medium transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--brand-gold-1)] group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Link
              to="/wishlist"
              className="p-2.5 rounded-xl hover:bg-[var(--brand-ivory)] transition-colors relative group"
              aria-label="Wishlist"
            >
              <Heart className="w-6 h-6 text-[var(--brand-maroon)] group-hover:fill-[var(--brand-gold-1)] group-hover:text-[var(--brand-gold-1)] transition-all" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] rounded-full flex items-center justify-center text-xs font-semibold">
                3
              </span>
            </Link>
            <Link
              to="/login"
              className="p-2.5 rounded-xl hover:bg-[var(--brand-ivory)] transition-colors group"
              aria-label="Account"
            >
              <User className="w-6 h-6 text-[var(--brand-maroon)] group-hover:text-[var(--brand-gold-1)] transition-colors" />
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl hover:bg-[var(--brand-ivory)] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-[var(--brand-maroon)]" />
              ) : (
                <Menu className="w-6 h-6 text-[var(--brand-maroon)]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[var(--brand-maroon)]/10 shadow-lg">
          <nav className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 rounded-xl text-[var(--brand-maroon)]/70 hover:text-[var(--brand-maroon)] hover:bg-[var(--brand-ivory)] font-medium transition-all"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}