import { createContext, useContext } from 'react';

/** Uma foto que o visualizador mostra: "cat" é a linha dourada, "cap" a legenda (cai no alt se vazia). */
export type LightboxItem = { src: string; alt: string; cat?: string; cap?: string };

export type LightboxApi = {
  /** abre o visualizador nesta lista de fotos, começando pela de índice "index" */
  open: (items: LightboxItem[], index: number) => void;
};

export const LightboxContext = createContext<LightboxApi | null>(null);

export function useLightbox() {
  const api = useContext(LightboxContext);
  if (!api) throw new Error('useLightbox precisa estar dentro de <LightboxProvider>');
  return api;
}
