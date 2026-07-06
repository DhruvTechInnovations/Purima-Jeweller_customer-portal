import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Smartphone,
} from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: "About Us", path: "/about" },
    { name: "Our Collections", path: "/catalogue" },
    { name: "Gold Schemes", path: "/schemes" },
    { name: "Store Locator", path: "/stores" },
    { name: "Blog & Tips", path: "/blog" },
  ];

  const policies = [
    { name: "Terms & Conditions", path: "/terms" },
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Refund Policy", path: "/refund" },
    { name: "Shipping Policy", path: "/shipping" },
  ];

  const socialLinks = [
    { icon: Facebook, url: "#", label: "Facebook" },
    { icon: Instagram, url: "#", label: "Instagram" },
    { icon: Twitter, url: "#", label: "Twitter" },
    { icon: Youtube, url: "#", label: "YouTube" },
  ];

  return (
    <footer className="bg-gradient-to-br from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg">
                <span className="font-['Playfair_Display'] font-bold text-xl text-[var(--brand-maroon)]">
                  <img
                    src="https://jplawsuvidha.com/Purnima%20Jewellers 3.png"
                    alt="pj"
                    width="70px"
                  ></img>
                </span>
              </div>
              <span className="font-semibold text-xl">
                Purnima Jeweller
              </span>
            </div>
            <p className="text-white/80 leading-relaxed mb-6">
              Crafting timeless elegance with trusted quality
              since generations. Your journey to beautiful
              jewellery starts here.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[var(--brand-gold-1)] flex items-center justify-center transition-all group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-white group-hover:text-[var(--brand-maroon)] transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-[var(--brand-gold-1)]">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/80 hover:text-[var(--brand-gold-1)] transition-colors inline-flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-[var(--brand-gold-1)] mr-0 group-hover:mr-2 transition-all"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-[var(--brand-gold-1)]">
              Policies
            </h3>
            <ul className="space-y-3">
              {policies.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/80 hover:text-[var(--brand-gold-1)] transition-colors inline-flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-[var(--brand-gold-1)] mr-0 group-hover:mr-2 transition-all"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & App */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-[var(--brand-gold-1)]">
              Get In Touch
            </h3>
            <ul className="space-y-4 mb-6">
              <li className="flex items-start space-x-3 text-white/80">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>Hyderabad,Telangana - 500070</span>
              </li>
              <li className="flex items-center space-x-3 text-white/80">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="hover:text-[var(--brand-gold-1)] transition-colors"
                >
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center space-x-3 text-white/80">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a
                  href="mailto:contact@purnimajewellers.com"
                  className="hover:text-[var(--brand-gold-1)] transition-colors"
                >
                  contact@purnimajewellers.com
                </a>
              </li>
            </ul>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm border border-white/20">
              <div className="flex items-center space-x-3 mb-3">
                <Smartphone className="w-6 h-6 text-[var(--brand-gold-1)]" />
                <span className="font-semibold">
                  Download Our App
                </span>
              </div>
              <button className="w-full bg-[var(--brand-gold-1)] hover:bg-[var(--brand-gold-2)] text-[var(--brand-maroon)] rounded-lg px-4 py-2.5 font-semibold transition-colors">
                Get the App
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-white/60 text-sm text-poppins">
            © 2026 Purnima Jeweller. All rights reserved.|
            Powered by DhruvTech Innovations | Crafted with love
            in India
          </p>
          <p className="text-white/60 text-sm">
            BIS Hallmarked Jewellery | 100% Certified
          </p>
        </div>
      </div>
    </footer>
  );
}