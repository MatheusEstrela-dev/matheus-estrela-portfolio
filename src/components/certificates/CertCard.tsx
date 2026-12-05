import type { CSSProperties } from 'react';
import type { Certificado } from '../../data/certificados';
import { cx } from '../../lib/css';
import { ShieldCheck, Trophy } from '../ui/Icons';

type Props = { cert: Certificado; hidden?: boolean; style?: CSSProperties };

/** Sem logo, mostra as duas primeiras letras do emissor. */
const monogram = (issuer: string) => (issuer || '?').replace(/[^\p{L}]/gu, '').slice(0, 2);

export function CertCard({ cert: c, hidden, style }: Props) {
  const verifiable = !!c.validar;
  const dateLabel = c.destaque ? 'Semestre' : c.tipo ? 'Concluído' : 'Emitido';

  return (
    <article
      className={cx('cert', c.titulo.startsWith('[') && 'cert--placeholder', c.destaque && 'cert--prize')}
      hidden={hidden}
      style={style}
    >
      <div className="cert__head">
        <span className="cert__logo">{c.logo ? <img src={c.logo} alt="" loading="lazy" /> : monogram(c.emissor)}</span>
        <span className="cert__issuer">{c.emissor}</span>
      </div>
      <h3>{c.titulo}</h3>
      <dl className="cert__meta">
        {c.tipo && <><dt>Tipo</dt><dd>{c.tipo}</dd></>}
        {c.papel && <><dt>Papel</dt><dd>{c.papel}</dd></>}
        {c.data && <><dt>{dateLabel}</dt><dd>{c.data}</dd></>}
        {c.expira && <><dt>Validade</dt><dd>{c.expira}</dd></>}
        {c.credencial && <><dt>Credencial</dt><dd>{c.credencial}</dd></>}
      </dl>
      <div className="cert__foot">
        {c.destaque
          ? <span className="badge badge--prize"><Trophy />Prêmio</span>
          : verifiable
            ? <span className="badge"><ShieldCheck />Verificável</span>
            : <span className="badge badge--pending"><ShieldCheck />Sem link público</span>}
        {verifiable
          ? <a className="cert__check" href={c.validar} target="_blank" rel="noopener">{c.rotulo || 'Validar'} ↗</a>
          : c.pdf && <a className="cert__check" href={c.pdf} target="_blank" rel="noopener">Ver certificado ↗</a>}
      </div>
    </article>
  );
}
