import React from 'react';
import { Navbar } from './components/navigation/Navbar';
import { CustomCursor } from './components/cursor/CustomCursor';
import { Hero } from './components/hero/Hero';
import { About } from './components/about/About';
import { Projects } from './components/projects/ProjectShowcase';
import { Experience } from './components/experience/Experience';
import { SkillEcosystem } from './components/skills/SkillEcosystem';
import { Process } from './components/process/Process';
import { Certifications } from './components/certifications/Certifications';
import { Education } from './components/education/Education';
import { Contact } from './components/contact/Contact';
function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <SkillEcosystem />
        <Process />
        <Certifications />
        <Education />
        <Contact />
      </main>
    </>
  );
}

export default App;
