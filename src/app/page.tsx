import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { Messages } from "@/components/Messages";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col gap-8 md:gap-16 pb-24">
      <Hero />
      <Experience />
      <Skills />
      <Education />
      <Messages />
      <Contact />

    </div>
  );
}
