import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import "./globals.css";

// Base URL for metadata
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://equals-catalogue.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "EQUALS | Contemporary Casual Apparel",
    template: "%s | EQUALS",
  },
  description:
    "EQUALS creates essential everyday silhouettes distilled to pure form and function. Designed for movement, everyday life, and effortless focus.",
  keywords: [
    "EQUALS",
    "clothing catalogue",
    "casual wear",
    "minimalist fashion",
    "contemporary apparel",
    "brand catalogue",
  ],
  openGraph: {
    title: "EQUALS | Contemporary Casual Apparel",
    description:
      "EQUALS creates essential everyday silhouettes distilled to pure form and function.",
    url: siteUrl,
    siteName: "EQUALS",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EQUALS | Contemporary Casual Apparel",
    description:
      "EQUALS creates essential everyday silhouettes distilled to pure form and function.",
  },
  icons: {
    icon: [
      { url: "/2-blue.png?v=2", type: "image/png" },
    ],
    apple: [
      { url: "/2-blue.png?v=2" },
    ],
    shortcut: ["/2-blue.png?v=2"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="font-sans">
      <head>
        <link rel="icon" href="/2-blue.png?v=2" type="image/png" sizes="any" />
        <link rel="apple-touch-icon" href="/2-blue.png?v=2" />
      </head>
      <body className="m-0 bg-paper text-carbon antialiased min-h-screen flex flex-col selection:bg-carbon selection:text-paper">
        {/* Announcement Bar */}
        <div className="w-screen bg-stone text-center text-[13px] text-carbon font-regular tracking-wide border-b border-smoke px-0">
          Official Brand Catalogue · Seamless Ordering via Shopee, Tokopedia & WhatsApp
        </div>

        {/* Header */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">{children}</main>

        {/* Inverted Gallery Footer (#222222) */}
        <footer className="w-full bg-carbon text-paper mt-[72px] border-t border-carbon">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-[56px]">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
              {/* Brand Column */}
              <div className="md:col-span-1">
                <h3 className="text-[18px] font-bold tracking-tight uppercase mb-3">
                  EQUALS
                </h3>
                <p className="text-ash-gray text-[13px] leading-relaxed">
                  Contemporary casual essentials distilled to pure form and function.
                </p>
              </div>

              {/* Navigation Links */}
              <div>
                <h4 className="text-[13px] font-bold uppercase tracking-wider mb-4 text-paper">
                  Explore
                </h4>
                <ul className="space-y-2 text-[13px] text-ash-gray">
                  <li>
                    <Link href="/#catalogue" className="hover:text-paper transition-colors">
                      New Arrivals
                    </Link>
                  </li>
                  <li>
                    <Link href="/#catalogue" className="hover:text-paper transition-colors">
                      Complete Catalogue
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Official Storefronts */}
              <div>
                <h4 className="text-[13px] font-bold uppercase tracking-wider mb-4 text-paper">
                  Purchase Channels
                </h4>
                <ul className="space-y-2 text-[13px] text-ash-gray">
                  <li>
                    <a
                      href="https://shopee.co.id"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-paper transition-colors"
                    >
                      Shopee Official Store ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://tokopedia.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-paper transition-colors"
                    >
                      Tokopedia Official Store ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://wa.me"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-paper transition-colors"
                    >
                      WhatsApp Direct Order ↗
                    </a>
                  </li>
                </ul>
              </div>

              {/* Customer Care */}
              <div>
                <h4 className="text-[13px] font-bold uppercase tracking-wider mb-4 text-paper">
                  Direct Inquiries
                </h4>
                <p className="text-[13px] text-ash-gray leading-relaxed mb-3">
                  Need assistance or bulk order sizing? Message our concierge directly.
                </p>
                <a
                  href="https://wa.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-[13px] text-paper border-b border-paper pb-0.5 hover:opacity-75 transition-opacity"
                >
                  Contact Concierge via WhatsApp
                </a>
              </div>
            </div>

            {/* Bottom Hairline & Copyright */}
            <div className="pt-8 border-t border-smoke/20 flex flex-col md:flex-row items-center justify-between text-[11px] text-ash-gray gap-4">
              <div>
                &copy; {new Date().getFullYear()} EQUALS. All rights reserved.
              </div>
              <div className="flex gap-6">
                <span>Curated Fashion Catalogue</span>
                <span>White-Cube Architecture</span>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
