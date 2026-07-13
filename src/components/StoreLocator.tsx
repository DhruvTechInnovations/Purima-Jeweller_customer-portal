"use client";

import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  Search,
} from "lucide-react";
import { useState } from "react";

export default function StoreLocator() {
  const [searchQuery, setSearchQuery] = useState("");

  const stores = [
    {
      id: 1,
      name: "Purnima Jewellers - Kothapet (Flagship)",
      address:
        "123, Kothapet Main Road, Kothapet, Hyderabad - 500035",
      phone: "+91 98765 43210",
      hours:
        "Mon-Sat: 10:00 AM - 8:00 PM, Sun: 11:00 AM - 6:00 PM",
      distance: "2.3 km",
      featured: true,
    },
    {
      id: 2,
      name: "Purnima Jewellers - Banjara Hills",
      address:
        "123, Road No. 12, Banjara Hills, Hyderabad - 500034",
      phone: "+91 98765 43211",
      hours: "Mon-Sat: 10:00 AM - 8:00 PM, Sun: Closed",
      distance: "5.7 km",
      featured: false,
    },
    {
      id: 3,
      name: "Purnima Jewellers - Andheri",
      address: "789 SV Road, Andheri East, Mumbai - 400069",
      phone: "+91 98765 43212",
      hours:
        "Mon-Sat: 10:00 AM - 8:00 PM, Sun: 11:00 AM - 6:00 PM",
      distance: "8.2 km",
      featured: false,
    },
    {
      id: 4,
      name: "Purnima Jewellers - Thane",
      address: "321 Gokhale Road, Thane West, Thane - 400602",
      phone: "+91 98765 43213",
      hours:
        "Mon-Sat: 10:00 AM - 8:00 PM, Sun: 11:00 AM - 6:00 PM",
      distance: "12.5 km",
      featured: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--brand-ivory)]">
      {/* Header */}
      <section className="bg-gradient-to-br from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-bold text-4xl lg:text-5xl mb-6">
              Find a Store Near You
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Visit our showrooms to experience our collections
              in person and get expert guidance
            </p>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-[var(--brand-maroon)]/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter your location or PIN code"
                className="w-full pl-16 pr-6 py-5 bg-white text-[var(--brand-maroon)] rounded-2xl focus:outline-none focus:ring-4 focus:ring-[var(--brand-gold-1)]/50 text-lg"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-3 bg-[var(--brand-maroon)] text-white rounded-xl font-semibold hover:bg-[var(--brand-maroon)]/90 transition-colors">
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Map and Store List */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Map Placeholder */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden h-[600px] sticky top-24">
              <div className="w-full h-full bg-gradient-to-br from-[var(--brand-ivory)] to-white flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-[var(--brand-maroon)]/30 mx-auto mb-4" />
                  <p className="text-[var(--brand-maroon)]/60 font-semibold">
                    Interactive map will be displayed here
                  </p>
                  <p className="text-[var(--brand-maroon)]/40 text-sm mt-2">
                    Google Maps Integration
                  </p>
                </div>
              </div>
            </div>

            {/* Store List */}
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-3xl text-[var(--brand-maroon)]">
                  {stores.length} Stores Found
                </h2>
                <button className="flex items-center space-x-2 text-[var(--brand-maroon)] font-semibold hover:text-[var(--brand-gold-1)] transition-colors">
                  <Navigation className="w-5 h-5" />
                  <span>Use My Location</span>
                </button>
              </div>

              {stores.map((store) => (
                <div
                  key={store.id}
                  className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all ${
                    store.featured
                      ? "ring-2 ring-[var(--brand-gold-1)]"
                      : ""
                  }`}
                >
                  {store.featured && (
                    <div className="inline-flex items-center bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] px-3 py-1 rounded-full text-sm font-semibold mb-3">
                      Flagship Store
                    </div>
                  )}
                  <h3 className="font-semibold text-2xl text-[var(--brand-maroon)] mb-4">
                    {store.name}
                  </h3>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-[var(--brand-maroon)]/60 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-[var(--brand-maroon)]/80">
                          {store.address}
                        </p>
                        <p className="text-sm text-[var(--brand-gold-1)] font-semibold mt-1">
                          {store.distance} away
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-[var(--brand-maroon)]/60 flex-shrink-0" />
                      <a
                        href={`tel:${store.phone}`}
                        className="text-[var(--brand-maroon)]/80 hover:text-[var(--brand-maroon)] transition-colors"
                      >
                        {store.phone}
                      </a>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Clock className="w-5 h-5 text-[var(--brand-maroon)]/60 mt-1 flex-shrink-0" />
                      <p className="text-[var(--brand-maroon)]/80">
                        {store.hours}
                      </p>
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <button className="flex-1 bg-[var(--brand-maroon)] text-white py-3 rounded-xl font-semibold hover:bg-[var(--brand-maroon)]/90 transition-colors">
                      Get Directions
                    </button>
                    <a
                      href={`tel:${store.phone}`}
                      className="flex items-center justify-center px-6 py-3 border-2 border-[var(--brand-gold-1)] text-[var(--brand-maroon)] rounded-xl font-semibold hover:bg-[var(--brand-gold-1)]/10 transition-all"
                    >
                      <Phone className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}