// "use client";

// import Link from "next/link";
// import { Heart, User, Menu, X, LogOut, CreditCard } from "lucide-react";
// import { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";
// import { useAuth } from "@/providers/AuthProvider";
// import { useRouter } from 'next/navigation'
// export default function Header() {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const pathname = usePathname();
//   const isHomePage = pathname === "/";
//   const router = useRouter()

//   const { isAuthenticated, logout, user } = useAuth();

//   useEffect(() => {
//     function handleScroll() {
//       setIsScrolled(window.scrollY > 630)
//     }
//     handleScroll()
//     window.addEventListener('scroll', handleScroll)
//     return () => {
//       window.removeEventListener('scroll', handleScroll)
//     }
//   }, [])

//   const navLinks = [
//     { name: "Collections", path: "/catalogue" },
//     { name: "Schemes", path: "/schemes" },
//     // { name: "Blog", path: "/blog" },
//     { name: "About", path: "/about" },
//     { name: "Contact", path: "/contact" },
//     // { name: "Investment", path: "/contact" },

//   ];

//   return (
//     <header className={`sticky top-10 z-50 ${!isScrolled && isHomePage ? 'bg-[var(--brand-ivory)] shadow-lg' : 'bg-[var(--brand-maroon)] backdrop-blur-sm border-b border-[var(--brand-maroon)]/10 shadow-sm'}`}
//     // style={{

//     //   backgroundImage: 'url(/images/hb.png)',
//     //   backgroundRepeat: 'no-repeat',
//     //   backgroundSize: 'cover'



//     // }}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-20">
//           {/* Logo */}
//           <Link href="/" className="flex items-center space-x-1">
//             <div className="">
//               <span>
//                 {isScrolled && isHomePage &&
//                   <img
//                     src="/images/purnima_logo_transparent.png"
//                     alt="Purnima Jeweller Logo"
//                     width="200px"
//                   />
//                 }
//                 {
//                   !isScrolled && isHomePage &&
//                   <img
//                     src="/images/purnima_t_3.png"
//                     alt="Purnima Jeweller Logo"
//                     width="200px"
//                   />
//                 }
//                 {
//                   !isHomePage && (
//                     <img
//                       src="/images/purnima_logo_transparent.png"
//                       alt="Purnima Jeweller Logo"
//                       width="200px"
//                     />
//                   )
//                 }
//               </span>
//             </div>
//             <div className="hidden sm:block">
//               {/* <span className="font-Poppins font-semibold text-2xl text-[var(--brand-maroon)]">
//                 Purnima Jeweller
//               </span> */}
//             </div>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden lg:flex items-center space-x-8">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.path}
//                 href={link.path}
//                 className={`${isHomePage ? (isScrolled ? 'text-[var(--brand-gold-1)]' : 'text-[var(--brand-maroon)]') : 'text-[var(--brand-gold-1)]'} font-medium transition-colors relative group`}
//               >
//                 {link.name}
//                 <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--brand-gold-1)] group-hover:w-full transition-all duration-300"></span>
//               </Link>
//             ))}
//           </nav>

//           {/* Actions */}
//           <div className="flex items-center space-x-4 w-[100px]">
//             <Link
//               href="/wishlist"
//               className="p-2.5 rounded-xl hover:bg-[var(--brand-ivory)] transition-colors relative group"
//               aria-label="Wishlist"
//             >
//               <Heart className={`w-6 h-6 ${isHomePage ? (isScrolled ? 'text-[var(--brand-gold-1)]' : 'text-[var(--brand-maroon)]') : 'text-[var(--brand-gold-1)]'} group-hover:fill-[var(--brand-gold-1)] group-hover:text-[var(--brand-gold-1)] transition-all`} />
//               {/* <span className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] rounded-full flex items-center justify-center text-xs font-semibold">
//                 3
//               </span> */}
//             </Link>
//             {isAuthenticated ? (
//               <div className="relative group">
//                 <button
//                   onClick={() => router.push('/profile')}
//                   className="p-2.5 rounded-xl hover:bg-[var(--brand-gold-1)]/20 transition-all text-[var(--brand-gold-1)] flex items-center gap-1.5 cursor-pointer border border-[var(--brand-gold-1)]/30 bg-[var(--brand-gold-1)]/10"
//                   title="My Account"
//                   aria-label="My Account"
//                 >
//                   <User className="w-5 h-5 text-[var(--brand-gold-1)]" />
//                   <span className="hidden sm:inline text-xs font-semibold text-[var(--brand-gold-1)] max-w-[80px] truncate">
//                     {user?.name?.split(" ")[0] || "Profile"}
//                   </span>
//                 </button>

//                 {/* Hover / Dropdown Menu */}
//                 <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-xl border border-amber-900/10 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
//                   <div className="px-3 py-2 border-b border-gray-100 mb-1">
//                     <p className="text-xs font-bold text-[var(--brand-maroon)] truncate">
//                       {user?.name || "Valued Customer"}
//                     </p>
//                     <p className="text-[10px] text-gray-500 truncate">
//                       {user?.email || user?.phone || "Account Active"}
//                     </p>
//                   </div>

//                   <Link
//                     href="/profile"
//                     className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-amber-50 hover:text-[var(--brand-maroon)] rounded-xl transition-colors"
//                   >
//                     <User className="w-4 h-4 text-[var(--brand-gold-1)]" />
//                     My Profile
//                   </Link>

//                   <Link
//                     href="/profile"
//                     className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-amber-50 hover:text-[var(--brand-maroon)] rounded-xl transition-colors"
//                   >
//                     {/* <CreditCard className="w-4 h-4 text-[var(--brand-gold-1)]" />
//                     My Schemes */}
//                   </Link>

//                   <button
//                     onClick={logout}
//                     className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer mt-1 border-t border-gray-100 pt-2"
//                   >
//                     <LogOut className="w-4 h-4 text-red-500" />
//                     Sign Out
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               <Link
//                 href="/login"
//                 className="p-2.5 rounded-xl hover:bg-[var(--brand-ivory)] transition-colors group"
//                 aria-label="Account"
//               >
//                 <User className={`w-6 h-6 ${isHomePage ? (isScrolled ? 'text-[var(--brand-gold-1)]' : 'text-[var(--brand-maroon)]') : 'text-[var(--brand-gold-1)]'} group-hover:text-[var(--brand-gold-1)] transition-colors`} />
//               </Link>
//             )}

//             {/* Mobile menu button */}
//             <button
//               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//               className="lg:hidden p-2.5 rounded-xl hover:bg-[var(--brand-ivory)] transition-colors"
//               aria-label="Toggle menu"
//             >
//               {mobileMenuOpen ? (
//                 <X className="w-6 h-6 text-[var(--brand-maroon)]" />
//               ) : (
//                 <Menu className="w-6 h-6 text-[var(--brand-maroon)]" />
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       {mobileMenuOpen && (
//         <div className="lg:hidden bg-white border-t border-[var(--brand-maroon)]/10 shadow-lg">
//           <nav className="px-4 py-6 space-y-4">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.path}
//                 href={link.path}
//                 onClick={() => setMobileMenuOpen(false)}
//                 className="block px-4 py-3 rounded-xl text-[var(--brand-maroon)]/70 hover:text-[var(--brand-maroon)] hover:bg-[var(--brand-ivory)] font-medium transition-all"
//               >
//                 {link.name}
//               </Link>
//             ))}
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// }

"use client";

import Link from "next/link";
import { Heart, User, Menu, X, LogOut, CreditCard } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/providers/AuthProvider";
import { useRouter } from 'next/navigation'
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const router = useRouter()

  const { isAuthenticated, logout, user } = useAuth();

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 630)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const navLinks = [
    { name: "Collections", path: "/catalogue" },
    { name: "Schemes", path: "/schemes" },
    // { name: "Blog", path: "/blog" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    // { name: "Investment", path: "/contact" },

  ];

  return (
    <header className={`sticky top-10 z-50 ${!isScrolled && isHomePage ? 'bg-[var(--brand-ivory)] shadow-lg' : 'bg-[var(--brand-maroon)] backdrop-blur-sm border-b border-[var(--brand-maroon)]/10 shadow-sm'}`}
    // style={{

    //   backgroundImage: 'url(/images/hb.png)',
    //   backgroundRepeat: 'no-repeat',
    //   backgroundSize: 'cover'



    // }}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-1 min-w-0 shrink-0">
            <div className="">
              <span>
                {isScrolled && isHomePage &&
                  <img
                    src="/images/purnima_logo_transparent.png"
                    alt="Purnima Jeweller Logo"
                    className="w-[130px] sm:w-[170px] md:w-[200px] h-auto"
                  />
                }
                {
                  !isScrolled && isHomePage &&
                  <img
                    src="/images/purnima_t_3.png"
                    alt="Purnima Jeweller Logo"
                    className="w-[130px] sm:w-[170px] md:w-[200px] h-auto"
                  />
                }
                {
                  !isHomePage && (
                    <img
                      src="/images/purnima_logo_transparent.png"
                      alt="Purnima Jeweller Logo"
                      className="w-[130px] sm:w-[170px] md:w-[200px] h-auto"
                    />
                  )
                }
              </span>
            </div>
            <div className="hidden sm:block">
              {/* <span className="font-Poppins font-semibold text-2xl text-[var(--brand-maroon)]">
                Purnima Jeweller
              </span> */}
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`${isHomePage ? (isScrolled ? 'text-[var(--brand-gold-1)]' : 'text-[var(--brand-maroon)]') : 'text-[var(--brand-gold-1)]'} font-medium transition-colors relative group`}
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
              <Heart className={`w-5 h-5 sm:w-6 sm:h-6 ${isHomePage ? (isScrolled ? 'text-[var(--brand-gold-1)]' : 'text-[var(--brand-maroon)]') : 'text-[var(--brand-gold-1)]'} group-hover:fill-[var(--brand-gold-1)] group-hover:text-[var(--brand-gold-1)] transition-all`} />
              {/* <span className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] rounded-full flex items-center justify-center text-xs font-semibold">
                3
              </span> */}
            </Link>
            {isAuthenticated ? (
              <div className="relative group">
                <button
                  onClick={() => router.push('/profile')}
                  className="p-2 sm:p-2.5 rounded-xl hover:bg-[var(--brand-gold-1)]/20 transition-all text-[var(--brand-gold-1)] flex items-center gap-1.5 cursor-pointer border border-[var(--brand-gold-1)]/30 bg-[var(--brand-gold-1)]/10"
                  title="My Account"
                  aria-label="My Account"
                >
                  <User className="w-5 h-5 text-[var(--brand-gold-1)]" />
                  <span className="hidden sm:inline text-xs font-semibold text-[var(--brand-gold-1)] max-w-[80px] truncate">
                    {user?.name?.split(" ")[0] || "Profile"}
                  </span>
                </button>

                {/* Hover / Dropdown Menu */}
                <div className="absolute right-0 top-full mt-2 w-48 max-w-[calc(100vw-1.5rem)] bg-white rounded-2xl shadow-xl border border-amber-900/10 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  {/* <div className="px-3 py-2 border-b border-gray-100 mb-1">
                    <p className="text-xs font-bold text-[var(--brand-maroon)] truncate">
                      {user?.name || "Valued Customer"}
                    </p>
                    <p className="text-[10px] text-gray-500 truncate">
                      {user?.email || user?.phone || "Account Active"}
                    </p>
                  </div> */}

                  <Link
                    href="/profile"
                    className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-amber-50 hover:text-[var(--brand-maroon)] rounded-xl transition-colors"
                  >
                    <User className="w-4 h-4 text-[var(--brand-gold-1)]" />
                    My Profile
                  </Link>

                  {/* <Link
                    href="/profile"
                    className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-amber-50 hover:text-[var(--brand-maroon)] rounded-xl transition-colors"
                  >
                    <CreditCard className="w-4 h-4 text-[var(--brand-gold-1)]" />
                    My Schemes
                  </Link> */}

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
                className="p-2 sm:p-2.5 rounded-xl hover:bg-[var(--brand-ivory)] transition-colors group"
                aria-label="Account"
              >
                <User className={`w-5 h-5 sm:w-6 sm:h-6 ${isHomePage ? (isScrolled ? 'text-[var(--brand-gold-1)]' : 'text-[var(--brand-maroon)]') : 'text-[var(--brand-gold-1)]'} group-hover:text-[var(--brand-gold-1)] transition-colors`} />
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 sm:p-2.5 rounded-xl hover:bg-[var(--brand-ivory)]/20 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className={`w-5 h-5 sm:w-6 sm:h-6 ${isHomePage ? (isScrolled ? 'text-[var(--brand-gold-1)]' : 'text-[var(--brand-maroon)]') : 'text-[var(--brand-gold-1)]'}`} />
              ) : (
                <Menu className={`w-5 h-5 sm:w-6 sm:h-6 ${isHomePage ? (isScrolled ? 'text-[var(--brand-gold-1)]' : 'text-[var(--brand-maroon)]') : 'text-[var(--brand-gold-1)]'}`} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[var(--brand-maroon)]/10 shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav className="px-4 py-4 sm:py-6 space-y-2 sm:space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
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