/*
 * Fila de digitação do <TypeText>: as linhas que entram na tela digitam uma de cada vez, na ordem
 * em que aparecem na página, como a saída de um terminal. Se a fila acumula (rolagem rápida),
 * quem começa recebe o tamanho da fila e digita mais depressa, para o texto não ficar para trás.
 * Uma linha que já passou para cima da tela enquanto esperava não digita: aparece pronta na hora.
 */

type Entry = {
  el: Element;
  /** começa a digitar; backlog = quantas linhas ainda esperam; chame done() ao terminar.
   *  skip: a linha já saiu da tela por cima, então mostre o texto inteiro sem digitar */
  start: (backlog: number, done: () => void, skip: boolean) => void;
};

const GAP = 90; // pausa entre uma linha e a próxima, em ms
const pending: Entry[] = [];
let busy = false;

export function enqueueTyping(entry: Entry) {
  pending.push(entry);
  if (!busy) next();
}

/** Tira da fila uma linha que ainda não começou (o componente saiu da tela ou foi desmontado). */
export function cancelTyping(el: Element) {
  const i = pending.findIndex(p => p.el === el);
  if (i >= 0) pending.splice(i, 1);
}

function next() {
  if (!pending.length) { busy = false; return; }
  busy = true;
  // a primeira da página entre as que esperam
  pending.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  const entry = pending.shift()!;
  const skip = entry.el.getBoundingClientRect().bottom < 0;
  let finished = false;
  entry.start(pending.length, () => {
    if (finished) return;
    finished = true;
    if (skip) next(); else window.setTimeout(next, GAP);
  }, skip);
}
