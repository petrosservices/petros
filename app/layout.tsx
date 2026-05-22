import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Petros Services | Transport & Schoonmaak in Nederland",
    template: "%s | Petros Services",
  },
  description:
    "Petros Services levert professionele transport- en schoonmaakdiensten in heel Nederland. Koeriers, goederenvervoer, verhuizingen, kantoor- en opleveringsschoonmaak — onder één dak.",
  keywords: [
    "Petros Services",
    "transport",
    "schoonmaak",
    "koerier",
    "goederenvervoer",
    "verhuizingen",
    "kantoorschoonmaak",
    "opleveringsschoonmaak",
    "Nederland",
  ],
  authors: [{ name: "Petros Services" }],
  creator: "Petros Services",
  publisher: "Petros Services",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://petros-services.nl"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Petros Services | Transport & Schoonmaak",
    description:
      "Eén partner voor transport en schoonmaak in heel Nederland.",
    url: "https://petros-services.nl",
    siteName: "Petros Services",
    locale: "nl_NL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Petros Services | Transport & Schoonmaak",
    description:
      "Eén partner voor transport en schoonmaak in heel Nederland.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Petros Services",
  description:
    "Professionele transport- en schoonmaakdiensten in heel Nederland.",
  url: "https://petros-services.nl",
  email: "info@petros-services.nl",
  address: {
    "@type": "PostalAddress",
    addressCountry: "NL",
    addressLocality: "Nederland",
  },
  areaServed: {
    "@type": "Country",
    name: "Nederland",
  },
  serviceType: [
    "Transportdiensten",
    "Koeriersdiensten",
    "Goederenvervoer",
    "Verhuizingen",
    "Schoonmaakdiensten",
    "Kantoorschoonmaak",
    "Opleveringsschoonmaak",
  ],
  priceRange: "$$",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "18:00",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <a href="#main-content" className="skip-link">
          Ga naar hoofdinhoud
        </a>
        <Header />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
