// importados na ordem da página: o CSS de cada seção entra nessa mesma ordem
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Nav } from './components/layout/Nav';
import { Hero } from './components/hero/Hero';
import { Skills } from './components/skills/Skills';
import { Projects } from './components/projects/Projects';
import { Stats } from './components/stats/Stats';
import { Statement } from './components/statement/Statement';
import { Experience } from './components/experience/Experience';
import { Testimonials } from './components/testimonials/Testimonials';
import { Certificates } from './components/certificates/Certificates';
import { Gallery } from './components/gallery/Gallery';
import { Contact } from './components/contact/Contact';
import { LightboxProvider } from './components/lightbox/Lightbox';
import { useEffect } from 'react';

/**
 * Abrir o site já com uma âncora (ex.: /#certificados) leva direto à seção.
 * No HTML estático o navegador fazia isso sozinho; no React a seção só existe depois
 * da primeira renderização, então o pulo é feito aqui.
 */
function useScrollToHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);
}

export function App() {
  useScrollToHash();
  return (
    <LightboxProvider>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <ScrollProgress />
      <Nav />
      <main id="conteudo">
        <Hero />
        <Skills />
        <Projects />
        <Stats />
        <Statement />
        <Experience />
        <Testimonials />
        <Certificates />
        <Gallery />
        <Contact />
      </main>
    </LightboxProvider>
  );
}
