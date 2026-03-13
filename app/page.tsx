import { Hero } from "@/components/home/Hero";
import { AuthorStrip } from "@/components/home/AuthorStrip";
import { FeaturedStories } from "@/components/home/FeaturedStories";
import { DestinationExplore } from "@/components/home/DestinationExplore";
import { PhotographyShowcase } from "@/components/home/PhotographyShowcase";
import { Newsletter } from "@/components/home/Newsletter";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <AuthorStrip />
      <FeaturedStories />
      <DestinationExplore />
      <PhotographyShowcase />
      <Newsletter />
    </div>
  );
}
