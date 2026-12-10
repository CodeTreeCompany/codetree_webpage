import React, { useEffect, useState } from 'react';
import Button from '../../common/button/Button';
import Modal from '../../common/ui/Modal';
import ContactForm from '../contact/ContactForm';
import HeroShowcase from './HeroShowcase';
import { useLang } from '../../../i18n/LanguageContext';
import styles from './Hero.module.css';

const Hero = () => {
  const { t } = useLang();
  const [isVisible, setIsVisible] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  useEffect(() => {
    // Trigger animations when component mounts
    setIsVisible(true);
  }, []);

  const openContactModal = () => {
    setIsContactModalOpen(true);
  };

  const closeContactModal = () => {
    setIsContactModalOpen(false);
  };

  const handleViewServices = () => {
    window.location.href = '/servicios';
  };

  return (
    <>
      <section className={styles.hero}>
        {/* Full-bleed 3D backdrop: perspective grid floor, light orbs, particles */}
        <div className={styles.heroBg} aria-hidden="true">
          <div className={styles.floor} />
          <div className={`${styles.orb} ${styles.orbA}`} />
          <div className={`${styles.orb} ${styles.orbB}`} />
          <div className={`${styles.orb} ${styles.orbC}`} />
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              className={styles.particle}
              style={{
                left: `${5 + ((i * 53) % 90)}%`,
                width: `${2 + (i % 3)}px`,
                animationDuration: `${9 + (i % 5) * 2}s`,
                animationDelay: `${i * -0.9}s`,
              }}
            />
          ))}
        </div>
        <div className={styles.heroContainer}>
          {/* Left Content */}
          <div className={`${styles.heroContent} ${isVisible ? styles.animateIn : ''}`}>
            
            <h1 className={styles.title}>
              {t({ es: 'Transformamos tus ideas en', en: 'We turn your ideas into' })}
              <span className={`${styles.gradientText} gradient-flow`}> {t({ es: 'soluciones tecnológicas', en: 'technology solutions' })}</span>
            </h1>
            
            <p className={styles.description}>
              {t({
                es: 'En CodeTree desarrollamos software a medida, aplicaciones web y móviles con las últimas tecnologías. Impulsamos tu negocio hacia la transformación digital.',
                en: 'At CodeTree we build custom software and web and mobile apps with modern technology. We move your business forward into the digital world.',
              })}
            </p>
            
            <div className={styles.ctaButtons}>
              <Button variant="primary" size="lg" onClick={openContactModal}>
                {t({ es: 'Comenzar Proyecto', en: 'Start a Project' })}
              </Button>
              <Button variant="outline" size="lg" onClick={handleViewServices}>
                {t({ es: 'Ver Servicios', en: 'View Services' })}
              </Button>
            </div>
            
            <div className={styles.stats}>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>50+</span>
                <span className={styles.statLabel}>{t({ es: 'Proyectos Exitosos', en: 'Successful Projects' })}</span>
              </div>
              <div className={styles.statDivider}></div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>30+</span>
                <span className={styles.statLabel}>{t({ es: 'Clientes Satisfechos', en: 'Happy Clients' })}</span>
              </div>
              <div className={styles.statDivider}></div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>5+</span>
                <span className={styles.statLabel}>{t({ es: 'Años de Experiencia', en: 'Years of Experience' })}</span>
              </div>
            </div>
          </div>
          
          {/* Right Content - Animated code tree */}
          <div className={`${styles.heroMedia} ${isVisible ? styles.animateIn : ''}`}>
            <div className={styles.stageWrap}>
              <HeroShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Modal */}
      <Modal isOpen={isContactModalOpen} onClose={closeContactModal} title={t({ es: 'Contáctanos', en: 'Contact us' })}>
        <ContactForm isModal={true} onSuccess={closeContactModal} />
      </Modal>
    </>
  );
};

export default Hero;