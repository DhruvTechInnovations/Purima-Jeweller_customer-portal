"use client";

import Link from "next/link";
import { Heart, User, Menu, X, LogOut, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/providers/AuthProvider";
import { useRouter } from "next/navigation";
import NewYearSankranthiHeaderEffect from "./festive/NewYearSankranthiHeaderEffect";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const router = useRouter();

  const { isAuthenticated, logout, user } = useAuth();

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 630);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { name: "Collections", path: "/catalogue" },
    { name: "Schemes", path: "/schemes" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={`sticky top-10 z-50 transition-colors duration-300 ${!isScrolled && isHomePage
        ? "bg-[var(--brand-ivory)] shadow-lg"
        : "bg-[var(--brand-maroon)] backdrop-blur-sm border-b border-[var(--brand-maroon)]/10 shadow-sm"
        }`}
    >
      {/* New Year & Sankranthi Header Effect: Festive Bunting, Kites & Golden Starbursts */}
      <NewYearSankranthiHeaderEffect isScrolled={isScrolled} isHomePage={isHomePage} />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-20">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Festive Badge */}
          <div className="flex items-center space-x-2">
            <Link
              href="/"
              className="flex items-center space-x-1 min-w-0 shrink-0"
            >
              <span>
                {isScrolled && isHomePage && (
                  <img
                    src="/images/purnima_logo_transparent.png"
                    alt="Purnima Jeweller Logo"
                    className="w-[130px] sm:w-[170px] md:w-[200px] h-auto"
                  />
                )}
                {!isScrolled && isHomePage && (
                  <img
                    src="/images/purnima_t_3.png"
                    alt="Purnima Jeweller Logo"
                    className="w-[130px] sm:w-[170px] md:w-[200px] h-auto"
                  />
                )}
                {!isHomePage && (
                  <img
                    src="/images/purnima_logo_transparent.png"
                    alt="Purnima Jeweller Logo"
                    className="w-[130px] sm:w-[170px] md:w-[200px] h-auto"
                  />
                )}
              </span>
            </Link>

            {/* Festive New Year & Sankranthi Badge beside Logo on desktop */}
            <div
              className={`hidden xl:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border shadow-xs transition-all ${isHomePage && !isScrolled
                ? "bg-[var(--brand-maroon)]/10 text-[var(--brand-maroon)] border-[var(--brand-maroon)]/20"
                : "bg-[var(--brand-gold-1)]/15 text-[var(--brand-gold-1)] border-[var(--brand-gold-1)]/30"
                }`}
            >
              <span className="text-sm">🎆</span>
              <span className="font-semibold tracking-wide">
                New Year & Sankranthi
              </span>
              <span className="text-xs">🪁</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`${isHomePage
                  ? isScrolled
                    ? "text-[var(--brand-gold-1)]"
                    : "text-[var(--brand-maroon)]"
                  : "text-[var(--brand-gold-1)]"
                  } font-medium transition-colors relative group`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--brand-gold-1)] group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2 md:space-x-4 shrink-0">
            <Link
              href="/wishlist"
              className="p-2 sm:p-2.5 rounded-xl hover:bg-[var(--brand-ivory)] transition-colors relative group"
              aria-label="Wishlist"
            >
              <Heart
                className={`w-5 h-5 sm:w-6 sm:h-6 ${isHomePage
                  ? isScrolled
                    ? "text-[var(--brand-gold-1)]"
                    : "text-[var(--brand-maroon)]"
                  : "text-[var(--brand-gold-1)]"
                  } group-hover:fill-[var(--brand-gold-1)] group-hover:text-[var(--brand-gold-1)] transition-all`}
              />
            </Link>

            <div className="w-20 overflow-hidden">
              {isAuthenticated ? (
                <div className="relative group">
                  <button
                    onClick={() => router.push("/profile")}
                    className="p-2 sm:p-2.5 rounded-xl transition-all text-[var(--brand-gold-1)] flex items-center cursor-pointer border border-[var(--brand-gold-1)]/30 bg-[var(--brand-gold-1)]/10"
                    title="My Account"
                    aria-label="My Account"
                  >
                    <User className="w-5 h-5 text-[var(--brand-gold-1)]" />
                    <span className="hidden sm:inline text-xs font-semibold text-[var(--brand-gold-1)] max-w-[80px] truncate">
                      {user?.full_name
                        ?.split(" ")
                        .map((n: any) => n[0])
                        .join("") || "Profile"}
                    </span>
                  </button>

                  {/* Hover / Dropdown Menu */}
                  <div className="absolute right-0 top-full mt-2 w-48 max-w-[calc(100vw-1.5rem)] bg-white rounded-2xl shadow-xl border border-amber-900/10 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <Link
                      href="/profile"
                      className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-amber-50 hover:text-[var(--brand-maroon)] rounded-xl transition-colors"
                    >
                      <User className="w-4 h-4 text-[var(--brand-gold-1)]" />
                      My Profile
                    </Link>

                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer mt-1 border-t border-gray-100 pt-2"
                    >
                      <LogOut className="w-4 h-4 text-red-500" />
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="p-2 sm:p-2.5 rounded-xl group"
                  aria-label="Account"
                >
                  <User
                    className={`w-5 h-5 sm:w-6 sm:h-6 ${isHomePage
                      ? isScrolled
                        ? "text-[var(--brand-gold-1)]"
                        : "text-[var(--brand-maroon)]"
                      : "text-[var(--brand-gold-1)]"
                      } group-hover:text-[var(--brand-gold-1)] transition-colors`}
                  />
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 sm:p-2.5 rounded-xl hover:bg-[var(--brand-ivory)]/20 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X
                  className={`w-5 h-5 sm:w-6 sm:h-6 ${isHomePage
                    ? isScrolled
                      ? "text-[var(--brand-gold-1)]"
                      : "text-[var(--brand-maroon)]"
                    : "text-[var(--brand-gold-1)]"
                    }`}
                />
              ) : (
                <Menu
                  className={`w-5 h-5 sm:w-6 sm:h-6 ${isHomePage
                    ? isScrolled
                      ? "text-[var(--brand-gold-1)]"
                      : "text-[var(--brand-maroon)]"
                    : "text-[var(--brand-gold-1)]"
                    }`}
                />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[var(--brand-maroon)]/10 shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto">
          {/* Festive New Year & Sankranthi Banner inside Mobile Menu */}
          <div className="mx-3 mt-3 p-3 rounded-xl bg-gradient-to-r from-[var(--brand-maroon)] to-[#8b1538] text-white flex items-center justify-between border border-[var(--brand-gold-1)]/30">
            <div className="flex items-center gap-2">
              <span className="text-lg">🪁</span>
              <div>
                <p className="text-xs font-bold text-[var(--brand-gold-1)]">
                  Happy New Year & Sankranthi 🎆
                </p>
                <p className="text-[10px] text-white/80">
                  Auspicious Harvest Gold & Jewellery Savings
                </p>
              </div>
            </div>
            <Sparkles className="w-4 h-4 text-[var(--brand-gold-1)] animate-pulse" />
          </div>

          <nav className="px-3 py-2 space-y-0">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-[var(--brand-maroon)]/80 hover:text-[var(--brand-maroon)] hover:bg-[var(--brand-ivory)] font-medium transition-all text-sm"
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
