import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "greek"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nan Ecosystem",
    template: "%s | Nan Ecosystem",
  },

  description:
    "Το Nan Ecosystem δημιουργεί σύγχρονες εφαρμογές λογισμικού που απλοποιούν την εργασία, αυτοματοποιούν διαδικασίες και προσφέρουν πραγματική αξία.",

  keywords: [
    "Nan Ecosystem",
    "NanCare",
    "Healthcare Software",
    "Automation",
    "Medical Software",
    "SaaS",
    "Software",
  ],

  authors: [
    {
      name: "Nan Ecosystem",
    },
  ],

  creator: "Nan Ecosystem",

  metadataBase: new URL("https://nanecosystem.gr"),

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: "Nan Ecosystem",
    description:
      "Technology built around people.",
    url: "https://nanecosystem.gr",
    siteName: "Nan Ecosystem",
    locale: "el_GR",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nan Ecosystem",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Nan Ecosystem",
    description:
      "Το Nan Ecosystem δημιουργεί σύγχρονες εφαρμογές λογισμικού που απλοποιούν την εργασία, αυτοματοποιούν διαδικασίες και προσφέρουν πραγματική αξία.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="el"
      className={`${inter.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-[#f8fafc] text-[#0f172a] antialiased">
        {children}
      </body>
    </html>
  );
}