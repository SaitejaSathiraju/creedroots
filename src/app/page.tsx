import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Process from "@/components/Process";
import Portfolio from "@/components/Portfolio";
import Guarantee from "@/components/Guarantee";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "CredoRoots Advisory — Expert Research Consultancy & Publication Guidance",
  url: "https://www.credoroots.com",
  description:
    "CredoRoots Advisory provides 100% AI-free, plagiarism-free research writing, manuscript review, literature synthesis, and SCOPUS/UGC publication guidance for scholars and institutions.",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.credoroots.com",
      },
    ],
  },
  mainEntity: {
    "@type": "ItemList",
    name: "Research Advisory Services",
    description: "End-to-end research consultancy services by CredoRoots Advisory",
    numberOfItems: 11,
    itemListElement: [
      { "@type": "ListItem", position: 1,  item: { "@type": "Service", name: "Literature Review",                serviceType: "Academic Research", provider: { "@type": "Organization", name: "CredoRoots Advisory" } } },
      { "@type": "ListItem", position: 2,  item: { "@type": "Service", name: "Manuscript Review",               serviceType: "Academic Research", provider: { "@type": "Organization", name: "CredoRoots Advisory" } } },
      { "@type": "ListItem", position: 3,  item: { "@type": "Service", name: "Research Paper Writing",          serviceType: "Academic Writing",  provider: { "@type": "Organization", name: "CredoRoots Advisory" } } },
      { "@type": "ListItem", position: 4,  item: { "@type": "Service", name: "Proof-Reading",                   serviceType: "Academic Editing",  provider: { "@type": "Organization", name: "CredoRoots Advisory" } } },
      { "@type": "ListItem", position: 5,  item: { "@type": "Service", name: "Qualitative Data Analysis",       serviceType: "Research Analysis", provider: { "@type": "Organization", name: "CredoRoots Advisory" } } },
      { "@type": "ListItem", position: 6,  item: { "@type": "Service", name: "Survey Questionnaire Preparation",serviceType: "Research Design",   provider: { "@type": "Organization", name: "CredoRoots Advisory" } } },
      { "@type": "ListItem", position: 7,  item: { "@type": "Service", name: "Paraphrasing",                    serviceType: "Academic Writing",  provider: { "@type": "Organization", name: "CredoRoots Advisory" } } },
      { "@type": "ListItem", position: 8,  item: { "@type": "Service", name: "Structure Reconstruction",        serviceType: "Manuscript Editing",provider: { "@type": "Organization", name: "CredoRoots Advisory" } } },
      { "@type": "ListItem", position: 9,  item: { "@type": "Service", name: "Literature Matrix Synthesis",     serviceType: "Research Analysis", provider: { "@type": "Organization", name: "CredoRoots Advisory" } } },
      { "@type": "ListItem", position: 10, item: { "@type": "Service", name: "Academic Tone Polishing",         serviceType: "Academic Editing",  provider: { "@type": "Organization", name: "CredoRoots Advisory" } } },
      { "@type": "ListItem", position: 11, item: { "@type": "Service", name: "Publication Guidance",            serviceType: "Journal Submission",provider: { "@type": "Organization", name: "CredoRoots Advisory" } } },
    ],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Process />
        <Portfolio />
        <Guarantee />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
