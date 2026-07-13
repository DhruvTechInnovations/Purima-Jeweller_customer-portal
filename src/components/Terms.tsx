"use client";

export default function Terms() {
  const sections = [
    {
      title: '1. Acceptance of Terms',
      content: 'By accessing and using the Purnima Jewellers website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.',
    },
    {
      title: '2. Use License',
      content: 'Permission is granted to temporarily download one copy of the materials on Purnima Jewellers website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.',
    },
    {
      title: '3. Product Information',
      content: 'All product descriptions, specifications, images, and prices are subject to change without notice. We make every effort to display product colors and images as accurately as possible, but we cannot guarantee that your computer monitor display will be accurate.',
    },
    {
      title: '4. Pricing and Payment',
      content: 'All prices are subject to change. The gold prices displayed are indicative and may vary based on market conditions. Final prices will be confirmed at the time of purchase. We accept various payment methods including credit/debit cards, UPI, and bank transfers.',
    },
    {
      title: '5. Gold Schemes',
      content: 'Gold saving schemes are subject to specific terms and conditions. Members must adhere to the payment schedule. Benefits and bonuses are applicable only upon successful completion of the scheme tenure. Scheme terms may be modified with prior notice to members.',
    },
    {
      title: '6. Certification and Hallmarking',
      content: 'All gold jewellery sold by Purnima Jewellers is BIS hallmarked and comes with proper certification. We guarantee the purity and authenticity of all products sold.',
    },
    {
      title: '7. Privacy and Data Protection',
      content: 'Your personal information is protected according to our Privacy Policy. We collect and use information solely for providing and improving our services. We do not sell or share your personal information with third parties without consent.',
    },
    {
      title: '8. Limitations of Liability',
      content: 'Purnima Jewellers shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service.',
    },
    {
      title: '9. Governing Law',
      content: 'These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.',
    },
    {
      title: '10. Modifications to Terms',
      content: 'Purnima Jewellers reserves the right to revise these terms of service at any time without notice. By using this website, you are agreeing to be bound by the current version of these terms and conditions.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--brand-ivory)] to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-['Playfair_Display'] font-bold text-5xl text-[var(--brand-maroon)] mb-4">
            Terms & Conditions
          </h1>
          <p className="text-lg text-[var(--brand-maroon)]/70">
            Last updated: April 22, 2026
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <p className="text-lg text-[var(--brand-maroon)]/70 leading-relaxed">
            Welcome to Purnima Jewellers. These terms and conditions outline the rules and regulations for the use of our website and services. Please read these terms carefully before using our services.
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
            Questions About Our Terms?
          </h3>
          <p className="text-white/90 mb-6">
            If you have any questions about these Terms & Conditions, please contact us at:
          </p>
          <a
            href="mailto:legal@purnimajewellers.com"
            className="inline-flex items-center text-[var(--brand-gold-1)] font-semibold hover:text-[var(--brand-gold-2)] transition-colors"
          >
            legal@purnimajewellers.com
          </a>
        </div>
      </div>
    </div>
  );
}
