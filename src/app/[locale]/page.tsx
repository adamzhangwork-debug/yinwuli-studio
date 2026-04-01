import { setRequestLocale } from "next-intl/server";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Team from "@/components/Team";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WaveformDivider from "@/components/WaveformDivider";

export default function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <WaveformDivider />
        <About />
        <WaveformDivider flip />
        <Services />
        <WaveformDivider />
        <Team />
        <WaveformDivider flip />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
