import { NAV_LINKS } from '../../data/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { TalkButton } from '../contact/TalkButton';
import { LogoStar } from '../ui/Icons';
import { LangSwitch } from './LangSwitch';
import './Nav.css';

// o contato entra na conta só para desligar o menu quando ele chega (não tem aba própria)
const SPY = [...NAV_LINKS.map(l => l.href), '#contato'];

export function Nav() {
  // qual aba fica dourada: nenhuma no hero (antes de Skills) e nenhuma no contato (depois de Fotos)
  const current = useActiveSection(SPY);
  const active = current === '#contato' ? null : current;
  const { t } = useLang();
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="logo" href="#topo" aria-label={t(UI.logoLabel)}>
          <LogoStar className="logo__star" />
          <span>matheus<b>.</b>dev</span>
        </a>
        <nav className="nav__links" aria-label={t(UI.navLabel)}>
          {NAV_LINKS.map(link => (
            <a key={link.href} href={link.href} aria-current={link.href === active ? 'true' : undefined}>{t(link.label)}</a>
          ))}
        </nav>
        <div className="nav__actions">
          <LangSwitch />
          <TalkButton />
        </div>
      </div>
    </header>
  );
}
