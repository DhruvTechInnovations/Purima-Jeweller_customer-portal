"use client";

import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactMethods = [
    {
      icon: Phone,
      title: 'Call Us',
      description: 'Mon-Sun: 10 AM - 10 PM',
      value: '+91 98765 43210',
      action: 'tel:+919876543210',
      color: 'from-green-400 to-emerald-400',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      description: 'Get instant support',
      value: 'Chat with us',
      action: 'https://wa.me/919876543210',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Mail,
      title: 'Email Us',
      description: 'We reply within 24 hours',
      value: 'contact@purnimajewellers.com',
      action: 'mailto:contact@purnimajewellers.com',
      color: 'from-blue-400 to-indigo-400',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--brand-ivory)] to-white">
      {/* Header */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-semibold text-5xl lg:text-6xl mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-[var(--brand-maroon)]/90 max-w-2xl mx-auto ">
            Have questions? We're here to help. Reach out to us through any of the channels below.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 -mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.action}
                target={method.title === 'WhatsApp' ? '_blank' : undefined}
                rel={method.title === 'WhatsApp' ? 'noopener noreferrer' : undefined}
                className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 group"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <method.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-xl text-[var(--brand-maroon)] mb-2">
                  {method.title}
                </h3>
                <p className="text-sm text-[var(--brand-maroon)]/60 mb-3">
                  {method.description}
                </p>
                <p className="font-semibold text-[var(--brand-maroon)] group-hover:text-[var(--brand-gold-1)] transition-colors">
                  {method.value}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="font-semibold text-4xl text-[var(--brand-maroon)] mb-6">
                Send Us a Message
              </h2>
              <p className="text-lg text-[var(--brand-maroon)]/70 mb-8">
                Fill out the form below and we'll get back to you as soon as possible
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[var(--brand-maroon)] mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3.5 bg-white border border-[var(--brand-maroon)]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] focus:border-transparent transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[var(--brand-maroon)] mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3.5 bg-white border border-[var(--brand-maroon)]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] focus:border-transparent transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[var(--brand-maroon)] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3.5 bg-white border border-[var(--brand-maroon)]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[var(--brand-maroon)] mb-2">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-white border border-[var(--brand-maroon)]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="product">Product Information</option>
                    <option value="scheme">Gold Scheme Inquiry</option>
                    <option value="custom">Custom Design Request</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[var(--brand-maroon)] mb-2">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help you..."
                    rows={6}
                    className="w-full px-4 py-3.5 bg-white border border-[var(--brand-maroon)]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] focus:border-transparent transition-all resize-none"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center group"
                >
                  Send Message
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>

              {/* WhatsApp CTA */}
              <div className="mt-8 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-7 h-7" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-xl mb-1">
                      Need Immediate Help?
                    </h3>
                    <p className="text-white/90 text-sm">
                      Chat with us on WhatsApp for instant support
                    </p>
                  </div>
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-50 transition-colors whitespace-nowrap"
                  >
                    Chat Now
                  </a>
                </div>
              </div>
            </div>

            {/* Store Information */}
            <div className="space-y-8">
              <div>
                <h2 className="font-semibold text-4xl text-[var(--brand-maroon)] mb-6">
                  Visit Our Flagship Store
                </h2>
                <div className="bg-white rounded-2xl p-8 shadow-xl space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--brand-gold-1)] to-[var(--brand-gold-2)] flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-[var(--brand-maroon)]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--brand-maroon)] mb-2">Address</h3>
                      <p className="text-[var(--brand-maroon)]/70">
                        21-6-400 Ghanshi Bazar, Jhula, Near High Court<br />
                        Hyderabad, Telangana, Maharashtra, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-400 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--brand-maroon)] mb-2">Phone</h3>
                      <a href="tel:+919876543210" className="text-[var(--brand-maroon)]/70 hover:text-[var(--brand-maroon)] transition-colors">
                        +91 98765 43210
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--brand-maroon)] mb-2">Email</h3>
                      <a href="mailto:contact@purnimajewellers.com" className="text-[var(--brand-maroon)]/70 hover:text-[var(--brand-maroon)] transition-colors">
                        contact@purnimajewellers.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-red-400 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--brand-maroon)] mb-2">Business Hours</h3>
                      <div className="text-[var(--brand-maroon)]/70 space-y-1">
                        <p>Monday - Sunday: 10:00 AM - 10:00 PM</p>
                        {/* <p>Sunday: 11:00 AM - 6:00 PM</p> */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-xl h-64">
                <div className="w-full h-full bg-gradient-to-br from-[var(--brand-ivory)] to-white flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-[var(--brand-maroon)]/30 mx-auto mb-3" />
                    {/* <p className="text-[var(--brand-maroon)]/60 font-semibold">
                      Interactive map
                    </p> */}
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.8191661426!2d77.25384750471442!3d19.437401703504308!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4dc2560f3f9f1351%3A0x7a1b960c586780c0!2sHyderabad%2C%20Telangana%2C%20India!5e0!3m2!1sen!2sin!4v1678886400000!5m2!1sen!2sin"
                      width="600"
                      height="450"
                      style={{ border: "0" }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
