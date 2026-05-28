import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

/* ─── Structured Data ─── */
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  name: "CredoRoots Advisory",
  url: "https://www.credoroots.com",
  logo: "https://www.credoroots.com/images/logo.jpg",
  image: "https://www.credoroots.com/images/logo.jpg",
  description:
    "CredoRoots Advisory is a trusted research consultancy dedicated to empowering scholars, professionals, and institutions to publish impactful, high-quality research. We provide 100% AI-free, plagiarism-free academic writing, manuscript review, literature synthesis, and end-to-end publication guidance.",
  email: "contact@credoroots.com",
  areaServed: ["IN", "US", "GB", "AU", "CA"],
  serviceType: [
    "Research Consultancy",
    "Academic Writing",
    "Manuscript Review",
    "Literature Review",
    "Publication Guidance",
    "Data Analysis",
    "Plagiarism-Free Research Writing",
    "Harvard Referencing",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Research Advisory Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Literature Review" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Manuscript Review" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Research Paper Writing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Proof-Reading" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Qualitative Data Analysis" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Survey Questionnaire Preparation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Paraphrasing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Structure Reconstruction" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Literature Matrix Synthesis" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Academic Tone Polishing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Publication Guidance" } },
    ],
  },
  sameAs: [
    "https://github.com/SaitejaSathiraju/creedroots",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "CredoRoots Advisory",
  url: "https://www.credoroots.com",
  description:
    "Empowering scholars, researchers, and institutions to publish impactful, high-quality research through expert, AI-free academic consultancy.",
  inLanguage: "en-IN",
  publisher: {
    "@type": "Organization",
    name: "CredoRoots Advisory",
    url: "https://www.credoroots.com",
  },
};

/* ─── Page Metadata ─── */
export const metadata: Metadata = {
  metadataBase: new URL("https://www.credoroots.com"),
  title: {
    default: "CredoRoots Advisory — Expert Research Consultancy & Publication Guidance",
    template: "%s | CredoRoots Advisory",
  },
  description:
    "CredoRoots Advisory offers 100% AI-free, plagiarism-free research writing, manuscript review, literature synthesis, and SCOPUS/UGC publication guidance for scholars, PhD students, and institutions across India and globally.",
  keywords: [
    "research consultancy India",
    "manuscript review service",
    "publication guidance SCOPUS",
    "academic writing service India",
    "literature review service",
    "research paper writing India",
    "plagiarism-free research writing",
    "academic tone polishing",
    "structure reconstruction research",
    "SCOPUS publication help",
    "UGC journal publication",
    "Harvard referencing service",
    "research gap analysis",
    "literature matrix synthesis",
    "PhD research assistance India",
    "qualitative data analysis service",
    "survey questionnaire preparation",
    "manuscript editing service",
    "academic paper editing India",
    "research paper help scholars",
    "AI-free research writing",
    "journal submission guidance",
    "research writing service for students",
    "credoroots advisory",
  ],
  authors: [{ name: "CredoRoots Advisory", url: "https://www.credoroots.com" }],
  creator: "CredoRoots Advisory",
  publisher: "CredoRoots Advisory",
  category: "Academic & Research Services",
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
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.credoroots.com",
    siteName: "CredoRoots Advisory",
    title: "CredoRoots Advisory — Elevating Ideas into Impactful Publications",
    description:
      "Expert research consultancy — 100% AI-free, plagiarism-free academic writing with a 30-day re-edit guarantee. From ideation to SCOPUS/UGC publication.",
    images: [
      {
        url: "/images/logo.jpg",
        width: 1200,
        height: 630,
        alt: "CredoRoots Advisory — Expert Research Consultancy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CredoRoots Advisory — Expert Research Consultancy",
    description:
      "100% AI-free, plagiarism-free research writing and publication guidance. SCOPUS & UGC journal support with a 30-day re-edit guarantee.",
    images: ["/images/logo.jpg"],
  },
  alternates: {
    canonical: "https://www.credoroots.com",
  },
  verification: {
    // Add your actual Google Search Console verification token here
    // google: "YOUR_GOOGLE_VERIFICATION_TOKEN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#0A1628" />
        <meta name="geo.region" content="IN" />
        <meta name="geo.placename" content="India" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="rating" content="general" />
        {/* Preconnect to Google Fonts for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Organization JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* WebSite JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
