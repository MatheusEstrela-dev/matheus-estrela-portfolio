import { useEffect } from 'react';
import { SITE, STACK } from '../../data/site';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { vars } from '../../lib/css';
import { Button } from '../ui/Button';
import { Trophy } from '../ui/Icons';
import './Hero.css';

const d = (ms: number) => vars({ '--d': `${ms}ms` });

export function Hero() {
  const { lang, t } = useLang();

  // a entrada do hero roda uma vez. No site publicado o script do index.html já fez isso;
  // no `npm run dev` (página sem pré-renderização) quem faz é este efeito.
  useEffect(() => {
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => document.documentElement.classList.add('loaded'));
    });
    return () => { cancelAnimationFrame(outer); cancelAnimationFrame(inner); };
  }, []);

  return (
    <section className="hero" id="topo" aria-labelledby="hero-h">
      <div className="wrap hero__grid">
        <div>
          <p className="eyebrow" data-in style={d(0)}>{t(UI.heroEyebrow)}</p>
          <h1 id="hero-h">
            <span className="line"><span style={d(80)}>{t(UI.heroLine1)}</span></span>
            <span className="line"><span style={d(160)}>{t(UI.heroLine2)}</span></span>
            <span className="line"><span className="gold" style={d(240)}>{t(UI.heroLine3)}</span></span>
          </h1>
          <p className="hero__lead" data-in style={d(420)}>
            {lang === 'en'
              ? <>I'm <strong>Matheus Estrela</strong>, a full stack developer and software architect, responsible for the <strong>new SDC</strong>, the Minas Gerais Civil Defense system, built with Laravel, Vue and Swoole.</>
              : <>Sou <strong>Matheus Estrela</strong>, dev full stack e arquiteto de software, responsável pelo <strong>novo SDC</strong>, o sistema da Defesa Civil de Minas Gerais, em Laravel, Vue e Swoole.</>}
          </p>
          <div className="hero__actions" data-in style={d(500)}>
            <Button variant="primary" href="#projetos" arrow>{t(UI.seeProjects)}</Button>
            <Button href={SITE.github}>GitHub</Button>
          </div>
          <ul className="hero__stack" aria-label={t(UI.stackLabel)}>
            {STACK.map((tech, i) => (
              <li className="tech" key={tech.src} style={vars({ '--i': i })}>
                <img src={tech.src} alt="" width={16} height={16} />
                {tech.nome}
              </li>
            ))}
          </ul>
        </div>
        <Portrait />
      </div>
    </section>
  );
}

const PORTRAIT_SRCSET = '/fotos/perfil-420.webp 420w, /fotos/perfil-840.webp 840w, /fotos/perfil.webp 1000w';
// no celular a foto tem min(260px, 70% da tela); no desktop, até 420px
const PORTRAIT_SIZES = '(max-width: 860px) min(260px, 70vw), 420px';

function Portrait() {
  const { t } = useLang();
  return (
    <div className="portrait" style={d(200)}>
      <div className="portrait__light" aria-hidden="true" />
      <div className="portrait__ring" aria-hidden="true" />
      {/* foto do hero: public/fotos/perfil.webp (1000x1000, recortada em círculo pelo CSS), mais as
          versões perfil-420 e perfil-840 para o navegador baixar só o tamanho que a tela precisa.
          Para trocar, salve outra quadrada com o mesmo nome e gere as duas versões menores.
          O mesmo srcSet/sizes está no <link rel="preload"> do index.html. */}
      <img
        src="/fotos/perfil-840.webp"
        srcSet={PORTRAIT_SRCSET}
        sizes={PORTRAIT_SIZES}
        alt={t(UI.portraitAlt)}
        width={1000}
        height={1000}
        fetchPriority="high"
      />
      <a className="portrait__chip" href="#certificados"><Trophy className="chip-ic" />{t(UI.awardChip)}</a>
    </div>
  );
}
