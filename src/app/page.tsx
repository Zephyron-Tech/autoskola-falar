import About from "@/components/About";
import Contact from "@/components/Contact";
import Courses from "@/components/Courses";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Form from "@/components/Form";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import News from "@/components/News";

// Google takes the site name shown above the search result from this markup.
const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Autoškola Falář Vimperk",
  alternateName: ["Autoškola Falář", "autoskola-falar.cz"],
  url: "https://www.autoskola-falar.cz/",
  inLanguage: "cs",
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <Hero />
      {/* <News /> */}
      <About />
      <Courses />
      {/* <Gallery /> */}
      <Form />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
