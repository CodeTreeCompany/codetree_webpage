// src/pages/FAQ/index.jsx
import React, { useState, useEffect, useRef } from 'react';
import { 
  FaChevronDown,
  FaChevronUp,
  FaQuestionCircle,
  FaCode,
  FaMoneyBillWave,
  FaClock,
  FaShieldAlt,
  FaUsers,
  FaLaptopCode,
  FaHeadset,
  FaWhatsapp,
  FaEnvelope
} from 'react-icons/fa';
import styles from './FAQ.module.css';
import FloatingShapes from '../../components/common/shapes/FloatingShapes';
import { useLang } from '../../i18n/LanguageContext';

const FAQ = () => {
  const { t } = useLang();
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);
  const sectionRef = useRef(null);

  const faqs = [
    {
      category: "General",
      icon: FaQuestionCircle,
      questions: [
        {
          id: 1,
          question: t({ es: '¿Qué servicios ofrece CodeTree?', en: 'What services does CodeTree offer?' }),
          answer: t({ es: 'CodeTree ofrece desarrollo de software a medida, soluciones IoT, automatización e IA, plataformas SaaS, ciberseguridad, apps móviles, transformación digital, DevOps, análisis de datos y software contable.', en: 'CodeTree offers custom software development, IoT solutions, automation and AI, SaaS platforms, cybersecurity, mobile apps, digital transformation, DevOps, data analysis and accounting software.' })
        },
        {
          id: 2,
          question: t({ es: '¿Cómo puedo contratar un servicio?', en: 'How can I hire a service?' }),
          answer: t({ es: 'Puedes contactarnos a través del formulario en nuestra página, por WhatsApp al +505 7796 6272, o enviando un correo a codetreecompany@gmail.com. Te contactaremos en menos de 24 horas.', en: 'You can reach us through the form on our site, on WhatsApp at +505 7796 6272, or by email at codetreecompany@gmail.com. We will get back to you within 24 hours.' })
        },
        {
          id: 3,
          question: t({ es: '¿Cuánto tiempo toma desarrollar un proyecto?', en: 'How long does it take to build a project?' }),
          answer: t({ es: 'El tiempo varía según la complejidad del proyecto. Proyectos pequeños pueden tomar 2-4 semanas, mientras que proyectos más complejos pueden tomar 3-6 meses. Ofrecemos entregas por módulos para que puedas ver resultados rápidamente.', en: 'It depends on the project’s complexity. Small projects can take 2-4 weeks, while more complex ones can take 3-6 months. We deliver by modules so you can see results quickly.' })
        }
      ]
    },
    {
      category: t({ es: 'Desarrollo de Software', en: 'Software Development' }),
      icon: FaCode,
      questions: [
        {
          id: 4,
          question: t({ es: '¿Qué tecnologías utilizan?', en: 'What technologies do you use?' }),
          answer: t({ es: 'Utilizamos tecnologías modernas como React, Node.js, Python, Java, TypeScript, PostgreSQL, MongoDB, Docker, Kubernetes, entre otras. Siempre elegimos la mejor tecnología para cada proyecto.', en: 'We use modern technologies such as React, Node.js, Python, Java, TypeScript, PostgreSQL, MongoDB, Docker and Kubernetes, among others. We always choose the best technology for each project.' })
        },
        {
          id: 5,
          question: t({ es: '¿Entregan el código fuente?', en: 'Do you hand over the source code?' }),
          answer: t({ es: 'Sí, el código fuente es 100% tuyo. Entregamos el código completo con documentación técnica y guías de despliegue.', en: 'Yes, the source code is 100% yours. We deliver the complete code with technical documentation and deployment guides.' })
        },
        {
          id: 6,
          question: t({ es: '¿Ofrecen mantenimiento post-entrega?', en: 'Do you offer maintenance after delivery?' }),
          answer: t({ es: 'Sí, ofrecemos planes de mantenimiento y soporte continuo. Incluyen corrección de errores, actualizaciones de seguridad y mejoras menores.', en: 'Yes, we offer maintenance and ongoing support plans. They include bug fixes, security updates and minor improvements.' })
        }
      ]
    },
    {
      category: t({ es: 'Pagos y Presupuestos', en: 'Payments and Quotes' }),
      icon: FaMoneyBillWave,
      questions: [
        {
          id: 7,
          question: t({ es: '¿Cómo funcionan los pagos?', en: 'How do payments work?' }),
          answer: t({ es: 'Trabajamos con pagos por módulo. Entregamos un módulo funcional, recibes el pago acordado, y continuamos con el siguiente. También ofrecemos planes de suscripción para servicios SaaS.', en: 'We work with payments per module. We deliver a working module, you pay the agreed amount, and we move on to the next one. We also offer subscription plans for SaaS services.' })
        },
        {
          id: 8,
          question: t({ es: '¿Ofrecen cotizaciones gratis?', en: 'Do you offer free quotes?' }),
          answer: t({ es: 'Sí, ofrecemos cotizaciones sin costo. Analizamos tus requerimientos y te entregamos un presupuesto detallado sin compromiso.', en: 'Yes, quotes are free. We analyse your requirements and give you a detailed, no-obligation estimate.' })
        },
        {
          id: 9,
          question: t({ es: '¿Aceptan pagos en córdobas?', en: 'Do you accept payments in córdobas?' }),
          answer: t({ es: 'Sí, aceptamos pagos en córdobas nicaragüenses y también en dólares estadounidenses.', en: 'Yes, we accept payments in Nicaraguan córdobas as well as US dollars.' })
        }
      ]
    },
    {
      category: t({ es: 'Plazos y Entregas', en: 'Timelines and Delivery' }),
      icon: FaClock,
      questions: [
        {
          id: 10,
          question: t({ es: '¿Cumplen con las fechas de entrega?', en: 'Do you meet delivery dates?' }),
          answer: t({ es: 'Sí, nos comprometemos con las fechas acordadas. Trabajamos con metodologías ágiles y entregas incrementales para garantizar resultados.', en: 'Yes, we commit to the agreed dates. We work with agile methods and incremental deliveries to guarantee results.' })
        },
        {
          id: 11,
          question: t({ es: '¿Puedo solicitar cambios durante el desarrollo?', en: 'Can I request changes during development?' }),
          answer: t({ es: 'Sí, entendemos que los requisitos pueden cambiar. Tenemos procesos flexibles para incorporar cambios, siempre evaluando el impacto en tiempo y costo.', en: 'Yes, we understand requirements can change. We have flexible processes to include changes, always assessing the impact on time and cost.' })
        }
      ]
    },
    {
      category: t({ es: 'Seguridad y Calidad', en: 'Security and Quality' }),
      icon: FaShieldAlt,
      questions: [
        {
          id: 12,
          question: t({ es: '¿Cómo garantizan la seguridad de los datos?', en: 'How do you guarantee data security?' }),
          answer: t({ es: 'Implementamos prácticas DevSecOps, cifrado de datos, auditorías regulares y cumplimos con estándares internacionales de seguridad.', en: 'We apply DevSecOps practices, data encryption and regular audits, and comply with international security standards.' })
        },
        {
          id: 13,
          question: t({ es: '¿Realizan pruebas de calidad?', en: 'Do you run quality tests?' }),
          answer: t({ es: 'Sí, realizamos pruebas unitarias, de integración, funcionales y de rendimiento. Aseguramos que el software sea robusto y confiable.', en: 'Yes, we run unit, integration, functional and performance tests to make sure the software is robust and reliable.' })
        }
      ]
    },
    {
      category: t({ es: 'Soporte', en: 'Support' }),
      icon: FaHeadset,
      questions: [
        {
          id: 14,
          question: t({ es: '¿Qué tipo de soporte ofrecen?', en: 'What kind of support do you offer?' }),
          answer: t({ es: 'Ofrecemos soporte por email, WhatsApp y teléfono. Horario de atención: Lunes a Viernes de 9:00 a 18:00. Para clientes Enterprise, soporte 24/7.', en: 'We offer support by email, WhatsApp and phone. Hours: Monday to Friday, 9:00 to 18:00. Enterprise clients get 24/7 support.' })
        },
        {
          id: 15,
          question: t({ es: '¿Tienen garantía?', en: 'Do you offer a warranty?' }),
          answer: t({ es: 'Sí, todos nuestros servicios incluyen garantía de 30 días post-entrega para corrección de errores. Planes extendidos disponibles.', en: 'Yes, all our services include a 30-day post-delivery warranty for bug fixes. Extended plans are available.' })
        }
      ]
    }
  ];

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

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/50577966272?text=Hola!%20Tengo%20una%20consulta%20sobre%20los%20servicios%20de%20CodeTree', '_blank');
  };

  return (
    <div className={styles.faqPage}>
      <div className={`${styles.hero} shape-host`}>
        <FloatingShapes layout="hero" />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            {t({ es: 'Preguntas', en: 'Frequently Asked' })} <span className={styles.gradientText}>{t({ es: 'Frecuentes', en: 'Questions' })}</span>
          </h1>
          <p className={styles.heroSubtitle}>
            {t({ es: 'Encuentra respuestas a las dudas más comunes sobre nuestros servicios', en: 'Find answers to the most common questions about our services' })}
          </p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={`${styles.faqGrid} ${isVisible ? styles.animateIn : ''}`}>
          {faqs.map((category, catIdx) => {
            const CategoryIcon = category.icon;
            return (
              <div key={catIdx} className={styles.categorySection}>
                <div className={styles.categoryHeader}>
                  <CategoryIcon className={styles.categoryIcon} />
                  <h2>{category.category}</h2>
                </div>
                <div className={styles.questionsList}>
                  {category.questions.map((faq, idx) => {
                    const globalIndex = `${catIdx}-${idx}`;
                    const isOpen = openIndex === globalIndex;
                    return (
                      <div key={faq.id} className={styles.questionItem}>
                        <button
                          className={styles.questionButton}
                          onClick={() => toggleQuestion(globalIndex)}
                        >
                          <span>{faq.question}</span>
                          {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                        </button>
                        <div className={`${styles.answer} ${isOpen ? styles.open : ''}`}>
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.ctaSection}>
          <div className={styles.ctaContent}>
            <h3>{t({ es: '¿No encontraste lo que buscabas?', en: 'Didn’t find what you were looking for?' })}</h3>
            <p>{t({ es: 'Contáctanos directamente y resolveremos todas tus dudas', en: 'Contact us directly and we will answer all your questions' })}</p>
            <div className={styles.ctaButtons}>
              <button 
  className={styles.ctaButton} 
  onClick={() => window.location.href = 'mailto:codetreecompany@gmail.com'}
>
  <FaEnvelope /> {t({ es: 'Contactar por Email', en: 'Contact by email' })}
</button>
              <button className={styles.whatsappButton} onClick={handleWhatsApp}>
                <FaWhatsapp /> {t({ es: 'Contactar por WhatsApp', en: 'Contact via WhatsApp' })}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;