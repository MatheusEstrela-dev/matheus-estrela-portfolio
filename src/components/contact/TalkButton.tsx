import { SITE, WHATSAPP_MSG, whatsappLink } from '../../data/site';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { Button } from '../ui/Button';

/**
 * O botão dourado "Falar comigo": abre a conversa direto no WhatsApp Business,
 * com a mensagem já escrita no idioma da página. Usado no menu e no contato.
 */
export function TalkButton({ arrow }: { arrow?: boolean }) {
  const { t } = useLang();
  const number = SITE.whatsapp.exibicao;
  return (
    <Button
      variant="primary"
      href={whatsappLink(t(WHATSAPP_MSG))}
      target="_blank"
      rel="noopener"
      title={`WhatsApp ${number}`}
      aria-label={`${t(UI.talkWhatsapp)} (${number})`}
      arrow={arrow}
    >
      {t(UI.talk)}
    </Button>
  );
}
