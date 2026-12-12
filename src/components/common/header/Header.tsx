import { useState, useEffect } from 'react';
import { FaHome, FaLayerGroup, FaFolderOpen, FaUsers, FaCommentDots } from 'react-icons/fa';
import Button from '../button/Button';
import ContactModal from '../../sections/contact/ContactModal';
import { useLang, LanguageToggle } from '../../../i18n/lang';
import styles from './Header.module.css';

const Header = ({ pathname }: { pathname: string }) => {
  const [hash, setHash] = useState('');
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

  // App-style bottom bar on phones and tablets (replaces the hamburger menu)
  const tabs = [
    { label: t({ es: 'Inicio', en: 'Home' }), href: '/', Icon: FaHome, on: pathname === '/' && hash !== '#about' },
    { label: t({ es: 'Servicios', en: 'Services' }), href: '/servicios', Icon: FaLayerGroup, on: pathname.startsWith('/servicios') },
    null, // the raised contact button
    { label: t({ es: 'Proyectos', en: 'Projects' }), href: '/proyectos', Icon: FaFolderOpen, on: pathname.startsWith('/proyectos') },
    { label: t({ es: 'Nosotros', en: 'About' }), href: '/#about', Icon: FaUsers, on: pathname === '/' && hash === '#about' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Highlights "Nosotros" in the bottom bar after jumping to /#about
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    update();
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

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
                src="/assets/logo.webp" 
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

        </nav>

      </header>

      <nav className={styles.tabBar} aria-label={t({ es: 'Navegación principal', en: 'Main navigation' })}>
        {tabs.map((tab) =>
          tab === null ? (
            <button key="contact" type="button" className={styles.tabContact} onClick={openContactModal}>
              <span className={styles.tabContactIcon}>
                <FaCommentDots aria-hidden="true" />
              </span>
              <span className={styles.tabLabel}>{t({ es: 'Contacto', en: 'Contact' })}</span>
            </button>
          ) : (
            <a
              key={tab.href}
              href={tab.href}
              className={`${styles.tab} ${tab.on ? styles.tabOn : ''}`}
              aria-current={tab.on ? 'page' : undefined}
            >
              <tab.Icon className={styles.tabIcon} aria-hidden="true" />
              <span className={styles.tabLabel}>{tab.label}</span>
            </a>
          )
        )}
      </nav>

      <ContactModal isOpen={isContactModalOpen} onClose={closeContactModal} />
    </>
  );
};

export default Header;
