import { Reveal } from './Reveal';
import './Filters.css';

type Props = {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  /** contagem ao lado de cada opção (opcional) */
  counts?: Record<string, number>;
};

/** A fila de botões de filtro (pílulas). O ativo fica dourado via aria-pressed. */
export function Filters({ label, options, value, onChange, counts }: Props) {
  return (
    <Reveal className="filters" role="group" aria-label={label}>
      {options.map(option => (
        <button key={option} className="filter" type="button" aria-pressed={option === value} onClick={() => onChange(option)}>
          {option}
          {counts && <span className="filter__n">{counts[option] ?? 0}</span>}
        </button>
      ))}
    </Reveal>
  );
}
