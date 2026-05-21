import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Projects } from '@/components/sections/projects';
import { Contact } from '@/components/sections/contact';

export default function Index() {
  return (
    <div className="flex flex-col gap-20">
      <Hero />
      <About />
      <Projects />
      <Contact />
    </div>
  );
}
