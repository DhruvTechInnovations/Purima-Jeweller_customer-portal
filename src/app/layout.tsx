import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Providers from "../providers/QueryProvider";
import Banner from "../components/Banner";

export const metadata: Metadata = {
  title: "Purnima Jewellers | Timeless Elegance, Trusted Savings",
  description:
    "Discover exquisite BIS hallmarked jewellery crafted with precision and care. Save smartly with our gold schemes at Purnima Jewellers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Banner />
          <div className="min-h-screen flex flex-col bg-[var(--brand-ivory)]">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
