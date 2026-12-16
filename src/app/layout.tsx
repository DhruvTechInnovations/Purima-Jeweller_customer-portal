import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Providers from "../providers/QueryProvider";
import { AuthProvider } from "../providers/AuthProvider";
import Banner from "../components/Banner";
import { Toaster } from "sonner";
import WhatsAppButton from "../components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Purnima Jeweller | Timeless Elegance, Trusted Savings",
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
          <AuthProvider>
            <Toaster richColors position="top-right" />
            <Banner />
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <WhatsAppButton />
          </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}

