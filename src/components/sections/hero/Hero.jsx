import React, { useEffect, useState } from 'react';
import Button from '../../common/button/Button';
import Modal from '../../common/ui/Modal';
import ContactForm from '../contact/ContactForm';
import HeroVisual from './HeroVisual';
import styles from './Hero.module.css';

const Hero = () => {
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
        <div className={styles.heroContainer}>
          {/* Left Content */}
          <div className={`${styles.heroContent} ${isVisible ? styles.animateIn : ''}`}>
            
            <h1 className={styles.title}>
              Transformamos tus ideas en 
              <span className={`${styles.gradientText} gradient-flow`}> soluciones tecnológicas</span>
            </h1>
            
            <p className={styles.description}>
              En CodeTree desarrollamos software a medida, aplicaciones web y móviles 
              con las últimas tecnologías. Impulsamos tu negocio hacia la transformación digital.
            </p>
            
            <div className={styles.ctaButtons}>
              <Button variant="primary" size="lg" onClick={openContactModal}>
                Comenzar Proyecto
              </Button>
              <Button variant="outline" size="lg" onClick={handleViewServices}>
                Ver Servicios
              </Button>
            </div>
            
            <div className={styles.stats}>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>50+</span>
                <span className={styles.statLabel}>Proyectos Exitosos</span>
              </div>
              <div className={styles.statDivider}></div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>30+</span>
                <span className={styles.statLabel}>Clientes Satisfechos</span>
              </div>
              <div className={styles.statDivider}></div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>5+</span>
                <span className={styles.statLabel}>Años de Experiencia</span>
              </div>
            </div>
          </div>
          
          {/* Right Content - Animated code tree */}
          <div className={`${styles.heroMedia} ${isVisible ? styles.animateIn : ''}`}>
            <HeroVisual />
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className={styles.scrollIndicator}>
          <span className={styles.scrollText}>Desplázate</span>
          <div className={styles.scrollMouse}>
            <div className={styles.scrollWheel}></div>
          </div>
        </div>
      </section>

      {/* Contact Modal */}
      <Modal isOpen={isContactModalOpen} onClose={closeContactModal} title="Contáctanos">
        <ContactForm isModal={true} onSuccess={closeContactModal} />
      </Modal>
    </>
  );
};

export default Hero;