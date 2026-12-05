import { SKILLS } from '../../data/skills';
import { useInView } from '../../hooks/useInView';
import { cx, stagger } from '../../lib/css';
import { Section } from '../ui/Section';
import './Skills.css';

export function Skills() {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <Section id="skills" eyebrow="/skills" title="O que eu sei fazer bem" titleId="skills-h"
      lead="Cada linha leva ao projeto onde isso está rodando de verdade.">
      <div className={cx('skills', inView && 'is-in')} data-stagger ref={ref}>
        {SKILLS.map((s, i) => (
          <a className="skill" href={s.href} key={s.cmd} style={stagger(i)}>
            <span className="skill__cmd"><span>/</span>{s.cmd}</span>
            <span className="skill__desc">{s.descricao}</span>
            <span className="skill__arrow" aria-hidden="true">→</span>
          </a>
        ))}
      </div>
    </Section>
  );
}
