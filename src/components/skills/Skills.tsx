import { SKILLS } from '../../data/skills';
import { useInView } from '../../hooks/useInView';
import { keyOf } from '../../i18n/lang';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { cx, stagger } from '../../lib/css';
import { Section } from '../ui/Section';
import './Skills.css';

export function Skills() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const { t } = useLang();
  return (
    <Section id="skills" eyebrow="/skills" title={t(UI.skillsTitle)} titleId="skills-h" lead={t(UI.skillsLead)}>
      <div className={cx('skills', inView && 'is-in')} data-stagger ref={ref}>
        {SKILLS.map((s, i) => (
          <a className="skill" href={s.href} key={keyOf(s.cmd)} style={stagger(i)}>
            <span className="skill__cmd"><span>/</span>{t(s.cmd)}</span>
            <span className="skill__desc">{t(s.descricao)}</span>
            <span className="skill__arrow" aria-hidden="true">→</span>
          </a>
        ))}
      </div>
    </Section>
  );
}
