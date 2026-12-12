import { 
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
  FaClock,
  FaHeadset,
  FaComment,
  FaArrowRight,
} from 'react-icons/fa';
import styles from './Support.module.css';
import FloatingShapes from '../../components/common/shapes/FloatingShapes';
import { useLang } from '../../i18n/lang';
import { track } from '../../utils/metrics';

const Support = () => {
  const { t } = useLang();

  const handleWhatsApp = () => {
    track('whatsapp');
    window.open('https://wa.me/50577966272?text=Hola!%20Necesito%20soporte%20técnico', '_blank');
  };

  return (
    <div className={styles.supportPage}>
      <div className={`${styles.hero} shape-host`}>
        <FloatingShapes layout="hero" />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            {t({ es: 'Centro de', en: 'Support' })} <span className={styles.gradientText}>{t({ es: 'Soporte', en: 'Center' })}</span>
          </h1>
          <p className={styles.heroSubtitle}>
            {t({ es: 'Estamos aquí para ayudarte. Elige el canal que prefieras', en: 'We are here to help. Choose the channel you prefer' })}
          </p>
        </div>
      </div>

      <div className={styles.container}>
        {/* Contact Channels */}
        <div className={styles.channelsSection}>
          <div className={styles.channelCard}>
            <FaWhatsapp className={styles.channelIcon} style={{ color: '#25D366' }} />
            <h3>WhatsApp</h3>
            <p>{t({ es: 'Respuesta rápida en minutos', en: 'Fast reply within minutes' })}</p>
            <button onClick={handleWhatsApp} className={styles.channelBtn}>
              {t({ es: 'Contactar', en: 'Contact' })} <FaArrowRight />
            </button>
          </div>
          <div className={styles.channelCard}>
            <FaEnvelope className={styles.channelIcon} style={{ color: '#10B981' }} />
            <h3>Email</h3>
            <p>{t({ es: 'Respuesta en menos de 24h', en: 'Reply within 24h' })}</p>
            <a href="mailto:codetreecompany@gmail.com" className={styles.channelBtn}>
              codetreecompany@gmail.com <FaArrowRight />
            </a>
          </div>
          <div className={styles.channelCard}>
            <FaPhone className={styles.channelIcon} style={{ color: '#2563EB' }} />
            <h3>{t({ es: 'Teléfono', en: 'Phone' })}</h3>
            <p>{t({ es: 'Lun-Vie 9:00 - 18:00', en: 'Mon-Fri 9:00 - 18:00' })}</p>
            <a href="tel:+50577966272" className={styles.channelBtn}>
              +505 7796 6272 <FaArrowRight />
            </a>
          </div>
        </div>

        {/* Support Hours */}
        <div className={styles.hoursSection}>
          <div className={styles.hoursCard}>
            <FaClock className={styles.hoursIcon} />
            <h3>{t({ es: 'Horario de atención', en: 'Opening hours' })}</h3>
            <p>{t({ es: 'Lunes a Viernes: 9:00 AM - 6:00 PM', en: 'Monday to Friday: 9:00 AM - 6:00 PM' })}</p>
            <p>{t({ es: 'Soporte urgente 24/7 para clientes Enterprise', en: 'Urgent 24/7 support for Enterprise clients' })}</p>
          </div>
          <div className={styles.hoursCard}>
            <FaHeadset className={styles.hoursIcon} />
            <h3>{t({ es: 'Tiempo de respuesta', en: 'Response time' })}</h3>
            <p>{t({ es: 'Email: 24 horas', en: 'Email: 24 hours' })}</p>
            <p>{t({ es: 'WhatsApp: 1-2 horas', en: 'WhatsApp: 1-2 hours' })}</p>
            <p>{t({ es: 'Teléfono: Inmediato', en: 'Phone: Immediate' })}</p>
          </div>
        </div>

        
        {/* FAQ Link */}
        <div className={styles.faqLink}>
          <div className={styles.faqCard}>
            <FaComment className={styles.faqIcon} />
            <div>
              <h3>{t({ es: '¿Buscas respuestas rápidas?', en: 'Looking for quick answers?' })}</h3>
              <p>{t({ es: 'Visita nuestra sección de preguntas frecuentes', en: 'Visit our frequently asked questions' })}</p>
            </div>
            <button onClick={() => window.location.href = '/faq'}>
              {t({ es: 'Ver FAQ', en: 'View FAQ' })} <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
