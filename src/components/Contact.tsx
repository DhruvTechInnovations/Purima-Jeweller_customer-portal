"use client";

import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import WhatsAppIcon from "./Whatsapp";

export default function Contact() {
  const contactMethods = [
    {
      icon: Phone,
      title: "Call Us",
      description: "Mon-Sun: 11 AM - 10 PM",
      value: "+91 9849760254",
      action: "tel:+919849760254",
      color: "from-green-400 to-emerald-400",
    },
    {
      icon: WhatsAppIcon,
      title: "WhatsApp",
      description: "Get instant support",
      value: "Chat with us",
      action: "https://wa.me/919533942594?text=Hi%20Purnima%20Jeweller",
      color: "from-green-500 to-green-600",
    },
    {
      icon: Mail,
      title: "Email Us",
      description: "We reply within 24 hours",
      value: "contact@purnimajeweller.com",
      action: "mailto:contact@purnimajeweller.com",
      color: "from-blue-400 to-indigo-400",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Header */}
      <section className="py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-semibold text-3xl xs:text-4xl sm:text-5xl lg:text-6xl mb-4 sm:mb-6 text-[var(--brand-maroon)]">
            Get in Touch
          </h1>
          <p className="text-base sm:text-xl text-[var(--brand-maroon)]/90 max-w-2xl mx-auto">
            Have questions? We're here to help. Reach out to us through any of the channels below.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-10 sm:py-16 -mt-6 sm:-mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.action}
                target={method.title === "WhatsApp" ? "_blank" : undefined}
                rel={method.title === "WhatsApp" ? "noopener noreferrer" : undefined}
                className="bg-white rounded-2xl p-5 sm:p-6 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 group min-w-0"
              >
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform shrink-0`}
                >
                  <method.icon className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <h3 className="font-semibold text-lg sm:text-xl text-[var(--brand-maroon)] mb-1.5 sm:mb-2">
                  {method.title}
                </h3>
                <p className="text-sm text-[var(--brand-maroon)]/60 mb-2 sm:mb-3">
                  {method.description}
                </p>
                <p className="font-semibold text-sm sm:text-base text-[var(--brand-maroon)] group-hover:text-[var(--brand-gold-1)] transition-colors break-words">
                  {method.value}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Store Info & Map */}
      <section className="py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Store Information */}
            <div>
              <h2 className="font-semibold text-2xl sm:text-3xl lg:text-4xl text-[var(--brand-maroon)] mb-4 sm:mb-6">
                Visit Our Store
              </h2>
              <div className="bg-white rounded-2xl p-5 sm:p-8 shadow-xl space-y-5 sm:space-y-6">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[var(--brand-gold-1)] to-[var(--brand-gold-2)] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--brand-maroon)]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-[var(--brand-maroon)] mb-1.5 sm:mb-2">Address</h3>
                    <p className="text-sm sm:text-base text-[var(--brand-maroon)]/70">
                      21-6-400 Ghanshi Bazar, Jhula, Near High Court
                      <br />
                      Hyderabad, Telangana, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-400 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-[var(--brand-maroon)] mb-1.5 sm:mb-2">Phone</h3>
                    <a
                      href="tel:+919849760254"
                      className="text-sm sm:text-base text-[var(--brand-maroon)]/70 hover:text-[var(--brand-maroon)] transition-colors"
                    >
                      +91 9849760254
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-[var(--brand-maroon)] mb-1.5 sm:mb-2">Email</h3>
                    <a
                      href="mailto:contact@purnimajeweller.com"
                      className="text-sm sm:text-base text-[var(--brand-maroon)]/70 hover:text-[var(--brand-maroon)] transition-colors break-all"
                    >
                      contact@purnimajeweller.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-orange-400 to-red-400 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-[var(--brand-maroon)] mb-1.5 sm:mb-2">Business Hours</h3>
                    <div className="text-sm sm:text-base text-[var(--brand-maroon)]/70 space-y-1">
                      <p>Monday - Sunday: 11:00 AM - 10:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl h-64 sm:h-80 md:h-full min-h-[260px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.8191661426!2d77.25384750471442!3d19.437401703504308!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4dc2560f3f9f1351%3A0x7a1b960c586780c0!2sHyderabad%2C%20Telangana%2C%20India!5e0!3m2!1sen!2sin!4v1678886400000!5m2!1sen!2sin"
                className="w-full h-full block border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Store location"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}