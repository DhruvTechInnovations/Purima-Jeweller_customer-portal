"use client";

import Link from "next/link";
import {
  ArrowRight,
  Shield,
  Award,
  Heart,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import GoldRateWidget from "./GoldRateWidget";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useEffect, useState } from "react";
import React from "react";
import Confetti from "react-confetti";
import NewYearSankranthiHeroEffect from "./festive/NewYearSankranthiHeroEffect";

export default function Home() {

  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0,
  });

  const collections = [
    {
      name: "Bridal Heritage",
      description: "Regal 22K antique bridal sets with fine craftsmanship",
      image: "/CatalogueImages/product2.png",
      category: "necklaces",
    },
    {
      name: "Temple Necklaces",
      description: "Auspicious heritage pieces with certified 916 purity",
      image: "/CatalogueImages/product1.png",
      category: "necklaces",
    },
    {
      name: "Antique Jhumkas",
      description: "Handcrafted heirloom earrings with emerald drops",
      image: "/CatalogueImages/product10.png",
      category: "earrings",
    },
    {
      name: "Emerald Malas",
      description: "Layered emerald beads with certified diamond brooch",
      image: "/CatalogueImages/product6.png",
      category: "necklaces",
    },
  ];

  const schemes = [
    // {
    //   title: "Sovereign Gold Wealth Portfolio",
    //   description:
    //     "Invest any custom amount with maximum flexibility, 0% making charges & 100% BIS Hallmarked gold backing.",
    //   icon: TrendingUp,
    //   color: "from-amber-600 via-amber-700 to-amber-900",
    //   isCustom: true,
    // },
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
    {
      title: "Sovereign Gold Wealth Portfolio",
      description:
        "Invest any custom amount with maximum flexibility, 0% making charges & 100% BIS Hallmarked gold backing.",
      icon: TrendingUp,
      color: "from-amber-600 via-amber-700 to-amber-900",
      isCustom: true,
    },
  ];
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

      <div className="min-h-screen">
        {/* Hero Section */}

        <section className="relative overflow-hidden">
          {/* New Year & Sankranthi Hero Effects: Soaring Kites, New Year Sparkles, Uttarayana Sun & Pongal Pot */}
          <NewYearSankranthiHeroEffect />

          {/* MOBILE VIEW (< sm) */}
          <div className="block sm:hidden relative z-20">
            {/* Top image banner showing full necklace image */}
            <div className="relative w-full aspect-[16/10] overflow-hidden">
              <img
                src="/images/purnima_hero copy.png"
                alt="Purnima Jeweller"
                className="w-full h-full object-cover object-[100%_center] flex justify-center"
              />
            </div>

            {/* Concise text & CTAs below image on mobile */}
            <div className="px-4 py-6 space-y-4 bg-transparent text-white">
              {/* Mobile New Year & Sankranthi Festive Tag */}
              <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[var(--brand-maroon)] via-[#8b1538] to-[var(--brand-maroon)] px-3 py-1 rounded-full border border-[var(--brand-gold-1)]/40 shadow-sm">
                <span className="text-xs">🎆</span>
                <span className="text-[11px] font-semibold text-[var(--brand-gold-1)] tracking-wide">
                  Happy New Year & Sankranthi
                </span>
                <span className="text-xs">🪁</span>
              </div>
              {/* <div className="inline-flex items-center gap-1.5 bg-white/95 px-3 py-1 rounded-full border border-[var(--brand-gold-1)]/40">
                <Award className="w-3.5 h-3.5 text-[var(--brand-gold-1)] shrink-0" />
                <span className="text-[11px] font-semibold text-[var(--brand-maroon)] tracking-wide">
                  BIS Certified • 100% HUID Hallmarked
                </span>
              </div>

              <h1 className="font-serif font-bold text-2xl xs:text-3xl text-[var(--brand-gold-1)] leading-tight">
                Crafted With Love <br />
                <span className="text-white italic font-normal font-poppins">Treasured for Generations</span>
              </h1> */}

              {/* Action Buttons */}
              <div className="flex gap-2.5 pt-1">
                <Link
                  href="/catalogue"
                  className="inline-flex items-center justify-center px-5 py-3 bg-gradient-to-r from-[var(--brand-gold-1)] to-[var(--brand-gold-2)] text-[var(--brand-maroon)] font-bold rounded-xl text-sm shadow-md"
                >
                  Explore Collections
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
                <Link
                  href="/schemes"
                  className="inline-flex items-center justify-center px-5 py-3  text-[var(--brand-maroon)] border border-[var(--brand-maroon)]/30 font-semibold rounded-xl text-sm"
                >
                  <Sparkles className="mr-2 w-4 h-4 text-[var(--brand-maroon)]" />
                  Gold Saving Schemes
                </Link>
              </div>

              {/* Trust Badges */}
              {/* <div className="pt-3 border-t border-white/20 grid grid-cols-3 gap-2 text-white/90">
                <div className="flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-[var(--brand-gold-1)] shrink-0" />
                  <span className="text-[10px] font-medium leading-tight">30+ Years Trust</span>
                </div>
                <div className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-[var(--brand-gold-1)] shrink-0" />
                  <span className="text-[10px] font-medium leading-tight">100% Certified</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-[var(--brand-gold-1)] shrink-0" />
                  <span className="text-[10px] font-medium leading-tight">Easy Gold Plans</span>
                </div>
              </div> */}
            </div>
          </div>

          {/* DESKTOP VIEW (>= sm) */}
          <div className="hidden sm:block relative w-full">
            <div
              className="relative w-full bg-center"
              style={{
                backgroundImage: "url(/images/purnima_hero.png)",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: 'bottom'
              }}
            >
              {/* Rich gradient overlay for desktop text readability */}
              {/* <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand-maroon)]/95 via-[var(--brand-maroon)]/70 to-transparent" /> */}

              <div className="relative mx-auto px-6 lg:px-8 py-16 lg:py-14 max-w-7xl">
                <div className="flex items-center min-h-[540px] lg:min-h-[580px]">
                  <div className="w-full lg:w-3/5 space-y-7 text-white relative z-20">
                    <div className="flex flex-wrap items-center gap-3">
                      {/* Desktop New Year & Sankranthi Tag */}
                      <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[var(--brand-maroon)]/90 via-[#8b1538]/90 to-[var(--brand-maroon)]/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-[var(--brand-gold-1)]/50 shadow-md">
                        <span className="text-base">🎆</span>
                        <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[var(--brand-gold-1)]">
                          Happy New Year & Makar Sankranthi
                        </span>
                        <span className="text-base">🪁</span>
                      </div>

                      {/* Trust Badge */}
                      <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[var(--brand-gold-1)]/40 shadow-sm">
                        <Award className="w-4 h-4 text-[var(--brand-gold-1)] shrink-0" />
                        <span className="text-sm font-semibold text-[var(--brand-maroon)] tracking-wide">
                          BIS Certified • 100% HUID Hallmarked Gold & Diamonds
                        </span>
                      </div>
                    </div>

                    {/* Main Headline */}
                    <div className="space-y-2">
                      <h1 className="font-semibold text-5xl lg:text-6xl text-[var(--brand-gold-1)] leading-[1.18] drop-shadow-md">
                        Crafted With Love <br />
                        {/* <span className="text-white font-serif italic font-normal">Treasured for Generations</span> */}
                      </h1>
                    </div>

                    {/* Full Description on Desktop */}
                    <p className="text-base lg:text-lg text-white/95 leading-relaxed font-light max-w-xl drop-shadow">
                      Welcome the New Year and auspicious Makar Sankranthi harvest with radiant 916 hallmarked gold, timeless traditions, and sparkling prosperity from Purnima Jeweller.
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-row gap-4 pt-1">
                      <Link
                        href="/catalogue"
                        className="inline-flex items-center justify-center px-7 py-4 bg-gradient-to-r from-[var(--brand-gold-1)] to-[var(--brand-gold-2)] text-[var(--brand-maroon)] font-bold rounded-xl shadow-lg hover:shadow-amber-500/25 hover:scale-[1.02] active:scale-95 transition-all group text-base"
                      >
                        Explore Festive Collections
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                      <Link
                        href="/schemes"
                        className="inline-flex items-center justify-center px-7 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold rounded-xl hover:scale-[1.02] active:scale-95 transition-all text-base"
                      >
                        <Sparkles className="mr-2 w-5 h-5 text-[var(--brand-gold-1)]" />
                        Sankranthi Gold Schemes
                      </Link>
                    </div>

                    {/* Key Trust Highlights */}
                    {/* <div className="pt-6 border-t border-white/20 grid grid-cols-3 gap-4 text-white/90">
                      <div className="flex items-center gap-2">
                        <Shield className="w-5 h-5 text-[var(--brand-gold-1)] shrink-0" />
                        <span className="text-xs font-medium leading-tight">30+ Years Trust</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-[var(--brand-gold-1)] shrink-0" />
                        <span className="text-xs font-medium leading-tight">100% Certified</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Heart className="w-5 h-5 text-[var(--brand-gold-1)] shrink-0" />
                        <span className="text-xs font-medium leading-tight">Easy Gold Plans</span>
                      </div>
                    </div> */}
                  </div>
                </div>
              </div>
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
                    alt="Purnima Jeweller heritage"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-5 sm:space-y-6">
                <h2 className="font-semibold text-3xl sm:text-4xl lg:text-5xl text-[var(--brand-maroon)]">
                  Our Story of Excellence
                </h2>
                <p className="text-base sm:text-lg text-black leading-relaxed">
                  For over three decades, Purnima Jeweller has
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
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {schemes.map((scheme: any) => (
                    <div
                      key={scheme.title}
                      className={`rounded-2xl p-5 sm:p-6 shadow-lg transition-all group flex flex-col justify-between ${scheme.isCustom
                          ? "bg-gradient-to-br from-[#1f0b14] via-[#351121] to-[#14060d] text-white border-2 border-amber-400/60 shadow-amber-900/20"
                          : "bg-white border border-[var(--brand-maroon)]/10 hover:shadow-xl"
                        }`}
                    >
                      <div>
                        {scheme.isCustom && (
                          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 text-[var(--brand-maroon)] text-[10px] font-extrabold uppercase tracking-wider mb-3">
                            <Sparkles className="w-3 h-3 text-[var(--brand-maroon)] fill-current" />
                            <span>Invest Any Amount</span>
                          </div>
                        )}
                        <div
                          className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br ${scheme.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md`}
                        >
                          <scheme.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                        </div>
                        <h3 className={`font-semibold text-lg sm:text-xl mb-2 ${scheme.isCustom
                            ? "bg-gradient-to-r from-amber-200 via-yellow-200 to-amber-400 bg-clip-text text-transparent font-bold"
                            : "text-[var(--brand-maroon)]"
                          }`}>
                          {scheme.title}
                        </h3>
                        <p className={`text-sm mb-4 ${scheme.isCustom
                            ? "text-amber-100/80 font-light"
                            : "text-[var(--brand-maroon)]/70"
                          }`}>
                          {scheme.description}
                        </p>
                      </div>
                      <Link
                        href="/schemes"
                        className={`inline-flex items-center font-semibold transition-colors mt-auto ${scheme.isCustom
                            ? "text-amber-300 group-hover:text-amber-100"
                            : "text-[var(--brand-maroon)] group-hover:text-[var(--brand-gold-1)]"
                          }`}
                      >
                        {scheme.isCustom ? "Start Custom Investment" : "View Details"}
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