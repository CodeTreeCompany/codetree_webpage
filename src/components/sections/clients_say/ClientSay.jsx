import React, { useEffect, useState, useRef } from 'react';
import { 
  FaStar, 
  FaStarHalfAlt, 
  FaRegStar,
  FaQuoteLeft,
  FaChevronLeft,
  FaChevronRight,
  FaUserCircle
} from 'react-icons/fa';
import styles from './ClientSay.module.css';
import FloatingShapes from '../../common/shapes/FloatingShapes';
import { useLang } from '../../../i18n/LanguageContext';

const ClientSay = () => {
  const { t } = useLang();
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const sectionRef = useRef(null);
  const autoPlayRef = useRef(null);


  // Testimonial messages (fallback if API fails)
  const testimonialMessages = [
    { es: 'Excelente servicio, el equipo de CodeTree superó nuestras expectativas. La plataforma que desarrollaron transformó completamente nuestra operación.', en: 'Excellent service: the CodeTree team exceeded our expectations. The platform they built completely transformed our operation.' },
    { es: 'Increíble la calidad del trabajo. Muy profesionales y siempre atentos a nuestras necesidades. 100% recomendados.', en: 'Incredible quality of work. Very professional and always attentive to our needs. 100% recommended.' },
    { es: 'El mejor equipo de desarrollo con el que hemos trabajado. Cumplieron todos los plazos y el resultado fue espectacular.', en: 'The best development team we have worked with. They met every deadline and the result was spectacular.' },
    { es: 'Gracias a CodeTree, nuestra empresa logró la transformación digital que necesitábamos. El soporte post-venta es excepcional.', en: 'Thanks to CodeTree, our company achieved the digital transformation we needed. Their after-sales support is exceptional.' },
    { es: 'Profesionales comprometidos con la calidad. La app móvil que desarrollaron es intuitiva y nuestros usuarios están encantados.', en: 'Professionals committed to quality. The mobile app they built is intuitive and our users love it.' },
    { es: 'La implementación del sistema IoT revolucionó nuestro monitoreo ambiental. Los dashboards en tiempo real son increíbles.', en: 'The IoT system revolutionised our environmental monitoring. The real-time dashboards are amazing.' },
    { es: 'Excelente comunicación y entregas a tiempo. El software de gestión contable nos ha ahorrado horas de trabajo manual.', en: 'Excellent communication and on-time deliveries. The accounting software has saved us hours of manual work.' },
    { es: 'El equipo de CodeTree entendió perfectamente nuestras necesidades y nos entregó una solución escalable y segura.', en: 'The CodeTree team understood our needs perfectly and delivered a scalable, secure solution.' }
  ];

  const ratings = [5, 5, 4.5, 5, 4.5, 5, 4, 5];
  const roles = [
    "CEO, AgroTech Solutions",
    { es: 'Director de Tecnología, Innovación Corp', en: 'Chief Technology Officer, Innovación Corp' },
    { es: 'Gerente General, PYME Group', en: 'General Manager, PYME Group' },
    "CTO, Digital Factory",
    "Product Manager, StartupHub",
    "Operations Director, SmartFarm",
    { es: 'Contador General, Contal SA', en: 'Chief Accountant, Contal SA' },
    { es: 'Gerente de TI, Logística Plus', en: 'IT Manager, Logística Plus' }
  ];

  // Fallback data in case API fails
  const getFallbackTestimonials = () => {
    console.log('📋 Using fallback testimonial data');
    const fallbackNames = [
      "María González", "Carlos Rodríguez", "Ana Martínez", 
      "José Pérez", "Laura Sánchez", "Pedro Gómez", 
      "Carmen López", "David Ruiz"
    ];
    const fallbackCompanies = [
      "AgroTech Solutions", "Innovación Corp", "PYME Group",
      "Digital Factory", "StartupHub", "SmartFarm",
      "Contal SA", "Logística Plus"
    ];
    
    return fallbackNames.slice(0, 8).map((name, index) => ({
      id: index + 1,
      name: name,
      username: name.toLowerCase().replace(' ', '.'),
      email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
      company: fallbackCompanies[index % fallbackCompanies.length],
      role: roles[index % roles.length],
      message: testimonialMessages[index % testimonialMessages.length],
      rating: ratings[index % ratings.length],
      avatar: `https://ui-avatars.com/api/?background=10B981&color=fff&name=${encodeURIComponent(name)}`,
      website: `www.${name.toLowerCase().replace(' ', '')}.com`,
      phone: '+505 1234 5678'
    }));
  };

  useEffect(() => {
   
    const fetchUsers = async () => {
      try {
        setLoading(true);
        
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const users = await response.json();
        
        // Combine user data with custom testimonial messages
        const combinedTestimonials = users.slice(0, 8).map((user, index) => {
          return {
            id: user.id,
            name: user.name,
            username: user.username,
            email: user.email,
            company: user.company?.name || 'Empresa',
            role: roles[index % roles.length],
            message: testimonialMessages[index % testimonialMessages.length],
            rating: ratings[index % ratings.length],
            avatar: `https://ui-avatars.com/api/?background=10B981&color=fff&name=${encodeURIComponent(user.name)}`,
            website: user.website,
            phone: user.phone
          };
        });
        
        setTestimonials(combinedTestimonials);
        setLoading(false);
        
      } catch (err) {
        
        // Use fallback data
        const fallbackData = getFallbackTestimonials();
        setTestimonials(fallbackData);
        setError(null); // Clear error since we have fallback
        setLoading(false);
      }
    };
    
    fetchUsers();
  }, []);

  useEffect(() => {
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

  // Auto-play carousel
  useEffect(() => {
    if (autoPlay && testimonials.length > 0) {
      autoPlayRef.current = setInterval(() => {
        setCurrentIndex((prev) => {
          const next = (prev + 1) % testimonials.length;
          return next;
        });
      }, 5000);
    }
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [autoPlay, testimonials.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    resetAutoPlay();
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    resetAutoPlay();
  };

  const resetAutoPlay = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
    if (autoPlay) {
      autoPlayRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    }
  };

  const toggleAutoPlay = () => {
    setAutoPlay(!autoPlay);
    if (!autoPlay) {
      resetAutoPlay();
    } else if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`star-${i}`} />);
    }
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half-star" />);
    }
    while (stars.length < 5) {
      stars.push(<FaRegStar key={`empty-star-${stars.length}`} />);
    }
    return stars;
  };


  if (loading) {
    return (
      <section className={styles.clientSay}>
        <div className={styles.container}>
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>{t({ es: 'Cargando testimonios...', en: 'Loading testimonials...' })}</p>
          </div>
        </div>
      </section>
    );
  }

  if (testimonials.length === 0) {
    console.log('⚠️ No testimonials available');
    return (
      <section className={styles.clientSay}>
        <div className={styles.container}>
          <div className={styles.error}>
            <p>{t({ es: 'No hay testimonios disponibles en este momento.', en: 'No testimonials available right now.' })}</p>
          </div>
        </div>
      </section>
    );
  }

  const currentTestimonial = testimonials[currentIndex];
  console.log('✨ Rendering testimonial:', currentTestimonial?.name);

  return (
    <section ref={sectionRef} className={`${styles.clientSay} shape-host`}>
      <FloatingShapes layout="sparse" />
      <div className={styles.container}>
        <div className={`${styles.header} ${isVisible ? styles.animateIn : ''}`}>
          <span className={styles.badge}>{t({ es: 'Testimonios', en: 'Testimonials' })}</span>
          <h2 className={styles.title}>
            {t({ es: 'Lo que dicen', en: 'What our' })}
            <span className={styles.gradientText}> {t({ es: 'nuestros clientes', en: 'clients say' })}</span>
          </h2>
          <p className={styles.subtitle}>
            {t({ es: 'Historias de éxito y experiencias reales de quienes confiaron en CodeTree', en: 'Success stories and real experiences from people who trusted CodeTree' })}
          </p>
        </div>

        <div className={`${styles.carouselContainer} ${isVisible ? styles.animateIn : ''}`}>
          <button 
            className={`${styles.navBtn} ${styles.prevBtn}`} 
            onClick={handlePrev}
            aria-label={t({ es: 'Anterior testimonio', en: 'Previous testimonial' })}
          >
            <FaChevronLeft />
          </button>
          
          <div className={styles.testimonialCard} data-spotlight>
            <div className={styles.quoteIcon}>
              <FaQuoteLeft />
            </div>
            
            <div className={styles.testimonialContent}>
              <p className={styles.testimonialText}>"{t(currentTestimonial.message)}"</p>
              
              <div className={styles.rating}>
                {renderStars(currentTestimonial.rating)}
                <span className={styles.ratingValue}>{currentTestimonial.rating}</span>
              </div>
            </div>
            
            <div className={styles.clientInfo}>
              <div className={styles.clientAvatar}>
                {currentTestimonial.avatar ? (
                  <img src={currentTestimonial.avatar} alt={currentTestimonial.name} />
                ) : (
                  <FaUserCircle />
                )}
              </div>
              <div className={styles.clientDetails}>
                <h4>{currentTestimonial.name}</h4>
                <p className={styles.clientRole}>{t(currentTestimonial.role)}</p>
                <p className={styles.clientCompany}>{currentTestimonial.company}</p>
              </div>
            </div>
          </div>
          
          <button 
            className={`${styles.navBtn} ${styles.nextBtn}`} 
            onClick={handleNext}
            aria-label={t({ es: 'Siguiente testimonio', en: 'Next testimonial' })}
          >
            <FaChevronRight />
          </button>
        </div>

        <div className={`${styles.dotsContainer} ${isVisible ? styles.animateIn : ''}`}>
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              className={`${styles.dot} ${currentIndex === idx ? styles.active : ''}`}
              onClick={() => {
                console.log(`🎯 Dot clicked: moving to index ${idx}`);
                setCurrentIndex(idx);
                resetAutoPlay();
              }}
              aria-label={`Ir al testimonio ${idx + 1}`}
            />
          ))}
          <button 
            className={`${styles.autoPlayBtn} ${autoPlay ? styles.active : ''}`}
            onClick={toggleAutoPlay}
            aria-label={autoPlay ? 'Pausar auto-reproducción' : 'Iniciar auto-reproducción'}
          >
            {autoPlay ? '⏸' : '▶'}
          </button>
        </div>

        <div className={`${styles.statsContainer} ${isVisible ? styles.animateIn : ''}`}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>50+</span>
            <span className={styles.statLabel}>{t({ es: 'Clientes satisfechos', en: 'Happy clients' })}</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>100%</span>
            <span className={styles.statLabel}>{t({ es: 'Recomendación', en: 'Recommendation' })}</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>4.9</span>
            <span className={styles.statLabel}>{t({ es: 'Calificación promedio', en: 'Average rating' })}</span>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default ClientSay;