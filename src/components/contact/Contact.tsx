import { useEffect, useState } from 'react';
import { SITE } from '../../data/site';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { Button } from '../ui/Button';
import { Mail } from '../ui/Icons';
import { Reveal } from '../ui/Reveal';
import { TalkButton } from './TalkButton';
import './Contact.css';

/**
 * O ano do rodapé: o HTML pronto vem com o ano do build e, no navegador, troca pelo ano atual
 * do visitante. Assim vira sozinho em janeiro, mesmo sem um deploy novo.
 */
function useCurrentYear() {
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);
  return year;
}

export function Contact() {
  const { t } = useLang();
  const year = useCurrentYear();
  return (
    <section className="contact" id="contato" aria-labelledby="contato-h">
      <div className="wrap">
        <Reveal as="h2" id="contato-h">{t(UI.contactTitle)}</Reveal>
        <Reveal className="contact__row" delay={100}>
          <TalkButton arrow />
          {/* e-mail para quem não usa WhatsApp (recrutadores de fora, principalmente) */}
          <Button href={`mailto:${SITE.email}?subject=${encodeURIComponent(t(UI.emailSubject))}`} aria-label={`${t(UI.emailLabel)} ${SITE.email}`}>
            <Mail />{SITE.email}
          </Button>
          <Button href={SITE.linkedin}>LinkedIn</Button>
          <Button href={SITE.github}>GitHub</Button>
        </Reveal>
        <footer className="footer">
          <span>© {year} Matheus Estrela · Belo Horizonte</span>
          <span>{t(UI.trademarks)}</span>
        </footer>
      </div>
    </section>
  );
}
