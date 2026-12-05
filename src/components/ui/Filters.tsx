import { Reveal } from './Reveal';
import './Filters.css';

export type FilterOption = { value: string; label: string; count?: number };

type Props = {
  label: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
};

/** A fila de botões de filtro (pílulas). O ativo fica dourado via aria-pressed. */
export function Filters({ label, options, value, onChange }: Props) {
  return (
    <Reveal className="filters" role="group" aria-label={label}>
      {options.map(option => (
        <button key={option.value} className="filter" type="button" aria-pressed={option.value === value} onClick={() => onChange(option.value)}>
          {option.label}
          {option.count != null && <span className="filter__n">{option.count}</span>}
        </button>
      ))}
    </Reveal>
  );
}
