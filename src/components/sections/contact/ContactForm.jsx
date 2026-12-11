// src/components/sections/Contact/ContactForm.jsx
import React, { useState, useRef, useEffect } from 'react';
import { 
  FaUser, 
  FaBuilding, 
  FaEnvelope, 
  FaPhone, 
  FaCommentDots, 
  FaClock, 
  FaUsers, 
  FaPaperPlane,
  FaCheckCircle,
  FaWhatsapp,
  FaChevronRight
} from 'react-icons/fa';
import { toast, Toaster } from 'react-hot-toast';
import emailjs from '@emailjs/browser';
import styles from './ContactForm.module.css';
import { useLang } from '../../../i18n/LanguageContext';

const PHONE_WA = '50557893565';
const PHONE_DISPLAY = '+505 5789 3565';
const EMAIL = 'codetreecompany@gmail.com';

const ContactForm = ({ isModal = false, onSuccess }) => {
  const { t } = useLang();
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    projectDescription: '',
    timeline: '',
    userRange: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const formRef = useRef(null);

  // EmailJS configuration
  const EMAILJS_SERVICE_ID = 'service_irvthxe';
  const EMAILJS_TEMPLATE_ID = 'template_b5g8jnk';
  const EMAILJS_PUBLIC_KEY = 'hY2LpwoPAxGjcXKrS';

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init(EMAILJS_PUBLIC_KEY);
    console.log('EmailJS initialized with public key:', EMAILJS_PUBLIC_KEY);
  }, []);

  // Timeline options
  const timelineOptions = [
    { value: '', label: t({ es: 'Selecciona el plazo', en: 'Select a timeline' }) },
    { value: 'immediate', label: t({ es: '🚀 Inmediato (menos de 1 semana)', en: '🚀 Immediate (under 1 week)' }) },
    { value: 'urgent', label: t({ es: '⚡ Urgente (1-2 semanas)', en: '⚡ Urgent (1-2 weeks)' }) },
    { value: 'normal', label: t({ es: '📅 Normal (1-3 meses)', en: '📅 Normal (1-3 months)' }) },
    { value: 'flexible', label: t({ es: '🎯 Flexible (3-6 meses)', en: '🎯 Flexible (3-6 months)' }) },
    { value: 'planning', label: t({ es: '📋 En planificación (más de 6 meses)', en: '📋 Planning (over 6 months)' }) }
  ];

  // User range options
  const userRangeOptions = [
    { value: '', label: t({ es: 'Selecciona el rango de usuarios', en: 'Select the number of users' }) },
    { value: '1-10', label: t({ es: '👤 1-10 usuarios', en: '👤 1-10 users' }) },
    { value: '11-50', label: t({ es: '👥 11-50 usuarios', en: '👥 11-50 users' }) },
    { value: '51-200', label: t({ es: '👥👥 51-200 usuarios', en: '👥👥 51-200 users' }) },
    { value: '201-1000', label: t({ es: '🏢 201-1000 usuarios', en: '🏢 201-1000 users' }) },
    { value: '1000+', label: t({ es: '🌍 Más de 1000 usuarios', en: '🌍 More than 1000 users' }) }
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t({ es: 'El nombre es obligatorio', en: 'Name is required' });
    } else if (formData.name.length < 2) {
      newErrors.name = t({ es: 'El nombre debe tener al menos 2 caracteres', en: 'Name must be at least 2 characters' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = t({ es: 'El correo electrónico es obligatorio', en: 'Email is required' });
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = t({ es: 'Ingresa un correo electrónico válido', en: 'Enter a valid email address' });
    }

    if (formData.phone) {
      const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,9}$/;
      if (!phoneRegex.test(formData.phone)) {
        newErrors.phone = t({ es: 'Ingresa un número de teléfono válido', en: 'Enter a valid phone number' });
      }
    }

    if (!formData.projectDescription.trim()) {
      newErrors.projectDescription = t({ es: 'La descripción del proyecto es obligatoria', en: 'Project description is required' });
    } else if (formData.projectDescription.length < 20) {
      newErrors.projectDescription = t({ es: 'Descripción muy corta (mínimo 20 caracteres)', en: 'Description too short (minimum 20 characters)' });
    } else if (formData.projectDescription.length > 2000) {
      newErrors.projectDescription = t({ es: 'Descripción muy larga (máximo 2000 caracteres)', en: 'Description too long (maximum 2000 characters)' });
    }

    if (!formData.timeline) {
      newErrors.timeline = t({ es: 'Selecciona el plazo estimado', en: 'Select the estimated timeline' });
    }

    if (!formData.userRange) {
      newErrors.userRange = t({ es: 'Selecciona el rango de usuarios', en: 'Select the number of users' });
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    console.log('Form submission started');
    console.log('Form data:', formData);
    
    if (!validateForm()) {
      console.log('Validation failed:', errors);
      toast.error(t({ es: 'Por favor, corrige los errores en el formulario', en: 'Please fix the errors in the form' }));
      return;
    }

    setIsSubmitting(true);

    try {
      // Get selected option labels
      const timelineLabel = timelineOptions.find(opt => opt.value === formData.timeline)?.label || formData.timeline;
      const userRangeLabel = userRangeOptions.find(opt => opt.value === formData.userRange)?.label || formData.userRange;

      // Prepare template parameters - MATCHING YOUR TEMPLATE EXACTLY
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        organization: formData.organization || 'No especificada',
        phone: formData.phone || 'No especificado',
        timeline: timelineLabel,
        user_range: userRangeLabel,
        project_description: formData.projectDescription,
        website: window.location.href,
        sent_date: new Date().toLocaleString('es-ES', {
          dateStyle: 'full',
          timeStyle: 'medium'
        })
      };

      console.log('Sending email with params:', templateParams);
      console.log('Service ID:', EMAILJS_SERVICE_ID);
      console.log('Template ID:', EMAILJS_TEMPLATE_ID);
      console.log('Public Key:', EMAILJS_PUBLIC_KEY);

      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );
      
      console.log('EmailJS success response:', response);
      console.log('Response status:', response.status);
      console.log('Response text:', response.text);
      
      setIsSuccess(true);
      toast.success(t({ es: '¡Mensaje enviado con éxito! Te contactaremos pronto.', en: 'Message sent! We will contact you soon.' }));
      
      setFormData({
        name: '',
        organization: '',
        email: '',
        phone: '',
        projectDescription: '',
        timeline: '',
        userRange: ''
      });
      
      // Close modal if in modal mode
      if (isModal && onSuccess) {
        setTimeout(() => {
          onSuccess();
        }, 2000);
      }
      
      setTimeout(() => setIsSuccess(false), 5000);
      
    } catch (error) {
      console.error('❌ Error sending message:', error);
      console.error('Error details:', {
        message: error.message,
        text: error.text,
        status: error.status,
        stack: error.stack
      });
      
      // Mostrar mensaje de error más específico
      let errorMessage = t({ es: 'Error al enviar el mensaje. ', en: 'Could not send the message. ' });
      if (error.text) {
        errorMessage += error.text;
      } else if (error.message) {
        errorMessage += error.message;
      } else {
        errorMessage += t({ es: 'Por favor, intenta de nuevo.', en: 'Please try again.' });
      }
      
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Direct channels shown above the form
  const whatsappMessage = t({ es: '¡Hola! Me gustaría obtener información sobre los servicios de CodeTree.', en: "Hi! I'd like to get information about CodeTree's services." });
  const channels = [
    {
      key: 'whatsapp',
      href: `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(whatsappMessage)}`,
      Icon: FaWhatsapp,
      title: 'WhatsApp',
      detail: t({ es: 'Escríbenos, respondemos rápido', en: 'Message us, we reply fast' }),
      external: true,
    },
    { key: 'phone', href: `tel:+${PHONE_WA}`, Icon: FaPhone, title: t({ es: 'Llámanos', en: 'Call us' }), detail: PHONE_DISPLAY },
    { key: 'email', href: `mailto:${EMAIL}`, Icon: FaEnvelope, title: t({ es: 'Correo', en: 'Email' }), detail: EMAIL },
  ];

  return (
    <>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'var(--card-bg)',
            color: 'var(--text-primary)',
          },
          success: {
            iconTheme: {
              primary: '#10B981',
              secondary: 'white',
            },
          },
          error: {
            iconTheme: {
              primary: '#EF4444',
              secondary: 'white',
            },
          },
        }}
      />
      
      <div className={styles.quickContact}>
        <ul className={styles.channels}>
          {channels.map(({ key, href, Icon, title, detail, external }) => (
            <li key={key}>
              <a
                href={href}
                className={`${styles.channel} ${styles[`channel_${key}`]}`}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className={styles.channelIcon}>
                  <Icon aria-hidden="true" />
                </span>
                <span className={styles.channelText}>
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </span>
                <FaChevronRight className={styles.channelArrow} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <p className={styles.divider}>
          <span>{t({ es: 'o envíanos un mensaje', en: 'or send us a message' })}</span>
        </p>
      </div>

      <form ref={formRef} className={`${styles.contactForm} ${isModal ? styles.modalForm : ''}`} onSubmit={handleSubmit}>
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label htmlFor="name">
              <FaUser className={styles.inputIcon} />
              {t({ es: 'Nombre completo *', en: 'Full name *' })}
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={t({ es: 'Juan Pérez', en: 'Jane Smith' })}
              className={errors.name ? styles.error : ''}
            />
            {errors.name && <span className={styles.errorMessage}>{errors.name}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="organization">
              <FaBuilding className={styles.inputIcon} />
              {t({ es: 'Organización (opcional)', en: 'Organization (optional)' })}
            </label>
            <input
              type="text"
              id="organization"
              name="organization"
              value={formData.organization}
              onChange={handleChange}
              placeholder={t({ es: 'Empresa XYZ', en: 'Company XYZ' })}
            />
          </div>
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label htmlFor="email">
              <FaEnvelope className={styles.inputIcon} />
              {t({ es: 'Correo electrónico *', en: 'Email *' })}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={t({ es: 'juan@ejemplo.com', en: 'jane@example.com' })}
              className={errors.email ? styles.error : ''}
            />
            {errors.email && <span className={styles.errorMessage}>{errors.email}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="phone">
              <FaPhone className={styles.inputIcon} />
              {t({ es: 'Teléfono (opcional)', en: 'Phone (optional)' })}
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+505 1234 5678"
              className={errors.phone ? styles.error : ''}
            />
            {errors.phone && <span className={styles.errorMessage}>{errors.phone}</span>}
          </div>
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label htmlFor="timeline">
              <FaClock className={styles.inputIcon} />
              {t({ es: 'Plazo estimado *', en: 'Estimated timeline *' })}
            </label>
            <select
              id="timeline"
              name="timeline"
              value={formData.timeline}
              onChange={handleChange}
              className={errors.timeline ? styles.error : ''}
            >
              {timelineOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            {errors.timeline && <span className={styles.errorMessage}>{errors.timeline}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="userRange">
              <FaUsers className={styles.inputIcon} />
              {t({ es: 'Rango de usuarios *', en: 'Number of users *' })}
            </label>
            <select
              id="userRange"
              name="userRange"
              value={formData.userRange}
              onChange={handleChange}
              className={errors.userRange ? styles.error : ''}
            >
              {userRangeOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            {errors.userRange && <span className={styles.errorMessage}>{errors.userRange}</span>}
          </div>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="projectDescription">
            <FaCommentDots className={styles.inputIcon} />
            {t({ es: 'Descripción del proyecto *', en: 'Project description *' })}
          </label>
          <textarea
            id="projectDescription"
            name="projectDescription"
            rows={isModal ? 3 : 5}
            value={formData.projectDescription}
            onChange={handleChange}
            placeholder={t({ es: 'Cuéntanos sobre tu proyecto, objetivos y requisitos específicos...', en: 'Tell us about your project, goals and specific requirements...' })}
            className={errors.projectDescription ? styles.error : ''}
          />
          <div className={styles.charCount}>
            {formData.projectDescription.length}/2000 {t({ es: 'caracteres', en: 'characters' })}
          </div>
          {errors.projectDescription && <span className={styles.errorMessage}>{errors.projectDescription}</span>}
        </div>

        <div className={styles.formActions}>
          <button 
            type="submit" 
            className={styles.submitBtn}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>{t({ es: 'Enviando...', en: 'Sending...' })}</>
            ) : (
              <>{t({ es: 'Enviar mensaje', en: 'Send message' })} <FaPaperPlane /></>
            )}
          </button>
        </div>

        {isSuccess && (
          <div className={styles.successMessage}>
            <FaCheckCircle />
            <div>
              <strong>{t({ es: '¡Mensaje enviado!', en: 'Message sent!' })}</strong>
              <p>{t({ es: 'Gracias por contactarnos. Te responderemos en menos de 24 horas.', en: 'Thanks for reaching out. We will reply within 24 hours.' })}</p>
            </div>
          </div>
        )}
      </form>
    </>
  );
};

export default ContactForm;