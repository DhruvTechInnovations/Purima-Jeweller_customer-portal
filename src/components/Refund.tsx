"use client";

export default function Refund() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--brand-ivory)] to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-['Playfair_Display'] font-bold text-5xl text-[var(--brand-maroon)] mb-4">
            Refund & Exchange Policy
          </h1>
          <p className="text-lg text-[var(--brand-maroon)]/70">
            Last updated: April 22, 2026
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <p className="text-lg text-[var(--brand-maroon)]/70 leading-relaxed">
            At Purnima Jewellers, customer satisfaction is our top priority. We stand behind the quality of our products and offer a comprehensive refund and exchange policy to ensure your complete satisfaction.
          </p>
        </div>

        {/* Exchange Policy */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-6">
          <h2 className="font-['Playfair_Display'] font-semibold text-2xl text-[var(--brand-maroon)] mb-4">
            Exchange Policy
          </h2>
          <div className="space-y-4 text-[var(--brand-maroon)]/70">
            <p className="leading-relaxed">
              <strong className="text-[var(--brand-maroon)]">30-Day Exchange Window:</strong> Products can be exchanged within 30 days of purchase with the original invoice and in unworn condition.
            </p>
            <p className="leading-relaxed">
              <strong className="text-[var(--brand-maroon)]">Lifetime Exchange:</strong> We offer lifetime exchange on gold jewellery. The current gold rate and making charges will apply at the time of exchange.
            </p>
            <p className="leading-relaxed">
              <strong className="text-[var(--brand-maroon)]">Conditions:</strong> Items must be in original condition with all tags, certificates, and packaging. Diamond and gemstone settings must be intact.
            </p>
          </div>
        </div>

        {/* Refund Policy */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-6">
          <h2 className="font-['Playfair_Display'] font-semibold text-2xl text-[var(--brand-maroon)] mb-4">
            Refund Policy
          </h2>
          <div className="space-y-4 text-[var(--brand-maroon)]/70">
            <p className="leading-relaxed">
              <strong className="text-[var(--brand-maroon)]">7-Day Money Back:</strong> Full refund available within 7 days of purchase for unworn items in original condition.
            </p>
            <p className="leading-relaxed">
              <strong className="text-[var(--brand-maroon)]">Refund Process:</strong> Refunds will be processed to the original payment method within 7-10 business days after receiving and inspecting the returned item.
            </p>
            <p className="leading-relaxed">
              <strong className="text-[var(--brand-maroon)]">Deductions:</strong> Making charges may be deducted from the refund amount. Customized or personalized items are non-refundable.
            </p>
          </div>
        </div>

        {/* Buyback Policy */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-6">
          <h2 className="font-['Playfair_Display'] font-semibold text-2xl text-[var(--brand-maroon)] mb-4">
            Buyback Policy
          </h2>
          <div className="space-y-4 text-[var(--brand-maroon)]/70">
            <p className="leading-relaxed">
              We offer buyback on all gold jewellery purchased from Purnima Jewellers. The buyback price is based on the current market rate of gold and the weight of pure gold in the item.
            </p>
            <p className="leading-relaxed">
              <strong className="text-[var(--brand-maroon)]">Requirements:</strong> Original invoice, valid photo ID, and items must be in sellable condition.
            </p>
          </div>
        </div>

        {/* Damaged or Defective Items */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-6">
          <h2 className="font-['Playfair_Display'] font-semibold text-2xl text-[var(--brand-maroon)] mb-4">
            Damaged or Defective Items
          </h2>
          <div className="space-y-4 text-[var(--brand-maroon)]/70">
            <p className="leading-relaxed">
              If you receive a damaged or defective item, please contact us immediately with photos of the product and packaging. We will arrange for a replacement or full refund at no additional cost.
            </p>
            <p className="leading-relaxed">
              <strong className="text-[var(--brand-maroon)]">Reporting Period:</strong> Damage or defects must be reported within 48 hours of delivery.
            </p>
          </div>
        </div>

        {/* Gold Scheme Refunds */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-6">
          <h2 className="font-['Playfair_Display'] font-semibold text-2xl text-[var(--brand-maroon)] mb-4">
            Gold Scheme Refunds
          </h2>
          <div className="space-y-4 text-[var(--brand-maroon)]/70">
            <p className="leading-relaxed">
              For gold saving schemes, refund policies are governed by the specific scheme terms and conditions. Early withdrawal may result in forfeiture of bonus benefits and applicable charges.
            </p>
            <p className="leading-relaxed">
              Please refer to your scheme agreement or contact our customer service for specific details.
            </p>
          </div>
        </div>

        {/* Non-Returnable Items */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-6">
          <h2 className="font-['Playfair_Display'] font-semibold text-2xl text-[var(--brand-maroon)] mb-4">
            Non-Returnable Items
          </h2>
          <div className="text-[var(--brand-maroon)]/70">
            <ul className="list-disc pl-6 space-y-2">
              <li>Customized or personalized jewellery</li>
              <li>Items without original invoice or certification</li>
              <li>Worn or damaged items (except manufacturing defects)</li>
              <li>Gold coins and bars (subject to buyback policy)</li>
              <li>Sale or clearance items (unless defective)</li>
            </ul>
          </div>
        </div>

        {/* How to Request */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-6">
          <h2 className="font-['Playfair_Display'] font-semibold text-2xl text-[var(--brand-maroon)] mb-4">
            How to Request a Refund or Exchange
          </h2>
          <div className="space-y-4 text-[var(--brand-maroon)]/70">
            <p className="leading-relaxed">
              <strong className="text-[var(--brand-maroon)]">Step 1:</strong> Contact our customer service team via phone, email, or visit any of our stores.
            </p>
            <p className="leading-relaxed">
              <strong className="text-[var(--brand-maroon)]">Step 2:</strong> Provide your order details and reason for return/exchange.
            </p>
            <p className="leading-relaxed">
              <strong className="text-[var(--brand-maroon)]">Step 3:</strong> Our team will guide you through the process and arrange for pickup or in-store return.
            </p>
            <p className="leading-relaxed">
              <strong className="text-[var(--brand-maroon)]">Step 4:</strong> Once verified, your refund will be processed or exchange will be completed.
            </p>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-r from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 rounded-2xl p-8 text-white">
          <h3 className="font-['Playfair_Display'] font-semibold text-2xl mb-3">
            Need Help with Returns?
          </h3>
          <p className="text-white/90 mb-6">
            Our customer service team is here to assist you with any questions about refunds or exchanges.
          </p>
          <div className="space-y-2">
            <p className="text-white/90">Email: <a href="mailto:returns@purnimajewellers.com" className="text-[var(--brand-gold-1)] font-semibold hover:text-[var(--brand-gold-2)] transition-colors">returns@purnimajewellers.com</a></p>
            <p className="text-white/90">Phone: <a href="tel:+919876543210" className="text-[var(--brand-gold-1)] font-semibold hover:text-[var(--brand-gold-2)] transition-colors">+91 98765 43210</a></p>
            <p className="text-white/90">Hours: Monday - Saturday, 10:00 AM - 8:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
}
