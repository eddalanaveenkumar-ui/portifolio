import Hero from '../components/Hero';
import TechMarquee from '../components/TechMarquee';
import Projects from '../components/Projects';
import About from '../components/About';
import Skills from '../components/Skills';
import Timeline from '../components/Timeline';
import GitHubContributions from '../components/GitHubContributions';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import ChatBot from '../components/ChatBot';
import CursorGlow from '../components/CursorGlow';

export default function Home() {
  return (
    <main>
      <CursorGlow />
      <Hero />
      <TechMarquee />
      <Projects />
      <About />
      <Skills />
      <Timeline />
      <GitHubContributions />
      <Testimonials />
      <Contact />
      <ChatBot />
    </main>
  );
}
