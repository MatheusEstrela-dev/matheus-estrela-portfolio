import { SITE } from '../../data/site';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { TalkButton } from './TalkButton';
import './Contact.css';

export function Contact() {
  const { t } = useLang();
  return (
    <section className="contact" id="contato" aria-labelledby="contato-h">
      <div className="wrap">
        <Reveal as="h2" id="contato-h">{t(UI.contactTitle)}</Reveal>
        <Reveal className="contact__row" delay={100}>
          <TalkButton arrow />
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
