import React, { useEffect, useState, useRef } from 'react';
import { 
  FaCode, 
  FaBullhorn, 
  FaPalette, 
  FaChartLine, 
  FaShoppingCart, 
  FaMicrochip,
  FaUserGraduate,
  FaHandshake,
  FaCertificate,
  FaTrophy,
  FaRocket,
  FaCheckCircle,
  FaClock,
  FaUsers,
  FaRegLightbulb,
  FaArrowRight,
  FaWhatsapp,
  FaEnvelope,
  FaFileAlt
} from 'react-icons/fa';
import { toast, Toaster } from 'react-hot-toast';
import emailjs from '@emailjs/browser';
import styles from './Careers.module.css';
import FloatingShapes from '../../components/common/shapes/FloatingShapes';
import { useLang } from '../../i18n/LanguageContext';

const Careers = () => {
  const { t } = useLang();
  const [isVisible, setIsVisible] = useState(false);
  const [selectedArea, setSelectedArea] = useState('development');
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sectionRef = useRef(null);
  const formRef = useRef(null);

  // EmailJS configuration
  const EMAILJS_SERVICE_ID = 'service_irvthxe';
  const EMAILJS_TEMPLATE_ID = 'template_careers';
  const EMAILJS_PUBLIC_KEY = 'hY2LpwoPAxGjcXKrS';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    area: 'development',
    experience: '',
    portfolio: '',
    message: '',
    cv: null
  });

  const [formErrors, setFormErrors] = useState({});

  const areas = [
    { id: 'development', name: t({ es: 'Desarrollo de Software', en: 'Software Development' }), icon: FaCode, color: '#10B981', gradient: 'linear-gradient(135deg, #10B981, #059669)', description: t({ es: 'React, Node.js, Python, Java, Bases de datos', en: 'React, Node.js, Python, Java, Databases' }) },
    { id: 'marketing', name: t({ es: 'Marketing Digital', en: 'Digital Marketing' }), icon: FaBullhorn, color: '#2563EB', gradient: 'linear-gradient(135deg, #2563EB, #1D4ED8)', description: t({ es: 'SEO, Redes Sociales, Content Strategy, Analytics', en: 'SEO, Social Media, Content Strategy, Analytics' }) },
    { id: 'design', name: t({ es: 'Diseño Gráfico', en: 'Graphic Design' }), icon: FaPalette, color: '#7C3AED', gradient: 'linear-gradient(135deg, #7C3AED, #6D28D9)', description: 'UI/UX, Branding, Photoshop, Illustrator, Figma' },
    { id: 'accounting', name: t({ es: 'Contabilidad', en: 'Accounting' }), icon: FaChartLine, color: '#F59E0B', gradient: 'linear-gradient(135deg, #F59E0B, #D97706)', description: t({ es: 'Gestión financiera, Facturación, Reportes fiscales', en: 'Financial management, Invoicing, Tax reports' }) },
    { id: 'sales', name: t({ es: 'Ventas', en: 'Sales' }), icon: FaShoppingCart, color: '#EF4444', gradient: 'linear-gradient(135deg, #EF4444, #DC2626)', description: t({ es: 'Negociación, CRM, Prospección, Cierre de ventas', en: 'Negotiation, CRM, Prospecting, Closing sales' }) },
    { id: 'iot', name: 'IoT', icon: FaMicrochip, color: '#06B6D4', gradient: 'linear-gradient(135deg, #06B6D4, #0891B2)', description: t({ es: 'Sensores, Arduino, Raspberry Pi, MQTT', en: 'Sensors, Arduino, Raspberry Pi, MQTT' }) }
  ];

  const advantages = [
    { icon: FaUserGraduate, title: t({ es: 'Mentoría personalizada', en: 'Personal mentoring' }), description: t({ es: 'Un profesional con experiencia te guiará y dará feedback directo para acelerar tu crecimiento.', en: 'An experienced professional will guide you and give direct feedback to speed up your growth.' }) },
    { icon: FaUserGraduate, title: t({ es: 'Procesos formales', en: 'Formal processes' }), description: t({ es: 'Seguimos estándares internacionales y buenas prácticas en cada proyecto.', en: 'We follow international standards and best practices on every project.' }) },
    { icon: FaHandshake, title: t({ es: 'Ambiente colaborativo', en: 'Collaborative environment' }), description: t({ es: 'Trabajo en equipo, código reviews y aprendizaje continuo.', en: 'Teamwork, code reviews and continuous learning.' }) },
    { icon: FaCertificate, title: t({ es: 'Certificaciones', en: 'Certifications' }), description: t({ es: 'Acceso a cursos y certificaciones para potenciar tus habilidades.', en: 'Access to courses and certifications to boost your skills.' }) },
    { icon: FaTrophy, title: t({ es: 'Crecimiento profesional', en: 'Professional growth' }), description: t({ es: 'Oportunidad real de crecimiento dentro de la empresa.', en: 'A real opportunity to grow within the company.' }) },
    { icon: FaRocket, title: t({ es: 'Proyectos reales', en: 'Real projects' }), description: t({ es: 'Trabajarás en proyectos reales con clientes desde el día uno.', en: 'You will work on real client projects from day one.' }) }
  ];

  const benefits = [
    { icon: FaClock, title: t({ es: 'Horario flexible', en: 'Flexible hours' }), description: t({ es: 'Horario adaptado a tus necesidades', en: 'Hours adapted to your needs' }) },
    { icon: FaUsers, title: t({ es: 'Equipo joven', en: 'Young team' }), description: t({ es: 'Ambiente dinámico y colaborativo', en: 'Dynamic, collaborative environment' }) },
    { icon: FaRegLightbulb, title: t({ es: 'Aprendizaje continuo', en: 'Continuous learning' }), description: t({ es: 'Capacitaciones y workshops semanales', en: 'Weekly training and workshops' }) },
    { icon: FaCertificate, title: t({ es: 'Certificaciones pagadas', en: 'Paid certifications' }), description: t({ es: 'Inversión en tu desarrollo profesional', en: 'Investment in your professional development' }) }
  ];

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

    if (!formData.name.trim()) {
      newErrors.name = t({ es: 'El nombre es obligatorio', en: 'Name is required' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = t({ es: 'El correo electrónico es obligatorio', en: 'Email is required' });
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = t({ es: 'Ingresa un correo electrónico válido', en: 'Enter a valid email address' });
    }

    if (!formData.phone.trim()) {
      newErrors.phone = t({ es: 'El número de teléfono es obligatorio', en: 'Phone number is required' });
    }

    if (!formData.experience) {
      newErrors.experience = t({ es: 'Selecciona tu nivel de experiencia', en: 'Select your experience level' });
    }

    if (!formData.message.trim()) {
      newErrors.message = t({ es: 'Cuéntanos por qué te interesa el programa', en: 'Tell us why you are interested in the programme' });
    } else if (formData.message.length < 30) {
      newErrors.message = t({ es: 'Cuéntanos más (mínimo 30 caracteres)', en: 'Tell us more (minimum 30 characters)' });
    }

    setFormErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'cv') {
      setFormData(prev => ({ ...prev, cv: files[0] }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error(t({ es: 'Por favor, completa todos los campos requeridos', en: 'Please fill in all required fields' }));
      return;
    }

    setIsSubmitting(true);

    try {
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        area: areas.find(a => a.id === formData.area)?.name || formData.area,
        experience: formData.experience,
        portfolio: formData.portfolio || 'No especificado',
        message: formData.message,
        sent_date: new Date().toLocaleString('es-ES')
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );
      
      toast.success(t({ es: '¡Postulación enviada con éxito! Te contactaremos pronto.', en: 'Application sent! We will contact you soon.' }));
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        area: 'development',
        experience: '',
        portfolio: '',
        message: '',
        cv: null
      });
      setShowForm(false);
      
    } catch (error) {
      console.error('Error sending application:', error);
      toast.error(t({ es: 'Error al enviar la postulación. Por favor, intenta de nuevo.', en: 'Could not send the application. Please try again.' }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    const message = `Hola! Me interesa el programa de desarrollo profesional de CodeTree. ¿Podrían darme más información?`;
    window.open(`https://wa.me/50577966272?text=${encodeURIComponent(message)}`, '_blank');
  };

  const currentArea = areas.find(a => a.id === selectedArea);
  const AreaIcon = currentArea?.icon;

  return (
    <div className={styles.careersPage}>
      <Toaster position="top-right" />
      
      {/* Hero Section */}
      <div className={`${styles.hero} shape-host`}>
        <FloatingShapes layout="hero" />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            {t({ es: 'Programa de', en: 'Professional' })}
            <span className={styles.gradientText}> {t({ es: 'Desarrollo Profesional', en: 'Development Programme' })}</span>
          </h1>
          <p className={styles.heroSubtitle}>
            {t({ es: 'Impulsa tu carrera con nosotros. Aprendizaje práctico, mentoría personalizada y oportunidad real de crecimiento', en: 'Boost your career with us. Hands-on learning, personal mentoring and a real opportunity to grow' })}
          </p>
          <div className={styles.heroButtons}>
            <button className={styles.primaryBtn} onClick={() => setShowForm(true)}>
              {t({ es: 'Postular ahora', en: 'Apply now' })} <FaArrowRight />
            </button>
            <button className={styles.secondaryBtn} onClick={handleWhatsApp}>
              <FaWhatsapp /> {t({ es: 'Consultar por WhatsApp', en: 'Ask on WhatsApp' })}
            </button>
          </div>
        </div>
      </div>

      <div className={styles.container}>
        {/* Program Info Section */}
        <div className={`${styles.infoSection} ${isVisible ? styles.animateIn : ''}`}>
          <div className={styles.infoCard}>
            <div className={styles.infoNumber}>C$3,000 - C$5,000</div>
            <div className={styles.infoLabel}>{t({ es: 'Apoyo económico mensual', en: 'Monthly financial support' })}</div>
            <p>{t({ es: 'Apoyo económico durante tu formación y primeros proyectos', en: 'Financial support during your training and first projects' })}</p>
          </div>
          <div className={styles.infoCard}>
            <div className={styles.infoNumber}>{t({ es: '6 meses', en: '6 months' })}</div>
            <div className={styles.infoLabel}>{t({ es: 'Duración del programa', en: 'Programme length' })}</div>
            <p>{t({ es: 'Programa intensivo con evaluación continua y retroalimentación', en: 'Intensive programme with continuous assessment and feedback' })}</p>
          </div>
          <div className={styles.infoCard}>
            <div className={styles.infoNumber}>1:1</div>
            <div className={styles.infoLabel}>{t({ es: 'Mentoría personalizada', en: 'Personal mentoring' })}</div>
            <p>{t({ es: 'Un mentor asignado para guiarte y acelerar tu crecimiento', en: 'An assigned mentor to guide you and speed up your growth' })}</p>
          </div>
        </div>

        {/* Areas Section */}
        <div className={`${styles.areasSection} ${isVisible ? styles.animateIn : ''}`}>
          <h2 className={styles.sectionTitle}>{t({ es: 'Áreas disponibles', en: 'Available areas' })}</h2>
          <p className={styles.sectionSubtitle}>{t({ es: 'Elige el área que mejor se adapte a tus habilidades e intereses', en: 'Choose the area that best fits your skills and interests' })}</p>
          
          <div className={styles.areasGrid}>
            {areas.map(area => {
              const Icon = area.icon;
              const isActive = selectedArea === area.id;
              return (
                <button
                  key={area.id}
                  className={`${styles.areaCard} ${isActive ? styles.active : ''}`}
                  onClick={() => setSelectedArea(area.id)}
                >
                  <div className={styles.areaIcon} style={{ background: area.gradient }}>
                    <Icon />
                  </div>
                  <h3>{area.name}</h3>
                  <p>{area.description}</p>
                  <div className={styles.areaActive} style={{ background: area.color }}></div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Area Detail */}
        <div className={`${styles.areaDetail} ${isVisible ? styles.animateIn : ''}`}>
          <div className={styles.areaDetailHeader} style={{ background: currentArea?.gradient }}>
            <AreaIcon className={styles.areaDetailIcon} />
            <h3>
              {t({ es: '¿Qué aprenderás en', en: 'What will you learn in' })} {currentArea?.name}?
            </h3>
          </div>
          <div className={styles.areaDetailContent}>
            <ul>
              <li><FaCheckCircle /> {t({ es: 'Metodologías ágiles y buenas prácticas del sector', en: 'Agile methods and industry best practices' })}</li>
              <li><FaCheckCircle /> {t({ es: 'Trabajo en proyectos reales con clientes', en: 'Work on real client projects' })}</li>
              <li><FaCheckCircle /> {t({ es: 'Code reviews y feedback constante de profesionales', en: 'Code reviews and constant feedback from professionals' })}</li>
              <li><FaCheckCircle /> {t({ es: 'Documentación técnica y estándares de calidad', en: 'Technical documentation and quality standards' })}</li>
              <li><FaCheckCircle /> {t({ es: 'Preparación para certificaciones profesionales', en: 'Preparation for professional certifications' })}</li>
            </ul>
          </div>
        </div>

        {/* Advantages Section */}
        <div className={`${styles.advantagesSection} ${isVisible ? styles.animateIn : ''}`}>
          <h2 className={styles.sectionTitle}>{t({ es: '¿Por qué unirte al programa?', en: 'Why join the programme?' })}</h2>
          <div className={styles.advantagesGrid}>
            {advantages.map((adv, idx) => {
              const Icon = adv.icon;
              return (
                <div key={idx} className={styles.advantageCard}>
                  <div className={styles.advantageIcon}>
                    <Icon />
                  </div>
                  <h4>{adv.title}</h4>
                  <p>{adv.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Benefits Section */}
        <div className={`${styles.benefitsSection} ${isVisible ? styles.animateIn : ''}`}>
          <h2 className={styles.sectionTitle}>{t({ es: 'Beneficios adicionales', en: 'Additional benefits' })}</h2>
          <div className={styles.benefitsGrid}>
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <div key={idx} className={styles.benefitCard}>
                  <div className={styles.benefitIcon}>
                    <Icon />
                  </div>
                  <div>
                    <h4>{benefit.title}</h4>
                    <p>{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* How It Works Section */}
        <div className={`${styles.processSection} ${isVisible ? styles.animateIn : ''}`}>
          <h2 className={styles.sectionTitle}>{t({ es: 'Proceso de selección', en: 'Selection process' })}</h2>
          <div className={styles.processSteps}>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>1</div>
              <h4>{t({ es: 'Postulación', en: 'Application' })}</h4>
              <p>{t({ es: 'Completa el formulario con tus datos y cuéntanos sobre ti', en: 'Fill in the form with your details and tell us about yourself' })}</p>
            </div>
            <div className={styles.processArrow}><FaArrowRight /></div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>2</div>
              <h4>{t({ es: 'Evaluación técnica', en: 'Technical assessment' })}</h4>
              <p>{t({ es: 'Prueba práctica según el área de tu interés', en: 'A practical test in your area of interest' })}</p>
            </div>
            <div className={styles.processArrow}><FaArrowRight /></div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>3</div>
              <h4>{t({ es: 'Entrevista', en: 'Interview' })}</h4>
              <p>{t({ es: 'Conversatorio con el equipo para conocerte mejor', en: 'A conversation with the team to get to know you' })}</p>
            </div>
            <div className={styles.processArrow}><FaArrowRight /></div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>4</div>
              <h4>{t({ es: 'Ingreso al programa', en: 'Joining the programme' })}</h4>
              <p>{t({ es: '¡Bienvenido! Comienza tu desarrollo profesional con nosotros', en: 'Welcome! Start your professional development with us' })}</p>
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className={`${styles.testimonialsSection} ${isVisible ? styles.animateIn : ''}`}>
          <h2 className={styles.sectionTitle}>{t({ es: 'Lo que dicen nuestros participantes', en: 'What our participants say' })}</h2>
          <div className={styles.testimonialsGrid}>
            <div className={styles.testimonialCard}>
              <p>{t({ es: '"El programa me dio las herramientas y la confianza para entrar al mundo del desarrollo. Ahora soy parte del equipo full-time."', en: '"The programme gave me the tools and the confidence to enter the development world. Now I am part of the full-time team."' })}</p>
              <div className={styles.testimonialAuthor}>
                <strong>María Jose</strong>
                <span>{t({ es: 'Desarrolladora Frontend', en: 'Frontend Developer' })}</span>
              </div>
            </div>
            <div className={styles.testimonialCard}>
              <p>{t({ es: '"La mentoría personalizada hizo toda la diferencia. Aprendí más en 3 meses que en un año de cursos por mi cuenta."', en: '"The personal mentoring made all the difference. I learned more in 3 months than in a year of courses on my own."' })}</p>
              <div className={styles.testimonialAuthor}>
                <strong>Carlos Fonseca Gutierrez</strong>
                <span>{t({ es: 'Especialista IoT', en: 'IoT Specialist' })}</span>
              </div>
            </div>
            <div className={styles.testimonialCard}>
              <p>{t({ es: '"Excelente oportunidad para crecer profesionalmente. El ambiente es increíble y siempre hay apoyo del equipo."', en: '"A great opportunity to grow professionally. The environment is amazing and the team is always there to help."' })}</p>
              <div className={styles.testimonialAuthor}>
                <strong>Ana Martínez</strong>
                <span>{t({ es: 'Diseñadora UX/UI', en: 'UX/UI Designer' })}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Careers;