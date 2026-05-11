import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Houston Real Estate Agent | Buy & Sell Homes in Houston, TX",
  description:
    "Experienced Houston realtor helping buyers and sellers across The Woodlands, Sugar Land, Katy, Pearland & Inner Loop. Free consultation — no obligation.",
  keywords:
    "Houston realtor, Houston real estate agent, buy house Houston, sell home Houston, Houston homes for sale, The Woodlands realtor, Sugar Land real estate, Katy homes, Pearland realtor, Houston TX real estate",
  authors: [{ name: "Houston Homes Realty" }],
  openGraph: {
    title: "Houston Real Estate Agent | Buy & Sell Homes in Houston, TX",
    description:
      "Experienced Houston realtor helping families buy and sell homes across The Woodlands, Sugar Land, Katy, Pearland & Inner Loop.",
    type: "website",
    url: "https://www.houstonhomesrealty.com",
    images: [
      {
        url: "https://www.houstonhomesrealty.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Houston Real Estate Agent",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Houston Real Estate Agent | Buy & Sell Homes in Houston, TX",
    description:
      "Experienced Houston realtor helping families buy and sell homes across Greater Houston.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.houstonhomesrealty.com",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1e3a5f",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "RealEstateAgent",
                  "@id": "https://www.houstonhomesrealty.com/#agent",
                  name: "Houston Homes Realty — Premier Houston Real Estate Agent",
                  description:
                    "Full-service Houston realtor specializing in residential buying, selling, and investment properties across The Woodlands, Sugar Land, Katy, Pearland, and Houston Inner Loop.",
                  url: "https://www.houstonhomesrealty.com",
                  telephone: "+1-713-555-0199",
                  email: "hello@houstonhomesrealty.com",
                  image: "https://www.houstonhomesrealty.com/agent-photo.jpg",
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Houston",
                    addressRegion: "TX",
                    addressCountry: "US",
                  },
                  areaServed: [
                    { "@type": "City", name: "Houston" },
                    { "@type": "City", name: "The Woodlands" },
                    { "@type": "City", name: "Sugar Land" },
                    { "@type": "City", name: "Katy" },
                    { "@type": "City", name: "Pearland" },
                    { "@type": "City", name: "Cypress" },
                    { "@type": "City", name: "Spring" },
                    { "@type": "City", name: "Richmond" },
                    { "@type": "State", name: "Texas" },
                  ],
                  knowsAbout: [
                    "Residential real estate",
                    "First-time home buyers",
                    "Home selling",
                    "Investment properties",
                    "Houston housing market",
                    "Mortgage pre-approval",
                    "Home staging",
                    "Property valuation",
                  ],
                  priceRange: "$200,000 - $2,000,000+",
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.houstonhomesrealty.com/#website",
                  url: "https://www.houstonhomesrealty.com",
                  name: "Houston Homes Realty",
                  publisher: {
                    "@id": "https://www.houstonhomesrealty.com/#agent",
                  },
                },
                {
                  "@type": "FAQPage",
                  "@id": "https://www.houstonhomesrealty.com/#faq",
                  mainEntity: [
                    {
                      "@type": "Question",
                      name: "How do I buy a house in Houston as a first-time buyer?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "First, get pre-approved for a mortgage to know your budget. Then hire a Houston realtor who knows the local market. View homes, make an offer, get an inspection, and close. The Houston home buying process typically takes 30-45 days from contract to closing.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "What is the average home price in Houston?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Houston home prices vary by neighborhood. The Woodlands median is around $520,000, Sugar Land around $410,000, Katy around $360,000, Pearland around $340,000, and Houston Inner Loop around $580,000.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Do I need a realtor to sell my home in Houston?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "No, but a Houston realtor helps you price competitively, market to qualified buyers, negotiate offers, handle paperwork, and close faster. On average, homes sold with a realtor fetch 15-20% more than FSBO properties.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "How much are closing costs in Houston?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Houston closing costs typically range from 2% to 5% of the home's purchase price. Buyers usually pay loan origination fees, appraisal, inspection, and title insurance.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "What areas in Houston do you serve?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "I serve clients across Greater Houston including The Woodlands, Sugar Land, Katy, Pearland, Cypress, Spring, Richmond, Rosenberg, and Houston Inner Loop.",
                      },
                    },
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
