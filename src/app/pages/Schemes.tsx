import {
  Shield,
  Heart,
  Sparkles,
  Gift,
  TrendingUp,
  Calendar,
  Award,
  Download,
  CheckCircle,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useEffect, useState } from "react";

export default function Schemes() {

  const [schemes, setSchemes] = useState([]);

  const [loading, setLoading] = useState(true);



  // ===============================
  // LOAD ACTIVE SCHEMES
  // ===============================

  const loadSchemes = async () => {

    try {

      const response = await fetch(
        "http://localhost:3005/api/v1/schemes"
      );

      const data = await response.json();

      if (data.success) {
        const activeSchemes = data.data.filter(
          (s: { is_active: any; }) => s.is_active
        );

        setSchemes(activeSchemes);
      }

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);
    }
  };



  // ===============================
  // INITIAL LOAD
  // ===============================

  useEffect(() => {

    loadSchemes();

  }, []);




  // ===============================
  // FEATURES
  // ===============================

  const features = [
    {
      icon: TrendingUp,
      title: "Wealth Growth",
      description:
        "Watch your savings grow into valuable gold assets",
    },
    {
      icon: Calendar,
      title: "Flexible Plans",
      description:
        "Choose durations and amounts that suit your budget",
    },
    {
      icon: Award,
      title: "Bonus Benefits",
      description:
        "Earn rewards and waived installments on completion",
    },
    {
      icon: Gift,
      title: "Exclusive Access",
      description:
        "Get priority access to new collections and designs",
    },
  ];



  // ===============================
  // FAQS
  // ===============================

  const faqs = [
    {
      question: "How does the Gold Savings Plan work?",
      answer:
        "Pay fixed monthly installments for the chosen duration.",
    },
    {
      question: "Can I pay in advance?",
      answer:
        "Yes, you can pay multiple installments in advance.",
    },
    {
      question: "What happens if I miss a payment?",
      answer:
        "We provide a grace period of 15 days.",
    },
  ];



  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--brand-ivory)] to-white">

      {/* HERO */}
      <section className="bg-gradient-to-br from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 py-20 text-white">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mx-auto max-w-3xl text-center">

            <h1 className="mb-6 text-5xl font-bold lg:text-6xl">
              Gold Saving Schemes
            </h1>

            <p className="mb-8 text-xl text-white/90">
              Build your gold reserves with flexible savings
              plans designed to make your dreams come true
            </p>

            <div className="inline-flex items-center space-x-2 rounded-full bg-white/20 px-6 py-3 backdrop-blur-sm">

              <CheckCircle className="h-5 w-5 text-[var(--brand-gold-1)]" />

              <span className="font-semibold">
                Trusted by 50,000+ customers
              </span>
            </div>
          </div>
        </div>
      </section>



      {/* SCHEMES */}
      <section className="py-20">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mb-12">

            <h2 className="text-4xl font-bold text-[var(--brand-maroon)]">
              Active Schemes
            </h2>

            <p className="mt-2 text-[var(--brand-maroon)]/70">
              Explore our latest active gold saving plans
            </p>
          </div>



          {/* LOADING */}
          {loading && (

            <div className="flex justify-center py-20">

              <div className="h-12 w-12 animate-spin rounded-full border-4 border-[var(--brand-gold-1)] border-t-transparent"></div>
            </div>
          )}



          {/* EMPTY */}
          {!loading && schemes.length === 0 && (

            <div className="rounded-3xl bg-white p-12 text-center shadow-xl">

              <h2 className="text-2xl font-bold text-[var(--brand-maroon)]">
                No Active Schemes
              </h2>

              <p className="mt-3 text-[var(--brand-maroon)]/70">
                Please check back later.
              </p>
            </div>
          )}



          {/* SCHEME CARDS */}
          <div className="grid gap-8 lg:grid-cols-3 h-full">

            {schemes.map((scheme: any) => (

              <div
                key={scheme.id}
                className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-xl transition-all duration-300 hover:shadow-2xl"
              >

                {/* TOP */}
                <div
                  className="p-8 text-white"
                  style={{
                    background: scheme.theme_color,
                  }}
                >

                  <Shield className="mb-4 h-12 w-12" />

                  <h3 className="mb-2 text-3xl font-bold">
                    {scheme.title}
                  </h3>

                  <p className="text-white/90">
                    {scheme.subtitle}
                  </p>
                </div>



                {/* BODY */}
                <div className="p-8 flex flex-col flex-1">

                  {/* DETAILS */}
                  <div className="mb-6 grid grid-cols-2 gap-4 border-b border-[var(--brand-maroon)]/10 pb-6">

                    <div>

                      <p className="mb-1 text-sm text-[var(--brand-maroon)]/60">
                        Duration
                      </p>

                      <p className="font-semibold text-[var(--brand-maroon)]">
                        {scheme.duration}
                      </p>
                    </div>

                    <div>

                      <p className="mb-1 text-sm text-[var(--brand-maroon)]/60">
                        Starting from
                      </p>

                      <p className="font-semibold text-[var(--brand-maroon)]">
                        ₹{scheme.monthly_amount}/month
                      </p>
                    </div>
                  </div>



                  {/* BENEFITS */}
                  <div className="mb-8 space-y-3 flex-1">

                    <p className="mb-3 font-semibold text-[var(--brand-maroon)]">
                      Key Benefits:
                    </p>

                    {scheme.benefits?.map(
                      (benefit: string, index: number) => (

                        <div
                          key={index}
                          className="flex items-start space-x-3"
                        >

                          <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />

                          <span className="text-[var(--brand-maroon)]/70">
                            {benefit}
                          </span>
                        </div>
                      )
                    )}
                  </div>



                  {/* BUTTON */}
                  <button className="w-full rounded-xl bg-[var(--brand-maroon)] py-4 font-semibold text-white transition-colors hover:bg-[var(--brand-maroon)]/90">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* FEATURES */}
      <section className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mb-16 text-center">

            <h2 className="mb-4 text-4xl font-bold text-[var(--brand-maroon)] lg:text-5xl">
              How It Works
            </h2>

            <p className="mx-auto max-w-2xl text-xl text-[var(--brand-maroon)]/70">
              Simple, transparent, and rewarding
            </p>
          </div>



          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            {features.map((feature, index) => (

              <div key={index} className="text-center">

                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--brand-gold-1)] to-[var(--brand-gold-2)]">

                  <feature.icon className="h-8 w-8 text-white" />
                </div>

                <h3 className="mb-2 text-xl font-semibold text-[var(--brand-maroon)]">
                  {feature.title}
                </h3>

                <p className="text-[var(--brand-maroon)]/70">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* FAQ */}
      <section className="bg-[var(--brand-ivory)] py-20">

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">

          <div className="mb-16 text-center">

            <h2 className="text-4xl font-bold text-[var(--brand-maroon)] lg:text-5xl">
              Frequently Asked Questions
            </h2>
          </div>



          <div className="space-y-6">

            {faqs.map((faq, index) => (

              <div
                key={index}
                className="rounded-2xl bg-white p-6 shadow-lg"
              >

                <h3 className="mb-3 text-xl font-semibold text-[var(--brand-maroon)]">
                  {faq.question}
                </h3>

                <p className="leading-relaxed text-[var(--brand-maroon)]/70">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* CTA */}
      <section className="bg-gradient-to-br from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 py-20 text-white">

        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">

          <Download className="mx-auto mb-6 h-16 w-16 text-[var(--brand-gold-1)]" />

          <h2 className="mb-6 text-4xl font-bold lg:text-5xl">
            Ready to Start Saving?
          </h2>

          <p className="mb-8 text-xl text-white/90">
            Download our mobile app to enroll in schemes
            seamlessly
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">

            <button className="inline-flex items-center justify-center rounded-xl bg-[var(--brand-gold-1)] px-8 py-4 font-semibold text-[var(--brand-maroon)] transition-all hover:bg-[var(--brand-gold-2)]">

              <Download className="mr-2 h-5 w-5" />

              Download App for iOS
            </button>

            <button className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-4 font-semibold text-[var(--brand-maroon)] transition-all hover:bg-gray-50">

              <Download className="mr-2 h-5 w-5" />

              Download App for Android
            </button>
          </div>

          <p className="mt-8 text-white/70">
            Or visit our{" "}

            <Link
              to="/stores"
              className="font-semibold text-[var(--brand-gold-1)] hover:underline"
            >
              nearest store
            </Link>

            {" "}to enroll in person
          </p>
        </div>
      </section>
    </div>
  );
}