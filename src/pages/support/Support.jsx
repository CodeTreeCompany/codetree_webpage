// src/pages/Support/index.jsx
import React, { useState, useEffect, useRef } from 'react';
import { 
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
  FaClock,
  FaHeadset,
  FaTicketAlt,
  FaComment,
  FaArrowRight,
  FaCheckCircle,
  FaShieldAlt,
  FaRocket
} from 'react-icons/fa';
import { toast, Toaster } from 'react-hot-toast';
import emailjs from '@emailjs/browser';
import styles from './Support.module.css';
import FloatingShapes from '../../components/common/shapes/FloatingShapes';
import { useLang } from '../../i18n/LanguageContext';

const Support = () => {
  const { t } = useLang();
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sectionRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    priority: 'normal'
  });

  const [formErrors, setFormErrors] = useState({});

  const EMAILJS_SERVICE_ID = 'service_irvthxe';
  const EMAILJS_TEMPLATE_ID = 'template_support';
  const EMAILJS_PUBLIC_KEY = 'hY2LpwoPAxGjcXKrS';

  useEffect(() => {
    emailjs.init(EMAILJS_PUBLIC_KEY);
    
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

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = t({ es: 'El nombre es obligatorio', en: 'Name is required' });
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = t({ es: 'El correo es obligatorio', en: 'Email is required' });
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = t({ es: 'Correo inválido', en: 'Invalid email' });
    }

    if (!formData.subject.trim()) newErrors.subject = t({ es: 'El asunto es obligatorio', en: 'Subject is required' });
    if (!formData.message.trim()) newErrors.message = t({ es: 'El mensaje es obligatorio', en: 'Message is required' });

    setFormErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error(t({ es: 'Por favor, completa todos los campos', en: 'Please fill in all the fields' }));
      return;
    }

    setIsSubmitting(true);

    try {
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone || 'No especificado',
        subject: formData.subject,
        message: formData.message,
        priority: formData.priority === 'high' ? 'Alta' : formData.priority === 'urgent' ? 'Urgente' : 'Normal',
        sent_date: new Date().toLocaleString('es-ES')
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );
      
      toast.success(t({ es: 'Mensaje enviado. Te responderemos pronto.', en: 'Message sent. We will reply soon.' }));
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        priority: 'normal'
      });
      
    } catch (error) {
      toast.error(t({ es: 'Error al enviar. Intenta de nuevo.', en: 'Could not send. Please try again.' }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/50577966272?text=Hola!%20Necesito%20soporte%20técnico', '_blank');
  };

  return (
    <div className={styles.supportPage}>
      <Toaster position="top-right" />
      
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
        <div className={`${styles.channelsSection} ${isVisible ? styles.animateIn : ''}`}>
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
        <div className={`${styles.hoursSection} ${isVisible ? styles.animateIn : ''}`}>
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
        <div className={`${styles.faqLink} ${isVisible ? styles.animateIn : ''}`}>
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