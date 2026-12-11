import { lazy, Suspense, useEffect, useState } from "react";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Marquee from "@/components/marquee";
import About from "@/components/about";
import Skills from "@/components/skills";
import Experience from "@/components/experience";
import Projects from "@/components/projects";
import Certifications from "@/components/certifications";
import Education from "@/components/education";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import BackToTop from "@/components/back-to-top";
import ProgressBar from "@/components/progress-bar";
import CursorSpotlight from "@/components/cursor-spotlight";
const Journey3D = lazy(() => import("@/components/journey-3d"));


export default function Home() {
  const [showJourney3D, setShowJourney3D] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowJourney3D(true), 1000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-[100dvh] text-foreground font-sans bg-[var(--bg-paper-light)]">
      <ProgressBar />
      <CursorSpotlight />
      <Navbar />
      <main>
        {/* One continuous 3D system travels through Hero → Contact */}
        <div className="relative">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
        <Suspense fallback={null}>{showJourney3D && <Journey3D />}</Suspense>
        </div>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}