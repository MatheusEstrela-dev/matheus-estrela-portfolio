import type { ReactNode } from 'react';
import { vars } from '../../lib/css';
import './Terminal.css';

/** Um terminal desenhado: as linhas entram uma a uma quando o card aparece; a última tem cursor. */
export function Terminal({ lines }: { lines: ReactNode[] }) {
  return (
    <div className="term">
      <div className="term__bar" aria-hidden="true"><i /><i /><i /></div>
      {lines.map((line, i) => (
        <span className="tl" key={i} style={vars({ '--i': i })}>
          {line}
          {i === lines.length - 1 && <i className="caret" />}
        </span>
      ))}
    </div>
  );
}
