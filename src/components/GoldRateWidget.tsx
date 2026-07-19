"use client";

import { TrendingUp, TrendingDown, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export default function GoldRateWidget() {
  const { data, isLoading } = useQuery({
    queryKey: ["goldPrice"],
    queryFn: async () => {
      const response = await axios.get("http://localhost:3002/api/gold-price/get-price", { withCredentials: true });
      console.log("response====>", response)
      return response.data;
    },
    retry: 1,
    refetchInterval: 300000
  });

  // Extract the latest price from the response if available
  console.log('price data ', data)
  const priceData = data?.data && Array.isArray(data.data) && data.data.length > 0 ? data.data[0].price : null;

  // Provide fallback prices if the API fails or is loading
  const current24KPrice = priceData ? `₹${Number(priceData).toLocaleString('en-IN')}` : "₹13,850";
  const current22KPrice = priceData ? `₹${Math.floor(priceData * (22 / 24)).toLocaleString('en-IN')}` : "₹11,280";

  const rates = [
    {
      type: "24K Gold",
      rate: isLoading ? "Loading..." : current24KPrice,
      change: "+₹45",
      trend: "up",
    },
    {
      type: "22K Gold",
      rate: isLoading ? "Loading..." : current22KPrice,
      change: "+₹42",
      trend: "up",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-[var(--brand-maroon)]/10 overflow-hidden">
      <div className="bg-gradient-to-r from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 px-6 py-4">
        <h3 className="font-['Playfair_Display'] font-semibold text-xl text-white">
          Live Gold Rates
        </h3>
        <p className="text-white/80 text-sm mt-1">
          Per 1 gram • Updated today
        </p>
      </div>
      <div className="p-6 space-y-4">
        {rates.map((item) => (
          <div
            key={item.type}
            className="flex items-center justify-between p-4 rounded-xl bg-[var(--brand-ivory)]/50 border border-[var(--brand-gold-1)]/20"
          >
            <div>
              <p className="font-semibold text-[var(--brand-maroon)]">
                {item.type}
              </p>
              <p className="text-2xl font-bold text-[var(--brand-maroon)] mt-1">
                {item.rate}
              </p>
            </div>
            <div
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg ${item.trend === "up"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
                }`}
            >
              {item.trend === "up" ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span className="font-semibold text-sm">
                {item.change}
              </span>
            </div>
          </div>
        ))}
        <p className="text-xs text-center text-[var(--brand-maroon)]/60 mt-4">
          Rates are indicative and subject to change
        </p>
      </div>
    </div>
  );
}