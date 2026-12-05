import { SITE, WHATSAPP_MSG, whatsappLink } from '../../data/site';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { Button } from '../ui/Button';
import { Chat } from '../ui/Icons';
import { Reveal } from '../ui/Reveal';
import './Contact.css';

export function Contact() {
  const { t } = useLang();
  return (
    <section className="contact" id="contato" aria-labelledby="contato-h">
      <div className="wrap">
        <Reveal as="h2" id="contato-h">{t(UI.contactTitle)}</Reveal>
        <Reveal className="contact__row" delay={100}>
          <Button variant="primary" href={`mailto:${SITE.email}`} arrow>{t(UI.talk)}</Button>
          <Button variant="whatsapp" href={whatsappLink(t(WHATSAPP_MSG))} target="_blank" rel="noopener"
            aria-label={`WhatsApp ${SITE.whatsapp.exibicao}`}>
            <Chat />WhatsApp <span className="btn__sub">{SITE.whatsapp.exibicao}</span>
          </Button>
          <Button href={SITE.linkedin}>LinkedIn</Button>
          <Button href={SITE.github}>GitHub</Button>
        </Reveal>
        <footer className="footer">
          {/* o ano vem do build; se virar o ano antes do próximo deploy, o React não reclama */}
          <span suppressHydrationWarning>© {new Date().getFullYear()} Matheus Estrela · Belo Horizonte</span>
          <span>{t(UI.trademarks)}</span>
        </footer>
      </div>
    </section>
  );
}
