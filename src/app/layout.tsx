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

export const metadata: Metadata = {
  title: "CredoRoots Advisory — Expert Research Consultancy | Publication Guidance",
  description:
    "Transform your research ideas into impactful publications. CredoRoots Advisory offers 100% AI-free, plagiarism-free research writing, manuscript review, literature synthesis, and publication guidance for scholars, researchers, and institutions.",
  keywords: [
    "research consultancy",
    "manuscript review",
    "publication guidance",
    "academic writing services",
    "literature review",
    "research paper writing",
    "plagiarism-free research",
    "academic tone polishing",
    "structure reconstruction",
    "SCOPUS publication",
    "UGC journal publication",
    "Harvard referencing",
    "research gap analysis",
    "literature matrix synthesis",
  ],
  metadataBase: new URL("https://www.credoroots.com"),
  authors: [{ name: "CredoRoots Advisory" }],
  creator: "CredoRoots Advisory",
  publisher: "CredoRoots Advisory",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.credoroots.com",
    siteName: "CredoRoots Advisory",
    title: "CredoRoots Advisory — Elevating Ideas into Impactful Publications",
    description:
      "Expert research consultancy offering end-to-end support from ideation to publication. 100% AI-free, plagiarism-free, with a 30-day re-edit guarantee.",
    images: [
      {
        url: "/images/logo.jpg",
        width: 1200,
        height: 630,
        alt: "CredoRoots Advisory — Elevating Ideas into Impactful Publications",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CredoRoots Advisory — Expert Research Consultancy",
    description:
      "Transform your research ideas into impactful publications with expert guidance.",
    images: ["/images/logo.jpg"],
  },
  alternates: {
    canonical: "https://www.credoroots.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#0A1628" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
