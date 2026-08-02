// "use client";

// import Link from "next/link";
// import {
//   ArrowRight,
//   Shield,
//   Award,
//   Heart,
//   Sparkles,
// } from "lucide-react";
// import GoldRateWidget from "./GoldRateWidget";
// import { ImageWithFallback } from "./figma/ImageWithFallback";
// import { useQuery } from "@tanstack/react-query";
// import axios from "axios";
// import { useEffect, useState } from "react";
// import React from "react";
// import Confetti from "react-confetti";

// export default function Home() {
//   // const [isScrolled,setIsScrolled]=useState(false)

//   //   useEffect(()=>{
//   //   function handleScroll()
//   //   {
//   //     setIsScrolled(window.scrollY >100)
//   //   }
//   //   handleScroll()
//   //   window.addEventListener('scroll',handleScroll)
//   //  return()=>{
//   //     window.removeEventListener('scroll',handleScroll)
//   //   }
//   //   },[])
//   const [time, setTime] = useState({
//     days: 0,
//     hours: 0,
//     minutes: 0,
//     seconds: 0,
//   });
//   const [showConfetti, setShowConfetti] = useState(false);
//   const [windowSize, setWindowSize] = useState({
//     width: 0,
//     height: 0,
//   });


//   useEffect(() => {
//     const stop = startCountdown("2026-08-03T00:00:00", setTime);

//     return stop;
//   }, []);

//   const collections = [
//     {
//       name: "Bridal Collection",
//       description: "Exquisite pieces for your special day",
//       image:
//         "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=600&fit=crop",
//       category: "bridal",
//     },
//     {
//       name: "Necklaces",
//       description: "Elegant designs for every occasion",
//       image: '/images/necklace_home.jpeg',
//       category: "necklaces",
//     },
//     {
//       name: "Rings",
//       description: "Timeless symbols of love and commitment",
//       image:
//         "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=600&fit=crop",
//       category: "rings",
//     },
//     {
//       name: "Bangles & Bracelets",
//       description:
//         "Traditional craftsmanship meets modern design",
//       image: '/images/bangles_home.jpeg',
//       category: "bangles",
//     },
//   ];

//   const schemes = [
//     {
//       title: "Classic Collection",
//       description:
//         "Save monthly and build your gold reserves with attractive bonuses",
//       icon: Shield,
//       color:
//         "from-[var(--brand-gold-1)] to-[var(--brand-gold-2)]",
//     },
//     {
//       title: "Premium Collection",
//       description:
//         "Plan ahead for your dream wedding jewellery collection",
//       icon: Heart,
//       color: "from-pink-400 to-rose-400",
//     },
//     {
//       title: "Elite Collection",
//       description:
//         "Limited-time offers on selected jewellery during festive seasons",
//       icon: Sparkles,
//       color: "from-purple-400 to-indigo-400",
//     },
//   ];
//   function startCountdown(targetDate: any, callback: any) {
//     function updateCountdown() {
//       const now = new Date().getTime();
//       const target = new Date(targetDate).getTime();

//       const difference = target - now;

//       if (difference <= 0) {
//         clearInterval(interval);

//         callback({
//           days: 0,
//           hours: 0,
//           minutes: 0,
//           seconds: 0,
//           completed: true,
//         });

//         return;
//       }

//       const days = Math.floor(difference / (1000 * 60 * 60 * 24));
//       const hours = Math.floor(
//         (difference % (1000 * 60 * 60 * 24)) /
//         (1000 * 60 * 60)
//       );
//       const minutes = Math.floor(
//         (difference % (1000 * 60 * 60)) /
//         (1000 * 60)
//       );
//       const seconds = Math.floor(
//         (difference % (1000 * 60)) / 1000
//       );

//       callback({
//         days,
//         hours,
//         minutes,
//         seconds,
//         completed: false,
//       });
//     }

//     updateCountdown();
//     const interval = setInterval(updateCountdown, 1000);

//     return () => clearInterval(interval);
//   }

//   useEffect(() => {
//     const target = new Date("2026-08-03T00:00:00").getTime();

//     const check = () => {
//       if (Date.now() >= target) {
//         setShowConfetti(true);

//         // Stop after 10 seconds
//         setTimeout(() => setShowConfetti(false), 10000);
//       }
//     };

//     check();
//   }, []);

//   useEffect(() => {
//     const update = () => {
//       setWindowSize({
//         width: window.innerWidth,
//         height: window.innerHeight,
//       });
//     };

//     update();
//     window.addEventListener("resize", update);

//     return () => window.removeEventListener("resize", update);
//   }, []);


//   return (
//     <>
//       {showConfetti && (
//         <Confetti
//           width={windowSize.width}
//           height={windowSize.height}
//           numberOfPieces={5000}
//           recycle={false}
//           gravity={0.2}
//           tweenDuration={8000}
//           colors={[
//             "#FFD700", // Gold
//             "#FFC107", // Amber
//             "#FFEB3B", // Yellow
//             "#F9DB72", // Brand Gold Light
//             "#EFCB4D", // Brand Gold
//             "#FFF8DC", // Soft Ivory
//           ]}
//         />
//       )}

//       <div className="min-h-screen">
//         {/* Hero Section */}

//         <section className="relative bg-gradient-to-br from-[var(--brand-ivory)] via-white to-[var(--brand-ivory)] overflow-hidden">
//           {/* <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzVmMmYzYSIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-40"></div> */}
//           <div className="relative mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-4"
//             style={{
//               backgroundImage: 'url(/images/purnima_hero.png)',
//               backgroundSize: 'cover',
//               backgroundPosition: 'center',
//               backgroundRepeat: 'no-repeat',
//               width: '100%',
//               height: 'auto',
//             }}>
//             {/* <div className="absolute inset-0 bg-black/10" /> */}

//             <div className="grid lg:grid-cols-2 gap-12 items-center h-[600px]">
//               <div className="space-y-8">
//                 <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-[var(--brand-gold-1)]/30">
//                   <Award className="w-4 h-4 text-[var(--brand-gold-1)]" />
//                   <span className="text-sm font-semibold text-[var(--brand-maroon)]">
//                     BIS Certified • HUID Hallmarked Jewellery
//                   </span>
//                 </div>
//                 {/* <h1 className="font-bold text-4xl lg:text-5xl text-[var(--brand-gold-1)] leading-tight">
//                 Timeless Elegance,
//                 <br />
//                 <span className="text-[var(--brand-gold-1)]">
//                   Trusted Savings
//                 </span>
//               </h1> */}

//                 <div className="relative inline-block">
//                   <h1
//                     className="italic text-4xl lg:text-6xl leading-tight bg-[linear-gradient(10deg,var(--brand-gold-1),#fcf9d8_100%,var(--brand-gold-1))] bg-clip-text text-transparent font-serif"
//                   >
//                     See you on <span className="text-white">August 3rd</span>.
//                     <br />
//                     <span className="block text-xl lg:text-2xl">
//                       Let's create beautiful memories together.
//                     </span>
//                   </h1>

//                   {/* Sparkles */}
//                   {/* Sparkles */}
//                   <span className="absolute -top-3 -left-4 text-sm lg:text-lg animate-sparkle">✨</span>
//                   <span className="absolute top-2 -right-5 text-xs lg:text-base animate-sparkle delay-300">✨</span>
//                   <span className="absolute bottom-8 -left-6 text-xs animate-sparkle delay-700">✨</span>
//                   <span className="absolute bottom-0 right-2 text-sm animate-sparkle delay-500">✨</span>

//                   {/* Additional sparkles */}
//                   <span className="absolute -top-8 left-8 text-xs animate-sparkle delay-100">✨</span>
//                   <span className="absolute -top-5 left-1/3 text-sm animate-sparkle delay-200">✨</span>
//                   <span className="absolute -top-10 right-1/4 text-xs animate-sparkle delay-400">✨</span>
//                   <span className="absolute top-8 -right-10 text-sm animate-sparkle delay-600">✨</span>
//                   <span className="absolute top-14 left-1/2 text-xs animate-sparkle delay-800">✨</span>
//                   <span className="absolute bottom-14 left-6 text-sm animate-sparkle delay-1000">✨</span>
//                   <span className="absolute bottom-10 right-10 text-xs animate-sparkle delay-[1200ms]">✨</span>
//                   <span className="absolute bottom-4 left-1/4 text-sm animate-sparkle delay-[1400ms]">✨</span>
//                   <span className="absolute -bottom-5 right-1/3 text-xs animate-sparkle delay-[1600ms]">✦</span>
//                   <span className="absolute top-1/2 -left-10 text-sm animate-sparkle delay-[1800ms]">✨</span>
//                   <span className="absolute top-1/3 right-1/2 text-xs animate-sparkle delay-[2000ms]">✨</span>
//                   <span className="absolute -bottom-8 left-16 text-sm animate-sparkle delay-[2200ms]">✨</span>
//                   <span className="absolute bottom-16 -right-6 text-xs animate-sparkle delay-[2400ms]">✨</span>
//                   <span className="absolute -top-12 right-8 text-sm animate-sparkle delay-[2600ms]">✨</span>
//                 </div>
//                 <div className="countdown flex items-center justify-start gap-0 sm:gap-5">
//                   {[
//                     { value: time.days, label: "Days" },
//                     { value: time.hours, label: "Hours" },
//                     { value: time.minutes, label: "Minutes" },
//                     { value: time.seconds, label: "Seconds" },
//                   ].map((unit, i, arr) => (
//                     <React.Fragment key={unit.label}>
//                       <div className="group relative flex flex-col items-center justify-center rounded-2xl border border-[var(--brand-gold-1)]/20 bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-sm px-4 py-3 sm:px-6 sm:py-4 min-w-[72px] sm:min-w-[96px] shadow-[0_0_20px_-8px_var(--brand-gold-1)] transition-transform duration-300 hover:-translate-y-0.5">
//                         {/* subtle inner glow */}
//                         <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[var(--brand-gold-1)]/10" />

//                         <h2 className="font-serif text-3xl sm:text-5xl font-semibold tabular-nums leading-none bg-gradient-to-b from-[var(--brand-gold-1)] to-[var(--brand-gold-1)]/70 bg-clip-text text-transparent">
//                           {String(unit.value).padStart(2, "0")}
//                         </h2>

//                         <p className="mt-2 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[var(--brand-gold-1)]/60">
//                           {unit.label}
//                         </p>
//                       </div>

//                       {i < arr.length - 1 && (
//                         <span className="text-2xl sm:text-4xl font-light text-[var(--brand-gold-1)]/30 -mt-4 sm:-mt-6 select-none">
//                           :
//                         </span>
//                       )}
//                     </React.Fragment>
//                   ))}
//                 </div>
//                 {/* <p className="text-xl text-white leading-relaxed max-w-xl">
//                 Discover exquisite jewellery crafted with
//                 precision and care. Save smartly with our gold
//                 schemes and make your dreams a reality.
//               </p> */}
//                 {/* <div className="flex flex-col sm:flex-row gap-4">
//                 <Link
//                   href="/catalogue"
//                   className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all group"
//                 >
//                   Explore Collections
//                   <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
//                 </Link>
//                 <Link
//                   href="/schemes"
//                   className="inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-[var(--brand-gold-1)] text-[var(--brand-maroon)] rounded-xl font-semibold hover:scale-105 transition-all"
//                 >
//                   View Schemes
//                 </Link>
//               </div> */}

//                 <div>

//                 </div>
//               </div>
//               {/* <div className="relative">
//               <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white rotate-3 hover:rotate-0 transition-transform duration-500">
//                 <ImageWithFallback
//                   src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=800&h=800&fit=crop"
//                   alt="Luxury jewellery showcase"
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-[var(--brand-gold-1)]/20 rounded-full blur-3xl -z-10"></div>
//               <div className="absolute -top-8 -right-8 w-64 h-64 bg-[var(--brand-maroon)]/20 rounded-full blur-3xl -z-10"></div>
//             </div> */}
//             </div>
//           </div>
//         </section>

//         {/* Brand Story Section */}
//         <section className="py-20 bg-white">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="grid lg:grid-cols-2 gap-12 items-center">
//               <div className="relative">
//                 <div className="rounded-3xl overflow-hidden shadow-xl">
//                   <img
//                     src="/images/purnima_section_3.png"
//                     alt="Purnima Jewellers heritage"
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//               </div>
//               <div className="space-y-6">
//                 <h2 className="font-semibold text-4xl lg:text-5xl text-[var(--brand-maroon)]">
//                   Our Story of Excellence
//                 </h2>
//                 <p className="text-lg text-black leading-relaxed">
//                   For over three decades, Purnima Jewellers has
//                   been crafting moments of joy and celebrating
//                   life's precious milestones. Our legacy is built
//                   on trust, quality, and an unwavering commitment
//                   to excellence.
//                 </p>
//                 <p className="text-lg text-black leading-relaxed">
//                   Every piece in our collection tells a story of
//                   skilled artisanship, timeless design, and the
//                   perfect blend of tradition and modernity. We
//                   don't just sell jewellery we create heirlooms
//                   that last generations.
//                 </p>
//                 <Link
//                   href="/about"
//                   className="inline-flex items-center text-[var(--brand-maroon)] font-semibold group"
//                 >
//                   Learn more about us
//                   <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Featured Collections */}
//         <section className="py-20 bg-gradient-to-b from-white to-[var(--brand-ivory)]">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="text-center mb-16">
//               <h2 className="font-semibold text-4xl lg:text-5xl text-[var(--brand-maroon)] mb-4">
//                 Featured Collections
//               </h2>
//               <p className="text-xl text-black max-w-2xl mx-auto">
//                 Discover our curated selection of exquisite
//                 jewellery pieces, each crafted to perfection
//               </p>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//               {collections.map((collection) => (
//                 <Link
//                   key={collection.category}
//                   href={`/catalogue?category=${collection.category}`}
//                   className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
//                 >
//                   <div className="aspect-[3/4] overflow-hidden">
//                     <ImageWithFallback
//                       src={collection.image}
//                       alt={collection.name}
//                       className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                     />
//                   </div>
//                   <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-maroon)] via-[var(--brand-maroon)]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                   <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-0 group-hover:translate-y-1 transition-transform">
//                     <h3 className="font-semibold text-2xl mb-2">
//                       {collection.name}
//                     </h3>
//                     <p className="text-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
//                       {collection.description}
//                     </p>
//                     <div className="flex items-center mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
//                       <span className="text-sm font-semibold">
//                         View Collection
//                       </span>
//                       <ArrowRight className="ml-2 w-4 h-4" />
//                     </div>
//                   </div>
//                   <div className="absolute top-4 right-4 w-12 h-12 bg-[var(--brand-gold-1)] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                     <ArrowRight className="w-6 h-6 text-[var(--brand-maroon)]" />
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Gold Rate & Schemes */}
//         <section className="py-20 bg-white">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div>
//               {/* Gold Rate Widget */}
//               {/* <div className="lg:col-span-1">
//               <GoldRateWidget />
//             </div> */}

//               {/* Scheme Highlights */}
//               <div >
//                 <div className="mb-8">
//                   <h2 className="font-bold text-4xl text-[var(--brand-maroon)] mb-3 text-center">
//                     Gold Saving Schemes
//                   </h2>
//                   <p className="text-lg text-black text-center">
//                     Build your gold reserves with our flexible and
//                     rewarding schemes
//                   </p>
//                 </div>
//                 <div className="grid md:grid-cols-3 gap-6">
//                   {schemes.map((scheme) => (
//                     <div
//                       key={scheme.title}
//                       className="bg-white rounded-2xl p-6 shadow-lg border border-[var(--brand-maroon)]/10 hover:shadow-xl transition-all group"
//                     >
//                       <div
//                         className={`w-14 h-14 rounded-xl bg-gradient-to-br ${scheme.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
//                       >
//                         <scheme.icon className="w-7 h-7 text-white" />
//                       </div>
//                       <h3 className="font-semibold text-xl text-[var(--brand-maroon)] mb-2">
//                         {scheme.title}
//                       </h3>
//                       <p className="text-[var(--brand-maroon)]/70 mb-4">
//                         {scheme.description}
//                       </p>
//                       <Link
//                         href="/schemes"
//                         className="inline-flex items-center text-[var(--brand-maroon)] font-semibold group-hover:text-[var(--brand-gold-1)] transition-colors"
//                       >
//                         View Details
//                         <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
//                       </Link>
//                     </div>
//                   ))}
//                 </div>
//                 {/* <div className="flex items-center justify-center">
//                   <div className="mt-8 bg-gradient-to-r from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 rounded-2xl p-8 text-white w-[400px]">
//                     <h3 className="font-semibold text-2xl mb-3">
//                       Want to enrol in a scheme?
//                     </h3>
//                     <p className="text-white/90 mb-6">
//                       Download our mobile app for seamless
//                       enrollment and track your gold savings on the
//                       go
//                     </p>
//                     <button className="bg-[var(--brand-gold-1)] hover:bg-[var(--brand-gold-2)] text-[var(--brand-maroon)] px-6 py-3 rounded-xl font-semibold transition-colors cursor-pointer">
//                       Download App Now
//                     </button>
//                   </div>
//                 </div> */}
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>
//     </>
//   );
// }

// function setisScrolled(arg0: boolean) {
//   throw new Error("Function not implemented.");
// }


"use client";

import Link from "next/link";
import {
  ArrowRight,
  Shield,
  Award,
  Heart,
  Sparkles,
} from "lucide-react";
import GoldRateWidget from "./GoldRateWidget";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useEffect, useState } from "react";
import React from "react";
import Confetti from "react-confetti";

export default function Home() {
  // const [isScrolled,setIsScrolled]=useState(false)

  //   useEffect(()=>{
  //   function handleScroll()
  //   {
  //     setIsScrolled(window.scrollY >100)
  //   }
  //   handleScroll()
  //   window.addEventListener('scroll',handleScroll)
  //  return()=>{
  //     window.removeEventListener('scroll',handleScroll)
  //   }
  //   },[])
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0,
  });


  useEffect(() => {
    const stop = startCountdown("2026-08-03T00:00:00", setTime);

    return stop;
  }, []);

  const collections = [
    {
      name: "Bridal Collection",
      description: "Exquisite pieces for your special day",
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=600&fit=crop",
      category: "bridal",
    },
    {
      name: "Necklaces",
      description: "Elegant designs for every occasion",
      image: '/images/necklace_home.jpeg',
      category: "necklaces",
    },
    {
      name: "Rings",
      description: "Timeless symbols of love and commitment",
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=600&fit=crop",
      category: "rings",
    },
    {
      name: "Bangles & Bracelets",
      description:
        "Traditional craftsmanship meets modern design",
      image: '/images/bangles_home.jpeg',
      category: "bangles",
    },
  ];

  const schemes = [
    {
      title: "Classic Collection",
      description:
        "Save monthly and build your gold reserves with attractive bonuses",
      icon: Shield,
      color:
        "from-[var(--brand-gold-1)] to-[var(--brand-gold-2)]",
    },
    {
      title: "Premium Collection",
      description:
        "Plan ahead for your dream wedding jewellery collection",
      icon: Heart,
      color: "from-pink-400 to-rose-400",
    },
    {
      title: "Elite Collection",
      description:
        "Limited-time offers on selected jewellery during festive seasons",
      icon: Sparkles,
      color: "from-purple-400 to-indigo-400",
    },
  ];
  function startCountdown(targetDate: any, callback: any) {
    function updateCountdown() {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();

      const difference = target - now;

      if (difference <= 0) {
        clearInterval(interval);

        callback({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          completed: true,
        });

        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
      );
      const seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
      );

      callback({
        days,
        hours,
        minutes,
        seconds,
        completed: false,
      });
    }

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }

  useEffect(() => {
    const target = new Date("2026-08-03T00:00:00").getTime();

    const check = () => {
      if (Date.now() >= target) {
        setShowConfetti(true);

        // Stop after 10 seconds
        setTimeout(() => setShowConfetti(false), 10000);
      }
    };

    check();
  }, []);

  useEffect(() => {
    const update = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    update();
    window.addEventListener("resize", update);

    return () => window.removeEventListener("resize", update);
  }, []);


  return (
    <>
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={5000}
          recycle={false}
          gravity={0.2}
          tweenDuration={8000}
          colors={[
            "#FFD700", // Gold
            "#FFC107", // Amber
            "#FFEB3B", // Yellow
            "#F9DB72", // Brand Gold Light
            "#EFCB4D", // Brand Gold
            "#FFF8DC", // Soft Ivory
          ]}
        />
      )}

      <div className="min-h-screen">
        {/* Hero Section */}

        <section className="relative bg-gradient-to-br from-[var(--brand-ivory)] via-white to-[var(--brand-ivory)] overflow-hidden">
          {/* <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzVmMmYzYSIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-40"></div> */}
          <div className="relative mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-4"
            style={{
              backgroundImage: 'url(/images/purnima_hero.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              width: '100%',
              height: 'auto',
            }}>
            {/* <div className="absolute inset-0 bg-black/10" /> */}

            <div className="grid lg:grid-cols-2 gap-12 items-center h-auto min-h-[520px] sm:min-h-[560px] lg:h-[600px] py-6 lg:py-0">
              <div className="space-y-6 sm:space-y-8">
                <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-3 sm:px-4 py-2 rounded-full border border-[var(--brand-gold-1)]/30">
                  <Award className="w-4 h-4 text-[var(--brand-gold-1)] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[var(--brand-maroon)]">
                    BIS Certified • HUID Hallmarked Jewellery
                  </span>
                </div>
                {/* <h1 className="font-bold text-4xl lg:text-5xl text-[var(--brand-gold-1)] leading-tight">
                Timeless Elegance,
                <br />
                <span className="text-[var(--brand-gold-1)]">
                  Trusted Savings
                </span>
              </h1> */}

                <div className="relative inline-block">
                  <h1
                    className="italic text-3xl sm:text-4xl lg:text-6xl leading-tight bg-[linear-gradient(10deg,var(--brand-gold-1),#fcf9d8_100%,var(--brand-gold-1))] bg-clip-text text-transparent font-serif"
                  >
                    See you on <span className="text-white">August 3rd</span>.
                    <br />
                    <span className="block text-lg sm:text-xl lg:text-2xl">
                      Let's create beautiful memories together.
                    </span>
                  </h1>

                  {/* Sparkles */}
                  {/* Sparkles */}
                  <span className="absolute -top-3 -left-4 text-sm lg:text-lg animate-sparkle">✨</span>
                  <span className="absolute top-2 -right-5 text-xs lg:text-base animate-sparkle delay-300">✨</span>
                  <span className="absolute bottom-8 -left-6 text-xs animate-sparkle delay-700">✨</span>
                  <span className="absolute bottom-0 right-2 text-sm animate-sparkle delay-500">✨</span>

                  {/* Additional sparkles */}
                  <span className="absolute -top-8 left-8 text-xs animate-sparkle delay-100">✨</span>
                  <span className="absolute -top-5 left-1/3 text-sm animate-sparkle delay-200">✨</span>
                  <span className="absolute -top-10 right-1/4 text-xs animate-sparkle delay-400">✨</span>
                  <span className="absolute top-8 -right-10 text-sm animate-sparkle delay-600">✨</span>
                  <span className="absolute top-14 left-1/2 text-xs animate-sparkle delay-800">✨</span>
                  <span className="absolute bottom-14 left-6 text-sm animate-sparkle delay-1000">✨</span>
                  <span className="absolute bottom-10 right-10 text-xs animate-sparkle delay-[1200ms]">✨</span>
                  <span className="absolute bottom-4 left-1/4 text-sm animate-sparkle delay-[1400ms]">✨</span>
                  <span className="absolute -bottom-5 right-1/3 text-xs animate-sparkle delay-[1600ms]">✦</span>
                  <span className="absolute top-1/2 -left-10 text-sm animate-sparkle delay-[1800ms]">✨</span>
                  <span className="absolute top-1/3 right-1/2 text-xs animate-sparkle delay-[2000ms]">✨</span>
                  <span className="absolute -bottom-8 left-16 text-sm animate-sparkle delay-[2200ms]">✨</span>
                  <span className="absolute bottom-16 -right-6 text-xs animate-sparkle delay-[2400ms]">✨</span>
                  <span className="absolute -top-12 right-8 text-sm animate-sparkle delay-[2600ms]">✨</span>
                </div>
                <div className="countdown flex items-center justify-start gap-0 sm:gap-5">
                  {[
                    { value: time.days, label: "Days" },
                    { value: time.hours, label: "Hours" },
                    { value: time.minutes, label: "Minutes" },
                    { value: time.seconds, label: "Seconds" },
                  ].map((unit, i, arr) => (
                    <React.Fragment key={unit.label}>
                      <div className="group relative flex flex-col items-center justify-center rounded-2xl border border-[var(--brand-gold-1)]/20 bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-sm px-3 py-2.5 sm:px-6 sm:py-4 min-w-[62px] sm:min-w-[96px] shadow-[0_0_20px_-8px_var(--brand-gold-1)] transition-transform duration-300 hover:-translate-y-0.5">
                        {/* subtle inner glow */}
                        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[var(--brand-gold-1)]/10" />

                        <h2 className="font-serif text-2xl sm:text-5xl font-semibold tabular-nums leading-none bg-gradient-to-b from-[var(--brand-gold-1)] to-[var(--brand-gold-1)]/70 bg-clip-text text-transparent">
                          {String(unit.value).padStart(2, "0")}
                        </h2>

                        <p className="mt-2 text-[9px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[var(--brand-gold-1)]/60">
                          {unit.label}
                        </p>
                      </div>

                      {i < arr.length - 1 && (
                        <span className="text-xl sm:text-4xl font-light text-[var(--brand-gold-1)]/30 -mt-4 sm:-mt-6 select-none">
                          :
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
                {/* <p className="text-xl text-white leading-relaxed max-w-xl">
                Discover exquisite jewellery crafted with
                precision and care. Save smartly with our gold
                schemes and make your dreams a reality.
              </p> */}
                {/* <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/catalogue"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all group"
                >
                  Explore Collections
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/schemes"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-[var(--brand-gold-1)] text-[var(--brand-maroon)] rounded-xl font-semibold hover:scale-105 transition-all"
                >
                  View Schemes
                </Link>
              </div> */}

                <div>

                </div>
              </div>
              {/* <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white rotate-3 hover:rotate-0 transition-transform duration-500">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=800&h=800&fit=crop"
                  alt="Luxury jewellery showcase"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-[var(--brand-gold-1)]/20 rounded-full blur-3xl -z-10"></div>
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-[var(--brand-maroon)]/20 rounded-full blur-3xl -z-10"></div>
            </div> */}
            </div>
          </div>
        </section>

        {/* Brand Story Section */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-xl">
                  <img
                    src="/images/purnima_section_3.png"
                    alt="Purnima Jewellers heritage"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-5 sm:space-y-6">
                <h2 className="font-semibold text-3xl sm:text-4xl lg:text-5xl text-[var(--brand-maroon)]">
                  Our Story of Excellence
                </h2>
                <p className="text-base sm:text-lg text-black leading-relaxed">
                  For over three decades, Purnima Jewellers has
                  been crafting moments of joy and celebrating
                  life's precious milestones. Our legacy is built
                  on trust, quality, and an unwavering commitment
                  to excellence.
                </p>
                <p className="text-base sm:text-lg text-black leading-relaxed">
                  Every piece in our collection tells a story of
                  skilled artisanship, timeless design, and the
                  perfect blend of tradition and modernity. We
                  don't just sell jewellery we create heirlooms
                  that last generations.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center text-[var(--brand-maroon)] font-semibold group"
                >
                  Learn more about us
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Collections */}
        <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white to-[var(--brand-ivory)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 sm:mb-16">
              <h2 className="font-semibold text-3xl sm:text-4xl lg:text-5xl text-[var(--brand-maroon)] mb-4">
                Featured Collections
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-black max-w-2xl mx-auto">
                Discover our curated selection of exquisite
                jewellery pieces, each crafted to perfection
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {collections.map((collection) => (
                <Link
                  key={collection.category}
                  href={`/catalogue?category=${collection.category}`}
                  className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    <ImageWithFallback
                      src={collection.image}
                      alt={collection.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  {/* Always show a base gradient on mobile (no hover) so the title stays readable; deepen on hover for desktop */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-maroon)] via-[var(--brand-maroon)]/60 to-transparent opacity-70 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-6 text-white transform translate-y-0 group-hover:translate-y-1 transition-transform">
                    <h3 className="font-semibold text-base sm:text-2xl mb-1 sm:mb-2">
                      {collection.name}
                    </h3>
                    <p className="text-white/90 text-xs sm:text-base opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 sm:delay-100 line-clamp-2 sm:line-clamp-none">
                      {collection.description}
                    </p>
                    <div className="hidden sm:flex items-center mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                      <span className="text-sm font-semibold">
                        View Collection
                      </span>
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                  <div className="hidden sm:flex absolute top-4 right-4 w-12 h-12 bg-[var(--brand-gold-1)] rounded-full items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="w-6 h-6 text-[var(--brand-maroon)]" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Gold Rate & Schemes */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div>
              {/* Gold Rate Widget */}
              {/* <div className="lg:col-span-1">
              <GoldRateWidget />
            </div> */}

              {/* Scheme Highlights */}
              <div >
                <div className="mb-6 sm:mb-8">
                  <h2 className="font-bold text-3xl sm:text-4xl text-[var(--brand-maroon)] mb-3 text-center">
                    Gold Saving Schemes
                  </h2>
                  <p className="text-base sm:text-lg text-black text-center">
                    Build your gold reserves with our flexible and
                    rewarding schemes
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                  {schemes.map((scheme) => (
                    <div
                      key={scheme.title}
                      className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg border border-[var(--brand-maroon)]/10 hover:shadow-xl transition-all group"
                    >
                      <div
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br ${scheme.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                      >
                        <scheme.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                      </div>
                      <h3 className="font-semibold text-lg sm:text-xl text-[var(--brand-maroon)] mb-2">
                        {scheme.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[var(--brand-maroon)]/70 mb-4">
                        {scheme.description}
                      </p>
                      <Link
                        href="/schemes"
                        className="inline-flex items-center text-[var(--brand-maroon)] font-semibold group-hover:text-[var(--brand-gold-1)] transition-colors"
                      >
                        View Details
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  ))}
                </div>
                {/* <div className="flex items-center justify-center">
                  <div className="mt-8 bg-gradient-to-r from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 rounded-2xl p-8 text-white w-[400px]">
                    <h3 className="font-semibold text-2xl mb-3">
                      Want to enrol in a scheme?
                    </h3>
                    <p className="text-white/90 mb-6">
                      Download our mobile app for seamless
                      enrollment and track your gold savings on the
                      go
                    </p>
                    <button className="bg-[var(--brand-gold-1)] hover:bg-[var(--brand-gold-2)] text-[var(--brand-maroon)] px-6 py-3 rounded-xl font-semibold transition-colors cursor-pointer">
                      Download App Now
                    </button>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

function setisScrolled(arg0: boolean) {
  throw new Error("Function not implemented.");
}