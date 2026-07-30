"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Compass, Home, PhoneCall, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="relative min-h-[75vh] flex items-center justify-center bg-gradient-to-b from-white via-[var(--brand-ivory)]/10 to-white px-4 py-16 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--brand-gold-1)]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--brand-maroon)]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-2xl w-full text-center z-10">
        {/* Floating Ring/Jewel SVG Animation */}
        <div className="flex justify-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            {/* Sparkles */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 text-[var(--brand-gold-1)]"
            >
              <Sparkles className="w-8 h-8 fill-[var(--brand-gold-1)]" />
            </motion.div>

            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-2 -left-6 text-[var(--brand-gold-2)]"
            >
              <Sparkles className="w-5 h-5 fill-[var(--brand-gold-2)]" />
            </motion.div>

            {/* Glowing Jewelry Ring Outline */}
            <svg
              className="w-32 h-32 text-[var(--brand-gold-1)] drop-shadow-[0_0_15px_rgba(239,203,77,0.4)]"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Diamond Top */}
              <motion.path
                d="M50 15L62 30H38L50 15Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={{
                  strokeDasharray: ["0, 100", "100, 0"],
                }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
              <motion.path
                d="M50 15L54 30H46L50 15Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Ring Band */}
              <motion.circle
                cx="50"
                cy="58"
                r="25"
                stroke="currentColor"
                strokeWidth="2.5"
                animate={{
                  rotate: 360,
                }}
                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                style={{ originX: "50px", originY: "58px" }}
              />
              {/* Highlights */}
              <circle cx="50" cy="15" r="2" fill="white" />
            </svg>
          </motion.div>
        </div>

        {/* 404 Text */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-8xl md:text-9xl font-extralight tracking-widest text-[var(--brand-maroon)] mb-2 relative select-none"
        >
          4
          <span className="text-[var(--brand-gold-1)] font-light inline-block transform hover:rotate-12 transition-transform duration-300">
            0
          </span>
          4
        </motion.h1>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-2xl md:text-3xl font-medium text-[var(--brand-maroon)] tracking-wide mb-4"
        >
          A Jewel Has Gone Astray
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-[var(--muted-foreground)] text-base md:text-lg max-w-md mx-auto mb-10 leading-relaxed font-light"
        >
          The showcase page you are looking for has been misplaced. Let us guide you back to our timeless collections.
        </motion.p>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in"
        >
          <Button asChild variant="default" size="lg" className="w-full sm:w-auto bg-[var(--brand-maroon)] text-white hover:bg-[var(--brand-maroon)]/90 border border-transparent shadow-md hover:shadow-lg transition-all duration-300 rounded-full px-8 cursor-pointer">
            <Link href="/" className="flex items-center gap-2">
              <Home className="w-4 h-4" />
              Return Home
            </Link>
          </Button>

          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto border-[var(--brand-maroon)] text-[var(--brand-maroon)] hover:bg-[var(--brand-ivory)]/40 hover:text-[var(--brand-maroon)] transition-all duration-300 rounded-full px-8 cursor-pointer">
            <Link href="/catalogue" className="flex items-center gap-2">
              <Compass className="w-4 h-4" />
              Explore Catalogue
            </Link>
          </Button>
        </motion.div>

        {/* Secondary Links / Concierge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 text-sm text-[var(--muted-foreground)] flex items-center justify-center gap-6"
        >
          <Link href="/schemes" className="hover:text-[var(--brand-maroon)] transition-colors underline underline-offset-4 decoration-[var(--brand-gold-1)]/50">
            Gold Schemes
          </Link>
          <span className="w-1.5 h-1.5 bg-[var(--brand-gold-1)] rounded-full" />
          <Link href="/contact" className="hover:text-[var(--brand-maroon)] transition-colors flex items-center gap-1.5">
            <PhoneCall className="w-3.5 h-3.5" />
            Contact Concierge
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
