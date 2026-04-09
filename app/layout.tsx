import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Garcia's Gardening Service | Fresno, CA",
  description:
    "Fresno's trusted lawn care and gardening experts. Otilio Garcia delivers professional lawn maintenance, tree trimming, and landscaping with fair prices and long-term reliability. Call (559) 776-3063.",
  keywords:
    "lawn care Fresno, gardening service Fresno, landscaping Fresno, tree trimming Fresno, lawn maintenance Fresno, Garcia Gardening",
  openGraph: {
    title: "Garcia's Gardening Service | Fresno, CA",
    description:
      "Professional lawn care and gardening in Fresno. Otilio Garcia — reliable, professional, beautifully done. Year after year.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LandscapingBusiness",
              name: "Garcia's Gardening Service",
              telephone: "(559) 776-3063",
              address: {
                "@type": "PostalAddress",
                streetAddress: "214 W Fedora Ave",
                addressLocality: "Fresno",
                addressRegion: "CA",
                postalCode: "93705",
                addressCountry: "US",
              },
              priceRange: "$$",
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ],
                  opens: "07:00",
                  closes: "18:00",
                },
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.3",
                reviewCount: "12",
              },
            }),
          }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
