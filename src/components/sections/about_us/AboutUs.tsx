import styles from './AboutUs.module.css';
import FloatingShapes from '../../common/shapes/FloatingShapes';
import MissionVision from './MissionVision';
import OurValues from './OurValues';
import { useInView } from '../../../utils/useInView';
import { useLang } from '../../../i18n/lang';

const AboutUs = () => {
  const { t } = useLang();
  const [sectionRef, isVisible] = useInView<HTMLElement>(0.1, true);

  return (
    <section ref={sectionRef} className={`${styles.aboutUs} shape-host`}>
      <FloatingShapes layout="section" />
      <div className={styles.container}>
        {/* Slogan */}
        <div className={`${styles.slogan} ${isVisible ? styles.animateIn : ''}`}>
          <span className={styles.sloganText}>
            {t({ es: '"Sembramos software, cosechamos éxito."', en: '"We plant software, we harvest success."' })}
          </span>
        </div>

        {/* Description */}
        <div className={`${styles.description} ${isVisible ? styles.animateIn : ''}`}>
          <p>
            {t({
              es: 'Empresa tecnológica especializada en el desarrollo de software personalizado, automatización e inteligencia artificial, que genera soluciones innovadoras, confiables y escalables.',
              en: 'A technology company specialised in custom software development, automation and artificial intelligence, creating innovative, reliable and scalable solutions.',
            })}
          </p>
        </div>

        {/* Mission & Vision */}
        <MissionVision />

        {/* Values */}
        <OurValues />
      </div>
    </section>
  );
};

export default AboutUs;
