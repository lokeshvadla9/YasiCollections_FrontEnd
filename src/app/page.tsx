import Hero from "@/components/home/Hero";
import CollectionsGrid from "@/components/home/CollectionsGrid";
import NewArrivals from "@/components/home/NewArrivals";
import StoryBlock from "@/components/home/StoryBlock";

export default function Home() {
  return (
    <main className="flex-1 w-full bg-brand-cream dark:bg-brand-dark">
      {/* Cinematic Hero Drape section */}
      <Hero />

      {/* Asymmetric Curated Collections Grid */}
      <CollectionsGrid />

      {/* Dynamic Product Showcase (Hover dual image quick-add) */}
      <NewArrivals />

      {/* Heritage Story Block (weaver trust-building narrative) */}
      <StoryBlock />
    </main>
  );
}
