import React, { useState, useEffect } from 'react';
import Button from '../button/Button';
import Modal from '../ui/Modal';
import ContactForm from '../../sections/contact/ContactForm';
import { useLang, LanguageToggle } from '../../../i18n/LanguageContext';
import styles from './Header.module.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const { t } = useLang();

  const navItems = [
    { label: t({ es: 'Inicio', en: 'Home' }), href: '/' },
    { label: t({ es: 'Acerca de nosotros', en: 'About us' }), href: '/#about' },
    { label: t({ es: 'Servicios', en: 'Services' }), href: '/servicios' },
    { label: t({ es: 'Proyectos', en: 'Projects' }), href: '/proyectos' },
    { label: t({ es: '¿Por qué elegirnos?', en: 'Why us?' }), href: '/#why-us' },
  ];
  const contactLabel = t({ es: 'Contáctanos', en: 'Contact us' });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const openContactModal = () => {
    setIsContactModalOpen(true);
  };

  const closeContactModal = () => {
    setIsContactModalOpen(false);
  };

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
        <nav className={styles.navbar}>
          <div className={styles.logo}>
            <a href="/" className={styles.logoLink}>
              <img 
                src="/assets/logo.svg" 
                alt="CodeTree Logo" 
                className={styles.logoImage}
              />
              <span className={styles.logoText}>
                Code<span className={styles.logoHighlight}>Tree</span>
              </span>
            </a>
          </div>

          <ul className={styles.navLinks}>
            {navItems.map((item, index) => (
              <li key={index}>
                <a href={item.href} className={styles.navLink}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <LanguageToggle className={styles.langToggle} />

          <div className={styles.contactBtn}>
            <Button variant="primary" size="md" onClick={openContactModal}>
              {contactLabel}
            </Button>
          </div>

          <button
            className={`${styles.hamburger} ${isMenuOpen ? styles.active : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={t({ es: 'Abrir menú', en: 'Toggle menu' })}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>

        <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.open : ''}`}>
          <ul className={styles.mobileNavLinks}>
            {navItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  className={styles.mobileNavLink}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className={styles.mobileBtnWrapper}>
              <Button variant="primary" size="lg" fullWidth onClick={openContactModal}>
                {contactLabel}
              </Button>
            </li>
          </ul>
        </div>
      </header>

      <Modal isOpen={isContactModalOpen} onClose={closeContactModal} title={contactLabel}>
        <ContactForm isModal={true} onSuccess={closeContactModal} />
      </Modal>
    </>
  );
};

export default Header;