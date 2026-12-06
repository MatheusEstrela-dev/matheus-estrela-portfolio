import { PROJETOS } from '../../data/projetos';
import { keyOf } from '../../i18n/lang';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { Section } from '../ui/Section';
import { ProjectCard } from './ProjectCard';
import './Projects.css';

const SPAN = { wide: 6, half: 3, third: 2 } as const;

export function Projects() {
  const { t } = useLang();
  // cada card entra 80ms depois do vizinho da esquerda na mesma linha do grid de 6 colunas
  let col = 0;
  return (
    <Section id="projetos" eyebrow={t(UI.projectsEyebrow)} title={t(UI.projectsTitle)} titleId="projetos-h">
      <div className="projects">
        {PROJETOS.map(p => {
          const span = SPAN[p.tamanho];
          const delay = (col / span) * 80;
          col = (col + span) % 6;
          return <ProjectCard key={keyOf(p.nome)} projeto={p} delay={delay} />;
        })}
      </div>
    </Section>
  );
}
