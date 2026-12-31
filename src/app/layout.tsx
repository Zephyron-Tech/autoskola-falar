import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const siteUrl = "https://www.autoskola-falar.cz";
const title = "Autoškola Vimperk | Falář – skupina B a L17";
const description =
  "Autoškola Falář ve Vimperku – individuální výuka řízení pro skupinu B a L17 (řízení od 17 let). Zkušený instruktor, moderní vůz, výuka i pro Prachatice a Volary.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    url: siteUrl,
    siteName: "Autoškola Falář Vimperk",
    title,
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Autoškola Falář Vimperk" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "DrivingSchool",
  name: "Autoškola Falář",
  alternateName: "Autoškola Falář Vimperk",
  url: siteUrl,
  image: `${siteUrl}/og.jpg`,
  telephone: "+420603173049",
  email: "info@autoskola-falar.cz",
  founder: { "@type": "Person", name: "Stanislav Falář" },
  taxID: "01293729",
  sameAs: ["https://www.instagram.com/autoskolahf/"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "1. máje 200",
    addressLocality: "Vimperk",
    postalCode: "385 01",
    addressCountry: "CZ",
  },
  areaServed: ["Vimperk", "Prachatice", "Volary"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "12:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs" suppressHydrationWarning>
      <body className={`${geistSans.variable} antialiased`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
