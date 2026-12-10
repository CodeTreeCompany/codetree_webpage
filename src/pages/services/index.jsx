// src/pages/services/index.jsx
// /servicios, modeled on a scroll story:
// 1. ServicesHero: dashboard rises out of the dark, leaves drift, then one
//    leaf zooms to fill the screen and opens into a sky with the statement
// 2. Bento grid of the 10 services (problem first) that assembles from a scatter
// 3. How we work
// 4. Closing ring that tightens around the call to action
import React, { useEffect, useRef, useState } from 'react';
import { FaTimes, FaCheckCircle, FaClock, FaArrowRight, FaExclamationTriangle } from 'react-icons/fa';
import HowWeWork from '../../components/sections/how_we_work/HowWeWork';
import Modal from '../../components/common/ui/Modal';
import ContactForm from '../../components/sections/contact/ContactForm';
import FloatingShapes from '../../components/common/shapes/FloatingShapes';
import { localizeServices } from '../../data/services_data';
import ServicesHero from './ServicesHero';
import Leaf from './Leaf';
import styles from './Services.module.css';
import ps from './ServicesPage.module.css';
import { useLang } from '../../i18n/LanguageContext';

// 3-column bento: these cards span two columns
const WIDE = new Set([0, 6]);

// Scatter offsets the cards fly in from
const scatter = (i) => ({
  '--sx': `${((i * 53) % 9 - 4) * 9}vw`,
  '--sy': `${((i * 31) % 7 - 3) * 12}vh`,
  '--sr': `${((i * 47) % 11 - 5) * 7}deg`,
  '--i': i,
});

const useInView = (threshold = 0.2, once = true) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, once]);
  return [ref, inView];
};

const Services = () => {
  const { t, lang } = useLang();
  const SERVICES = localizeServices(lang);
  const [selectedId, setSelectedId] = useState(null);
  const selectedService = SERVICES.find((s) => s.id === selectedId) || null;
  const [contactOpen, setContactOpen] = useState(false);
  const [gridRef, gridIn] = useInView(0.08);
  const [ringRef, ringIn] = useInView(0.35);

  const openServiceModal = (service) => {
    setSelectedId(service.id);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedId(null);
    document.body.style.overflow = 'unset';
  };

  const scrollToGrid = () => {
    document.getElementById('lista-servicios')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <ServicesHero onExplore={scrollToGrid} onContact={() => setContactOpen(true)} />

      <section id="lista-servicios" className={`${ps.gridSection} shape-host`}>
        <FloatingShapes layout="section" />
        <div className={ps.container}>
          <div className={ps.gridHead}>
            <span className={ps.eyebrow}>{t({ es: 'Nuestros servicios', en: 'Our services' })}</span>
            <h2 className={ps.gridTitle}>
              {t({ es: 'Cada servicio empieza por', en: 'Every service starts with' })} <span>{t({ es: 'un problema real', en: 'a real problem' })}</span>
            </h2>
            <p className={ps.gridLead}>
              {t({ es: 'Elige el que se parece a lo que vive tu negocio hoy y descubre cómo lo resolvemos.', en: 'Pick the one that looks like what your business is going through today and see how we solve it.' })}
            </p>
          </div>

          <div ref={gridRef} className={`${ps.bento} ${gridIn ? ps.assembled : ''}`}>
            {SERVICES.map((service, i) => (
              <button
                key={service.id}
                type="button"
                className={`${ps.card} ${WIDE.has(i) ? ps.wide : ''}`}
                style={{ ...scatter(i), '--c': service.color }}
                onClick={() => openServiceModal(service)}
                data-spotlight
              >
                {WIDE.has(i) && <Leaf className={ps.cardLeaf} />}
                <span className={ps.cardTop}>
                  <span className={ps.orb}>
                    <service.icon />
                  </span>
                  <span className={ps.cardNum}>{String(i + 1).padStart(2, '0')}</span>
                </span>
                <span className={ps.problem}>
                  <FaExclamationTriangle /> {service.problem}
                </span>
                <span className={ps.cardTitle}>{service.title}</span>
                <span className={ps.cardText}>{service.description}</span>
                <span className={ps.chips}>
                  {service.features.slice(0, WIDE.has(i) ? 4 : 3).map((f) => (
                    <span key={f}>{f}</span>
                  ))}
                </span>
                <span className={ps.more}>
                  {t({ es: 'Cómo lo resolvemos', en: 'How we solve it' })} <FaArrowRight />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <HowWeWork />

      <section ref={ringRef} className={`${ps.ringSection} ${ringIn ? ps.ringClosed : ''}`}>
        <div className={ps.ring} aria-hidden="true" />
        <div className={ps.ringContent}>
          <span className={ps.mark} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <h2 className={ps.ringTitle}>{t({ es: '¿Listo para resolverlo?', en: 'Ready to solve it?' })}</h2>
          <p className={ps.ringText}>{t({ es: 'Cuéntanos tu problema y te proponemos la solución.', en: 'Tell us your problem and we will propose the solution.' })}</p>
          <button type="button" className={ps.ringBtn} onClick={() => setContactOpen(true)}>
            {t({ es: 'Hablemos de tu proyecto', en: 'Let’s talk about your project' })} <FaArrowRight />
          </button>
        </div>
      </section>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={closeModal}>
              <FaTimes />
            </button>

            <div className={styles.modalHeader} style={{ background: selectedService.gradient }}>
              <div className={styles.modalIcon}>
                <selectedService.icon />
              </div>
              <div className={styles.modalTitleInfo}>
                <h2>{selectedService.title}</h2>
                <p>{selectedService.description}</p>
              </div>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.modalSection}>
                <h3>{t({ es: 'Descripción', en: 'Description' })}</h3>
                <p>{selectedService.fullDescription}</p>
              </div>

              <div className={styles.modalSection}>
                <h3>{t({ es: 'Características principales', en: 'Key features' })}</h3>
                <div className={styles.modalFeatures}>
                  {selectedService.features.map((feature, idx) => (
                    <div key={idx} className={styles.modalFeature}>
                      <FaCheckCircle style={{ color: selectedService.color }} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.modalSection}>
                <h3>{t({ es: 'Hoja de ruta', en: 'Roadmap' })}</h3>
                <div className={styles.modalRoadmap}>
                  {selectedService.roadmap.map((step, idx) => (
                    <div key={idx} className={styles.modalRoadmapStep}>
                      <div className={styles.roadmapDot} style={{ background: selectedService.color }}></div>
                      <div className={styles.roadmapContent}>
                        <div className={styles.roadmapHeader}>
                          <strong>{step.phase}</strong>
                          <span className={styles.roadmapDuration}>
                            <FaClock /> {step.duration}
                          </span>
                        </div>
                        <p>{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.modalFooter}>
              
            </div>
          </div>
        </div>
      )}
      <Modal isOpen={contactOpen} onClose={() => setContactOpen(false)} title={t({ es: 'Contáctanos', en: 'Contact us' })}>
        <ContactForm isModal={true} onSuccess={() => setContactOpen(false)} />
      </Modal>
    </>
  );
};

export default Services;
