import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type Ref } from 'react';
import { cx, vars } from '../../lib/css';
import './Photo.css';

type Props = {
  src: string;
  alt: string;
  /** ponto de foco do recorte, ex.: "50% 30%" */
  pos?: string;
  onOpen: () => void;
  /** o que o leitor de tela anuncia no botão (ex.: "Ampliar: legenda"); padrão: o alt */
  label?: string;
  className?: string;
  style?: CSSProperties;
  hidden?: boolean;
  /** a foto aparece suavemente só depois de carregar, sobre a cor de fundo */
  fadeIn?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
};

/** Uma foto clicável que abre o visualizador. */
export function PhotoButton({ src, alt, pos, onOpen, label, className, style, hidden, fadeIn, children, ref }: Props) {
  const img = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // foto que já veio do cache não dispara onLoad depois de montar
  useEffect(() => {
    if (img.current?.complete && img.current.naturalWidth) setLoaded(true);
  }, []);

  return (
    <button
      ref={ref}
      className={cx('photo', className)}
      type="button"
      style={vars({ '--pos': pos ?? '50% 50%' }, style)}
      aria-label={label ?? alt}
      hidden={hidden}
      onClick={onOpen}
    >
      <img
        ref={img}
        src={src}
        alt={alt}
        loading="lazy"
        decoding={fadeIn ? 'async' : undefined}
        className={fadeIn && loaded ? 'is-loaded' : undefined}
        onLoad={fadeIn ? () => setLoaded(true) : undefined}
      />
      {children}
    </button>
  );
}
