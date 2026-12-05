import type { CSSProperties } from 'react';
import type { Certificado } from '../../data/certificados';
import { keyOf } from '../../i18n/lang';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { cx } from '../../lib/css';
import { ShieldCheck, Trophy } from '../ui/Icons';

type Props = { cert: Certificado; hidden?: boolean; style?: CSSProperties };

/** Sem logo, mostra as duas primeiras letras do emissor. */
const monogram = (issuer: string) => (issuer || '?').replace(/[^\p{L}]/gu, '').slice(0, 2);

export function CertCard({ cert: c, hidden, style }: Props) {
  const { t } = useLang();
  const verifiable = !!c.validar;
  const dateLabel = c.destaque ? UI.semester : c.tipo ? UI.completed : UI.issued;

  return (
    <article
      className={cx('cert', keyOf(c.titulo).startsWith('[') && 'cert--placeholder', c.destaque && 'cert--prize')}
      hidden={hidden}
      style={style}
    >
      <div className="cert__head">
        <span className="cert__logo">{c.logo ? <img src={c.logo} alt="" loading="lazy" /> : monogram(keyOf(c.emissor))}</span>
        <span className="cert__issuer">{t(c.emissor)}</span>
      </div>
      <h3>{t(c.titulo)}</h3>
      <dl className="cert__meta">
        {c.tipo && <><dt>{t(UI.type)}</dt><dd>{t(c.tipo)}</dd></>}
        {c.papel && <><dt>{t(UI.role)}</dt><dd>{t(c.papel)}</dd></>}
        {c.data && <><dt>{t(dateLabel)}</dt><dd>{t(c.data)}</dd></>}
        {c.expira && <><dt>{t(UI.validity)}</dt><dd>{t(c.expira)}</dd></>}
        {c.credencial && <><dt>{t(UI.credential)}</dt><dd>{c.credencial}</dd></>}
      </dl>
      <div className="cert__foot">
        {c.destaque
          ? <span className="badge badge--prize"><Trophy />{t(UI.award)}</span>
          : verifiable
            ? <span className="badge"><ShieldCheck />{t(UI.verifiable)}</span>
            : <span className="badge badge--pending"><ShieldCheck />{t(UI.noPublicLink)}</span>}
        {verifiable
          ? <a className="cert__check" href={c.validar} target="_blank" rel="noopener">{t(c.rotulo ?? UI.verify)} ↗</a>
          : c.pdf && <a className="cert__check" href={c.pdf} target="_blank" rel="noopener">{t(UI.viewCertificate)} ↗</a>}
      </div>
    </article>
  );
}
