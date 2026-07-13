"use client";

export default function Privacy() {
  const sections = [
    {
      title: '1. Information We Collect',
      content: 'We collect information that you provide directly to us, including name, email address, phone number, shipping address, and payment information. We also automatically collect certain information about your device when you use our services, including IP address, browser type, and usage data.',
    },
    {
      title: '2. How We Use Your Information',
      content: 'We use the information we collect to process your orders, communicate with you, improve our services, personalize your experience, send marketing communications (with your consent), and comply with legal obligations.',
    },
    {
      title: '3. Information Sharing',
      content: 'We do not sell your personal information. We may share your information with service providers who assist us in operating our website and conducting our business, payment processors for transaction processing, and law enforcement when required by law.',
    },
    {
      title: '4. Data Security',
      content: 'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.',
    },
    {
      title: '5. Cookies and Tracking',
      content: 'We use cookies and similar tracking technologies to track activity on our website and store certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.',
    },
    {
      title: '6. Your Rights',
      content: 'You have the right to access, update, or delete your personal information. You can also object to processing, request data portability, and withdraw consent at any time. To exercise these rights, please contact us using the information provided below.',
    },
    {
      title: '7. Third-Party Links',
      content: 'Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to read their privacy policies before providing any information.',
    },
    {
      title: '8. Children\'s Privacy',
      content: 'Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you become aware that a child has provided us with personal information, please contact us.',
    },
    {
      title: '9. International Data Transfers',
      content: 'Your information may be transferred to and maintained on servers located outside of your state, province, or country. We will take appropriate measures to ensure your data is treated securely and in accordance with this privacy policy.',
    },
    {
      title: '10. Changes to Privacy Policy',
      content: 'We may update our privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last updated" date.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--brand-ivory)] to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-['Playfair_Display'] font-bold text-5xl text-[var(--brand-maroon)] mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg text-[var(--brand-maroon)]/70">
            Last updated: April 22, 2026
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <p className="text-lg text-[var(--brand-maroon)]/70 leading-relaxed mb-4">
            At Purnima Jewellers, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
          </p>
          <p className="text-lg text-[var(--brand-maroon)]/70 leading-relaxed">
            By using our services, you agree to the collection and use of information in accordance with this policy.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          {sections.map((section, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="font-['Playfair_Display'] font-semibold text-2xl text-[var(--brand-maroon)] mb-4">
                {section.title}
              </h2>
              <p className="text-[var(--brand-maroon)]/70 leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div className="mt-12 bg-gradient-to-r from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 rounded-2xl p-8 text-white">
          <h3 className="font-['Playfair_Display'] font-semibold text-2xl mb-3">
            Contact Us About Privacy
          </h3>
          <p className="text-white/90 mb-6">
            If you have any questions or concerns about our privacy practices, please contact our Data Protection Officer:
          </p>
          <div className="space-y-2">
            <p className="text-white/90">Email: <a href="mailto:privacy@purnimajewellers.com" className="text-[var(--brand-gold-1)] font-semibold hover:text-[var(--brand-gold-2)] transition-colors">privacy@purnimajewellers.com</a></p>
            <p className="text-white/90">Phone: <a href="tel:+919876543210" className="text-[var(--brand-gold-1)] font-semibold hover:text-[var(--brand-gold-2)] transition-colors">+91 98765 43210</a></p>
          </div>
        </div>
      </div>
    </div>
  );
}
