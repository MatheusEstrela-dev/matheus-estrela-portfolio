import { SITE } from '../../data/site';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import './Contact.css';

export function Contact() {
  return (
    <section className="contact" id="contato" aria-labelledby="contato-h">
      <div className="wrap">
        <Reveal as="h2" id="contato-h">Tem um sistema que não pode cair?</Reveal>
        <Reveal className="contact__row" delay={100}>
          <Button variant="primary" href={`mailto:${SITE.email}`} arrow>Falar comigo</Button>
          <Button href={SITE.linkedin}>LinkedIn</Button>
          <Button href={SITE.github}>GitHub</Button>
        </Reveal>
        <footer className="footer">
          {/* o ano vem do build; se virar o ano antes do próximo deploy, o React não reclama */}
          <span suppressHydrationWarning>© {new Date().getFullYear()} Matheus Estrela · Belo Horizonte</span>
          <span>Nomes e logos de produtos são marcas de seus donos.</span>
        </footer>
      </div>
    </section>
  );
}
