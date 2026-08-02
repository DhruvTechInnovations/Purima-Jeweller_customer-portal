"use client";

import {
  Award,
  Users,
  Target,
  Heart,
  Shield,
  TrendingUp,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export default function About() {
  const milestones = [
    { year: "1998", event: "Started as a CraftsMan" },
    { year: "2010", event: "Started Business B2B" },
    { year: "2026", event: "Launched B2C Business" },
  ];

  const values = [
    {
      icon: Shield,
      title: "Trust & Transparency",
      description:
        "Every piece is BIS hallmarked with complete certification and transparent pricing",
      color: "from-blue-400 to-indigo-400",
    },
    {
      icon: Award,
      title: "Quality Craftsmanship",
      description:
        "Master artisans with decades of experience craft each piece to perfection",
      color:
        "from-[var(--brand-gold-1)] to-[var(--brand-gold-2)]",
    },
    {
      icon: Heart,
      title: "Customer First",
      description:
        "Your satisfaction and happiness is at the heart of everything we do",
      color: "from-pink-400 to-rose-400",
    },
    {
      icon: TrendingUp,
      title: "Innovation",
      description:
        "Blending traditional craftsmanship with modern fintech solutions",
      color: "from-green-400 to-emerald-400",
    },
  ];

  const team = [
    {
      name: "Mr. Sonai Ghosh",
      role: "Founder",
      image: "/images/purnima_founder.jpeg",
    },
  ];

  return (
    <div className="min-h-screen to-white">
      {/* Hero Section */}
      <section className="relative py-10 overflow-hidden">
        {/* <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')]"></div>
        </div> */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-semibold text-5xl lg:text-7xl mb-4">
            Our Story
          </h1>
          <p className="text-xl lg:text-2xl text-[var(--brand-maroon)] max-w-3xl mx-auto">
            Three decades of excellence, trust, and timeless
            elegance
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="relative">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* <div className="text-center mb-10">
                  <h2 className="  font-bold text-4xl lg:text-5xl text-[var(--brand-maroon)] mb-4">
                    Know About Our Founder
                  </h2>
                  <p className="text-xl text-black">
                    The visionary behind Purnima Jewellers
                  </p>
                </div> */}
                <div>
                  <div className="grid md:grid-cols-[200px_1fr] gap-2 max-w-5xl mx-auto">
                    {team.map((member, index) => (
                      <div key={index} className="text-center group flex flex-col items-center">
                        <div className="relative mb-6 w-50 h-56">
                          <div className="w-full h-full rounded-2xl overflow-hidden shadow-xl group-hover:shadow-2xl transition-al">
                            <ImageWithFallback
                              src={member.image}
                              alt={member.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[var(--brand-gold-1)] px-4 py-2 rounded-lg shadow-lg">
                            <Users className="w-5 h-5 text-[var(--brand-maroon)]" />
                          </div>
                        </div>
                        <h3 className="  font-semibold text-2xl text-black mb-1">
                          {member.name}
                        </h3>
                        <p className="text-black font-medium">
                          {member.role}
                        </p>
                      </div>
                    ))}
                    <div className="rounded-2xl bg-white p-8 shadow-xl border border-[#D4AF37]/20">
                      <h2 className="text-3xl font-serif font-bold text-[#681f31] mb-8">
                        Founder's Journey
                      </h2>

                      <div className="space-y-6 border-l-2 border-[#D4AF37] pl-6">
                        <div>
                          <h3 className="font-bold text-xl text-[#681f31]">1998</h3>
                          <p className="text-black">
                            Began the journey as an individual jewellery craftsman.
                          </p>
                        </div>

                        <div>
                          <h3 className="font-bold text-xl text-[#681f31]">2010</h3>
                          <p className="text-black">
                            Entered the B2B market, creating trusted designs for jewellery retailers.
                          </p>
                        </div>

                        <div>
                          <h3 className="font-bold text-xl text-[#681f31]">2026</h3>
                          <p className="text-black">
                            Founded <span className="font-semibold">Purnima Jeweller</span> to bring
                            exceptional craftsmanship directly to customers with honest pricing.
                          </p>
                        </div>

                        {/* <p className="italic text-[#681f31] font-medium pt-2">
                          "Purnima Jeweller is not complete without your happiness."
                        </p> */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-[var(--brand-gold-1)]/20 rounded-full blur-3xl -z-10"></div>
            </div>
            <div className="space-y-2">
              {/* <h2 className="  font-bold text-4xl lg:text-5xl text-[var(--brand-maroon)] leading-tight">
                Legacy of Trust Since 1998
              </h2> */}
              <p className="text-lg text-black leading-relaxed">
                What began as a passion for jewellery craftsmanship has shaped Purnima Jeweller into the trusted name it is today. With a legacy spanning over three decades, our journey has been built on dedication, precision, and an unwavering commitment to creating jewellery that celebrates life's most cherished moments.
              </p>
              {/* <p className="text-lg text-black leading-relaxed">
                From handcrafted designs rooted in traditional artistry to embracing modern innovation, every piece we create reflects our promise of exceptional quality, purity, and authenticity. The trust our customers place in us has been the foundation of our growth and the inspiration behind every milestone we achieve.
              </p> */}
              <p className="text-lg text-black leading-relaxed">
                Today, Purnima Jeweller proudly continues its legacy by blending timeless craftsmanship with innovative digital solutions, making gold ownership and savings more accessible, transparent, and rewarding for every family. As we look to the future, we remain committed to preserving the values that have defined us for more than three decades while continuing to craft memories that last a lifetime.
              </p>

              <p className="italic text-[#681f31] font-medium mt-20">
                "Purnima Jeweller is not complete without your happiness."
              </p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        {/* <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-bold text-4xl lg:text-5xl text-[var(--brand-maroon)] mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-[var(--brand-maroon)]/70">
              Key milestones in our story
            </p>
          </div>
          <div className="flex justify-center">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[200px_200px_200px] justify-center gap-2 ">
              {milestones.map((milestone, index) => (
                <div key={index} className="text-center group">
                  <div className="w-20 h-20 bg-gradient-to-br from-[var(--brand-maroon)] to-[var(--brand-maroon)]/80 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg">
                    <span className="  font-bold text-xl text-[var(--brand-gold-1)]">
                      {milestone.year}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--brand-maroon)]/70 font-medium">
                    {milestone.event}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}

        {/* Values */}
        {/* <section className="py-10 bg-[var(--brand-ivory)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="  font-bold text-4xl lg:text-5xl text-[var(--brand-maroon)] mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-[var(--brand-maroon)]/70 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all group"
              >
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="  font-semibold text-xl text-[var(--brand-maroon)] mb-3">
                  {value.title}
                </h3>
                <p className="text-[var(--brand-maroon)]/70">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

        {/* Leadership Team */}

        {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="  font-bold text-4xl lg:text-5xl text-[var(--brand-maroon)] mb-4">
              Know About Our Founder
            </h2>
            <p className="text-xl text-black">
              The visionary behind Purnima Jewellers
            </p>
          </div>
          <div>
            <div className="grid md:grid-cols-[200px_1fr] gap-2 max-w-5xl mx-auto">
              {team.map((member, index) => (
                <div key={index} className="text-center group flex flex-col items-center">
                  <div className="relative mb-6 w-50 h-56">
                    <div className="w-full h-full rounded-2xl overflow-hidden shadow-xl group-hover:shadow-2xl transition-al">
                      <ImageWithFallback
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[var(--brand-gold-1)] px-4 py-2 rounded-lg shadow-lg">
                      <Users className="w-5 h-5 text-[var(--brand-maroon)]" />
                    </div>
                  </div>
                  <h3 className="  font-semibold text-2xl text-black mb-1">
                    {member.name}
                  </h3>
                  <p className="text-black font-medium">
                    {member.role}
                  </p>
                </div>
              ))}
              <div className="rounded-2xl bg-white p-8 shadow-xl border border-[#D4AF37]/20">
                <h2 className="text-3xl font-serif font-bold text-[#681f31] mb-8">
                  Founder's Journey
                </h2>

                <div className="space-y-6 border-l-2 border-[#D4AF37] pl-6">
                  <div>
                    <h3 className="font-bold text-xl text-[#681f31]">1998</h3>
                    <p className="text-black">
                      Began the journey as an individual jewellery craftsman.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-xl text-[#681f31]">2010</h3>
                    <p className="text-black">
                      Entered the B2B market, creating trusted designs for jewellery retailers.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-xl text-[#681f31]">2026</h3>
                    <p className="text-black">
                      Founded <span className="font-semibold">Purnima Jeweller</span> to bring
                      exceptional craftsmanship directly to customers with honest pricing.
                    </p>
                  </div>

                  <p className="italic text-[#681f31] font-medium pt-2">
                    "Purnima Jeweller is not complete without your happiness."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div> */}
      </section>

      {/* CTA Section */}
      {/* <section className="py-20 bg-gradient-to-br from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="  font-bold text-4xl lg:text-5xl mb-6">
            Be Part of Our Story
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Visit our showrooms and experience the Purnima
            Jewellers difference
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/stores"
              className="inline-flex items-center justify-center px-8 py-4 bg-[var(--brand-gold-1)] hover:bg-[var(--brand-gold-2)] text-[var(--brand-maroon)] rounded-xl font-semibold transition-all"
            >
              Find a Store
            </a>
            <a
              href="/catalogue"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white text-white rounded-xl font-semibold transition-all"
            >
              View Collections
            </a>
          </div>
        </div>
      </section> */}
    </div>
  );
}