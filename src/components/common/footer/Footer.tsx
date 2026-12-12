import { lazy, Suspense, useState } from 'react';
import { 
  FaLinkedinIn,  
  FaFacebookF, 
  FaInstagram, 
  FaGithub,    
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { sendEmail } from '../../../utils/email';
import Modal from '../ui/Modal';
import { useLang } from '../../../i18n/lang';
import styles from './Footer.module.css';

// Long legal texts, only downloaded when opened
const TermsAndConditions = lazy(() => import('../ui/TermsAndConditions'));
const PrivacyPolicy = lazy(() => import('../ui/PrivacyPolicy'));
const CookiesPolicy = lazy(() => import('../ui/CookiesPolicy'));

type LegalModal = 'privacy' | 'terms' | 'cookies';

interface FooterItem {
  text: string;
  href: string;
  icon?: string;
  label?: string;
  isEmailInput?: boolean;
  isButton?: boolean;
  modal?: LegalModal;
}

const Footer = () => {
  const { t } = useLang();
  const [openModal, setOpenModal] = useState<LegalModal | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);

  const socialIcons = [
    { icon: FaLinkedinIn, url: 'https://www.linkedin.com/in/elmer-urbina-meneses-290a3b208/', label: 'LinkedIn' },
    { icon: FaFacebookF, url: 'https://www.facebook.com/share/1DzCvDjzUj/', label: 'Facebook' },
    { icon: FaInstagram, url: 'https://www.instagram.com/ct_hatomaster2026/', label: 'Instagram' },
    { icon: FaGithub, url: 'https://github.com/Foxomax', label: 'GitHub' }
  ];

  const footerSections: { title: string; items: FooterItem[] }[] = [
    {
      title: t({ es: 'Contacto', en: 'Contact' }),
      items: [
        { text: '+505 5789 3565', href: 'tel:+50557893565', icon: '📞' },
        { text: 'codetreecompany@gmail.com', href: 'mailto:codetreecompany@gmail.com', icon: '✉️' },
        { text: 'Jugalpa-Chontales', href: '#', icon: '📍' },
      ]
    },
    {
      title: t({ es: 'Boletín VIP', en: 'VIP Newsletter' }),
      items: [
        { text: t({ es: 'Correo Electrónico', en: 'Email address' }), href: '#', isEmailInput: true, label: t({ es: 'Correo Electrónico', en: 'Email address' }) },
        { text: t({ es: 'Regístrate', en: 'Sign up' }), href: '#', isButton: true },
      ]
    },
    {
      title: t({ es: 'Enlaces Rápidos', en: 'Quick Links' }),
      items: [
        { text: 'FAQ', href: '/faq' },
        { text: t({ es: 'Soporte', en: 'Support' }), href: '/support' },
        { text: t({ es: 'Carreras', en: 'Careers' }), href: '/carreras' },
      ]
    },
    {
      title: 'Legal',
      items: [
        { text: t({ es: 'Políticas de Privacidad', en: 'Privacy Policy' }), href: '/privacy', modal: 'privacy' },
        { text: t({ es: 'Términos y Condiciones', en: 'Terms and Conditions' }), href: '/terms', modal: 'terms' },
        { text: 'Cookies', href: '/cookies', modal: 'cookies' },
      ]
    }
  ];

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleNewsletterSubmit = async () => {
    if (!newsletterEmail.trim()) {
      toast.error(t({ es: 'Por favor, ingresa tu correo electrónico', en: 'Please enter your email address' }));
      return;
    }
    
    if (!validateEmail(newsletterEmail)) {
      toast.error(t({ es: 'Por favor, ingresa un correo electrónico válido', en: 'Please enter a valid email address' }));
      return;
    }

    setIsSubscribing(true);

    try {
      const templateParams = {
        user_email: newsletterEmail,
        subscription_date: new Date().toLocaleString('es-ES', {
          dateStyle: 'full',
          timeStyle: 'medium'
        }),
        source: 'Footer VIP Newsletter'
      };

      await sendEmail('newsletter', templateParams);
      
      toast.success(t({ es: '¡Suscripción exitosa! Gracias por unirte al boletín VIP.', en: 'Subscribed! Thanks for joining the VIP newsletter.' }));
      setNewsletterEmail('');
      
    } catch (error) {
      console.error('Error sending subscription:', error);
      toast.error('Error al suscribirte. Por favor, intenta de nuevo.');
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <>
      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          <div className={styles.socialSection}>
            <div className={styles.socialIcons}>
              {socialIcons.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialIcon}
                    aria-label={social.label}
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          <div className={styles.footerGrid}>
            {footerSections.map((section, index) => (
              <div key={index} className={styles.footerSection}>
                <h3 className={styles.sectionTitle}>{section.title}</h3>
                <ul className={styles.sectionItems}>
                  {section.items.map((item, itemIndex) => {
                    if (item.isEmailInput) {
                      return (
                        <li key={itemIndex} className={styles.emailInputWrapper}>
                          {item.label && <label className={styles.emailLabel}>{item.label}</label>}
                          <input
                            type="email"
                            placeholder={item.text}
                            value={newsletterEmail}
                            onChange={(e) => setNewsletterEmail(e.target.value)}
                            className={styles.emailInput}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                handleNewsletterSubmit();
                              }
                            }}
                          />
                        </li>
                      );
                    }
                    if (item.isButton) {
                      return (
                        <li key={itemIndex}>
                          <button 
                            className={styles.registerBtn}
                            onClick={handleNewsletterSubmit}
                            disabled={isSubscribing}
                          >
                            {isSubscribing ? t({ es: 'Enviando...', en: 'Sending...' }) : item.text}
                          </button>
                        </li>
                      );
                    }
                    return (
                      <li key={itemIndex}>
                        <a
                          href={item.href}
                          className={styles.footerLink}
                          onClick={(e) => {
                            if (item.modal) {
                              e.preventDefault();
                              setOpenModal(item.modal);
                            }
                          }}
                        >
                          {item.icon && <span className={styles.linkIcon}>{item.icon}</span>}
                          {item.text}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className={styles.copyright}>
            <p>&copy; {new Date().getFullYear()} CodeTree. {t({ es: 'Todos los derechos reservados.', en: 'All rights reserved.' })}</p>
          </div>
        </div>
      </footer>

      {/* Terms and Conditions Modal */}
      <Modal
        isOpen={openModal === 'terms'}
        onClose={() => setOpenModal(null)}
        title={t({ es: 'Términos y Condiciones', en: 'Terms and Conditions' })}
        size="lg"
      >
        <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
          <TermsAndConditions />
        </Suspense>
      </Modal>

      {/* Privacy Policy Modal */}
      <Modal
        isOpen={openModal === 'privacy'}
        onClose={() => setOpenModal(null)}
        title={t({ es: 'Políticas de Privacidad', en: 'Privacy Policy' })}
        size="lg"
      >
        <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
          <PrivacyPolicy />
        </Suspense>
      </Modal>

      {/* Cookies Policy Modal */}
      <Modal
        isOpen={openModal === 'cookies'}
        onClose={() => setOpenModal(null)}
        title={t({ es: 'Política de Cookies', en: 'Cookie Policy' })}
        size="lg"
      >
        <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
          <CookiesPolicy />
        </Suspense>
      </Modal>
    </>
  );
};

export default Footer;
