import AboutHero from "@/components/about/AboutHero";
import OurStorySection from "@/components/about/OurStorySection";
import OurValues from "@/components/about/OurValues";
import MeetTheTeam from "@/components/about/MeetTheTeam";
import StatsBar from "@/components/about/StatsBar";

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <OurStorySection />
      <OurValues />
      <MeetTheTeam />
      <StatsBar />
    </main>
  );
}