"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { X, Sparkles, TrendingUp, Percent, Truck, Rocket, Sparkle } from "lucide-react";

export default function Banner() {
  const [isVisible, setIsVisible] = useState(true);

  // Fetch real-time gold rates using react-query
  const { data: goldData } = useQuery({
    queryKey: ["gold-price-banner"],
    queryFn: async () => {
      const res = await axios.get("https://backend.purnimajeweller.com/api/v1/live", {
        withCredentials: true,
      });
      return res.data;
    },
    refetchInterval: 300000, // 5 minutes
    retry: 2,
  });

  if (!isVisible) return null;

  // Extract gold rate values safely
  console.log(goldData?.data)
  const goldPrice24K1 = goldData?.data?.gold_24k;
  console.log("goldPrice24K1", typeof (goldPrice24K1))
  const goldPrice24K = Math.round(goldPrice24K1).toLocaleString('en-In')
  console.log("goldPrice24K", typeof (goldPrice24K))
  const goldPrice22K = Number(goldData?.data?.gold_22k).toLocaleString('en-In')
  const goldPrice18K = Number(goldData?.data?.gold_18k).toLocaleString('en-In')
  const silverPrice = Number(goldData?.data?.silver)

  // Create announcement items for the scrolling ticker
  const announcements = [
    {
      icon: <TrendingUp className="w-4 h-4 text-[var(--brand-gold-1)] animate-pulse" />,
      text: goldPrice24K
        ? `Live Gold Rates Today - 24K: ₹${goldPrice24K}/gm | 22K: ₹${goldPrice22K}/gm | 18K: ₹${goldPrice18K}/gm | Silver: ₹${silverPrice}/10gm`
        : "Loading Live Gold Rates...",
    },
    // {
    //   icon: <Percent className="w-4 h-4 text-[var(--brand-gold-1)]" />,
    //   text: "Festive Special: Up to 25% OFF on making charges! Code: PURNIMA25",
    // },
    // {
    //   icon: <Truck className="w-4 h-4 text-[var(--brand-gold-1)]" />,
    //   text: "Free Insured Home Delivery & Transit Insurance across India",
    // },
    {
      icon: <span className="text-sm">🪁</span>,
      text: "Happy New Year 2027 & Makar Sankranthi Mahotsav: Handcrafted 916 Hallmarked Gold & Diamond Jewellery | Special Festive Making Charges & Gold Saving Schemes!",
    },
    {
      icon: <Sparkles className="w-4 h-4 text-[var(--brand-gold-1)]" />,
      text: "All Jewellery is 100% BIS Hallmarked & HUID Certified",
    },
  ];

  // Repeat items to ensure seamless loop
  const tickerItems = [...announcements, ...announcements, ...announcements, ...announcements];

  return (
    <div className="sticky top-0 w-full bg-gradient-to-r from-[var(--brand-maroon)] via-[#7d1c37] to-[var(--brand-maroon)] text-white text-xs sm:text-sm py-2.5 px-4 overflow-hidden border-b border-[var(--brand-gold-1)]/20 shadow-md transition-all duration-300 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Empty space/spacer on left for balance on desktop */}
        <div className="w-6 hidden md:block" />

        {/* Ticker Container */}
        <div className="flex-1 overflow-hidden mx-4">
          <div className="animate-marquee flex items-center whitespace-nowrap gap-12 select-none">
            {tickerItems.map((item, index) => (
              <div key={index} className="flex items-center space-x-2 font-medium text-white/90">
                {item.icon}
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dismiss Button */}
        {/* <button
          onClick={() => setIsVisible(false)}
          className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-1 focus:ring-[var(--brand-gold-1)]/50"
          aria-label="Dismiss Banner"
        >
          <X className="w-4 h-4" />
        </button> */}
      </div>
    </div>
  );
}
