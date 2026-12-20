import type { Metadata } from "next";
import "./globals.css";

const title = "Akbar Alfa Rizqy (Abay) | Operations, E-commerce & Digital Systems";
const description =
  "Portfolio of Akbar Alfa Rizqy (Abay) — Business Operations, E-commerce Catalog Workflows, and Practical Software Tools in Bandung, Indonesia.";

export const metadata: Metadata = {
  metadataBase: new URL("https://articial.me"),
  title: { default: title, template: "%s | Akbar Alfa Rizqy" },
  description,
  authors: [{ name: "Akbar Alfa Rizqy", url: "https://articial.me" }],
  alternates: { canonical: "/" },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "https://articial.me/",
    siteName: "Akbar Alfa Rizqy / Articial",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Akbar Alfa Rizqy, operations and digital work, articial.me",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
