import { useState } from 'react';
import { NAV_LINKS } from '../../data/site';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import { Button } from '../ui/Button';
import { LogoStar } from '../ui/Icons';
import './Nav.css';

/**
 * Qual link do menu está ativo: a última seção cujo topo já passou de 40% da tela.
 * No hero (antes de /skills) e no contato (depois de /fotos) nenhum fica ativo.
 */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useScrollFrame(vh => {
    const line = vh * 0.4;
    let current: string | null = null;
    for (const { href } of NAV_LINKS) {
      const el = document.querySelector(href);
      if (el && el.getBoundingClientRect().top <= line) current = href;
    }
    const contact = document.getElementById('contato');
    if (contact && contact.getBoundingClientRect().top <= line) current = null;
    setActive(current);
  });
  return active;
}

export function Nav() {
  const active = useActiveSection();
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="logo" href="#topo" aria-label="Matheus Estrela, voltar ao início">
          <LogoStar className="logo__star" />
          <span>matheus<b>.</b>dev</span>
        </a>
        <nav className="nav__links" aria-label="Principal">
          {NAV_LINKS.map(link => (
            <a key={link.href} href={link.href} aria-current={link.href === active ? 'true' : undefined}>{link.label}</a>
          ))}
        </nav>
        <Button variant="primary" href="#contato">Falar comigo</Button>
      </div>
    </header>
  );
}
