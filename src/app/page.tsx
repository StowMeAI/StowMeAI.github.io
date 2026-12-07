import { Connect, Footer, SignupSection } from "@/components/site-sections";
import { Events } from "@/components/events";
import { Header } from "@/components/header";
import { Privacy } from "@/components/privacy";
import { Hero } from "@/components/hero";
import { ScrollStory } from "@/components/scroll-story";
import { Vision } from "@/components/vision";
import { VoiceNote } from "@/components/voice-note";

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{ ticket?: string | string[] }>;
}) {
  return (
    <>
      <Header />
      <main id="content">
        <Hero />
        <ScrollStory />
        <Events />
        <VoiceNote />
        <Vision />
        <Privacy />
        <SignupSection searchParams={searchParams} />
        <Connect />
      </main>
      <Footer />
    </>
  );
}
