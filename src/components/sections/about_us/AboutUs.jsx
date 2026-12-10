// src/components/sections/AboutUs/AboutUs.jsx
import React, { useEffect, useState, useRef } from 'react';
import styles from './AboutUs.module.css';
import FloatingShapes from '../../common/shapes/FloatingShapes';
import MissionVision from './MissionVision';
import OurValues from './OurValues';
import { useLang } from '../../../i18n/LanguageContext';

const AboutUs = () => {
  const { t } = useLang();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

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