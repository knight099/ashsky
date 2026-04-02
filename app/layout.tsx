import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import "./styles.css";

import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppBubble from "../components/WhatsAppBubble";
import Script from "next/script";

const inter = Inter({
  variable: "--font-primary",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-heading",
  weight: ["600", "700", "800"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ASHSKY CHEM INDIA PVT LTD - A Future For Healthcare",
  description: "ASHSKY CHEM INDIA PVT LTD specializes in manufacturing hematology and biochemistry reagents for diagnostic laboratories.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} antialiased`}
    >
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppBubble />
        
        {/* Legacy static site global scripts */}
        <Script src="/js/products-data.js" strategy="beforeInteractive" />
        <Script src="/js/cart.js" strategy="afterInteractive" />
        <Script src="/js/chatbot.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
