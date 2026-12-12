// /proyectos — a dark "screening room" intro, one scroll film per flagship project
// (HatoMaster, Karinov, Sabores del Cielo), then the rest of the work in a grid.
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  FaGithub,
  FaExternalLinkAlt,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaVideo,
  FaPlay,
  FaPause,
  FaWhatsapp,
  FaChevronDown,
} from 'react-icons/fa';
import { projectsData, featuredProjects, categories, STATUS, type Project } from './projectsData';
import { useLang } from '../../i18n/lang';
import { track } from '../../utils/metrics';
import MediaStage from '../../components/common/media/MediaStage';
import CardGallery from '../../components/common/media/CardGallery';
import ProjectFilm from './ProjectFilm';
import styles from './Projects.module.css';
import intro from './ProjectsIntro.module.css';

const otherProjects = projectsData.filter((p) => !p.film);

const Projects = () => {
  const { t, lang } = useLang();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const filteredProjects =
    selectedCategory === 'all' ? otherProjects : otherProjects.filter((p) => p.category === selectedCategory);
  const visibleCategories = categories.filter(
    (c) => c.id === 'all' || otherProjects.some((p) => p.category === c.id)
  );

  const totalMediaCount = (selectedProject?.images?.length || 0) + (selectedProject?.videos?.length || 0);

  const openModal = (project: Project) => {
    track('project_open', project.name);
    setSelectedProject(project);
    setCurrentMediaIndex(0);
    setIsPlaying(true);
    setIsVideoPlaying(false);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    videoRef.current?.pause();
    setSelectedProject(null);
    setIsVideoPlaying(false);
    document.body.style.overflow = 'unset';
  };

  useEffect(() => () => {
    document.body.style.overflow = 'unset';
  }, []);

  const handleRequestProject = (projectName: string) => {
    const message =
      lang === 'en'
        ? `Hi! 👋 I'm interested in the "${projectName}" project I saw on CodeTree. Could you tell me how I can get a similar one?`
        : `¡Hola! 👋 Me interesa el proyecto "${projectName}" que vi en CodeTree. ¿Podrían darme más información sobre cómo obtener un proyecto similar?`;
    track('whatsapp');
    window.open(`https://wa.me/50557893565?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  };

  const goTo = useCallback(
    (delta: number) => {
      if (!totalMediaCount) return;
      setCurrentMediaIndex((prev) => (prev + delta + totalMediaCount) % totalMediaCount);
      setIsVideoPlaying(false);
      videoRef.current?.pause();
    },
    [totalMediaCount]
  );

  // Endless autoplay through the modal's media
  useEffect(() => {
    if (!selectedProject || !isPlaying || isVideoPlaying || totalMediaCount < 2) return undefined;
    const id = window.setTimeout(() => goTo(1), 6000);
    return () => window.clearTimeout(id);
  }, [selectedProject, isPlaying, isVideoPlaying, totalMediaCount, currentMediaIndex, goTo]);

  // Keyboard: Esc closes, arrows navigate
  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') goTo(1);
      if (e.key === 'ArrowLeft') goTo(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const getMediaAt = (project: Project, idx: number) => {
    const imgs = project.images || [];
    if (idx < imgs.length) return { type: 'image', src: imgs[idx] };
    const vid = (project.videos || [])[idx - imgs.length];
    return vid ? { type: 'video', src: vid } : null;
  };
  const currentMedia = selectedProject ? getMediaAt(selectedProject, currentMediaIndex) : null;

  const scrollToFilm = (slug: string) => {
    document.getElementById(slug)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className={styles.projectsPage}>
      {/* ---------- Intro: the screening room ---------- */}
      <section className={intro.intro}>
        <div className={intro.beam} aria-hidden="true" />
        <div className={intro.fog} aria-hidden="true">
          {Array.from({ length: 22 }).map((_, i) => (
            <span
              key={i}
              style={{
                left: `${(i * 37) % 100}%`,
                animationDelay: `${(i % 11) * -1.3}s`,
                animationDuration: `${10 + (i % 5) * 2.5}s`,
              }}
            />
          ))}
        </div>
        <div className={intro.inner}>
          <span className={intro.kicker}>CodeTree · {t({ es: 'Proyectos', en: 'Projects' })}</span>
          <h1 className={intro.title}>
            <span>{t({ es: 'Software que', en: 'Software that' })}</span>
            <em>{t({ es: 'ya está trabajando', en: 'is already at work' })}</em>
          </h1>
          <p className={intro.lead}>
            {t({
              es: 'Fincas, barberías, cocinas, tiendas, inteligencia artificial y sitios web. Seis historias de productos que estamos construyendo y clientes a los que ya les servimos cada día.',
              en: 'Farms, barbershops, kitchens, stores, artificial intelligence and websites. Six stories of products we are building and clients we already serve every day.',
            })}
          </p>
          <ol className={intro.index}>
            {featuredProjects.map((p, i) => (
              <li key={p.slug}>
                <button type="button" onClick={() => scrollToFilm(p.slug)} style={{ '--c': p.accent }}>
                  <span className={intro.num}>{String(i + 1).padStart(2, '0')}</span>
                  <strong>{p.name}</strong>
                  <span className={intro.meta}>{t(p.status === 'live' ? STATUS.live : p.launch)}</span>
                </button>
              </li>
            ))}
          </ol>
          <span className={intro.cue} aria-hidden="true">
            {t({ es: 'Desliza para ver', en: 'Scroll to watch' })} <FaChevronDown />
          </span>
        </div>
      </section>

      {/* ---------- Films ---------- */}
      {featuredProjects.map((p, i) => (
        <ProjectFilm
          key={p.slug}
          project={p}
          index={i}
          total={featuredProjects.length}
          onOpen={openModal}
          onRequest={handleRequestProject}
        />
      ))}

      {/* ---------- More work ---------- */}
      <section className={styles.more}>
        <div className={styles.container}>
          <header className={styles.moreHead} data-reveal="up">
            <span className={styles.moreKicker}>{t({ es: 'Más proyectos', en: 'More projects' })}</span>
            <h2 className={styles.moreTitle}>
              {t({ es: 'Internet de las cosas (IoT)', en: 'Internet of Things (IoT)' })}
            </h2>
          </header>

          {visibleCategories.length > 2 && (
          <div className={styles.categories} data-reveal="up">
            {visibleCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`${styles.categoryBtn} ${selectedCategory === cat.id ? styles.active : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {t(cat.name)}
              </button>
            ))}
          </div>
          )}

          <div className={styles.projectsGrid}>
            {filteredProjects.map((project, index) => {
              const hasImages = project.images && project.images.length > 0;
              return (
                <div
                  key={`${selectedCategory}-${project.id}`}
                  className={styles.projectCard}
                  data-reveal="flip"
                  data-spotlight
                  style={{ '--reveal-delay': `${(index % 4) * 0.08}s` }}
                >
                  <div className={`${styles.cardImage} shine`}>
                    {hasImages ? (
                      <CardGallery images={project.images} alt={project.name} />
                    ) : (
                      <div className={styles.videoPlaceholder}>
                        <FaVideo className={styles.videoIcon} />
                      </div>
                    )}
                    <div className={styles.cardCategory}>{project.category}</div>
                  </div>
                  <div className={styles.cardContent}>
                    <h3 className={styles.cardTitle}>{project.name}</h3>
                    <p className={styles.cardDescription}>{t(project.shortDescription)}</p>
                    <div className={styles.cardStatus}>
                      <span
                        className={`${styles.statusBadge} ${
                          project.status === 'dev' ? styles.development : styles.completed
                        }`}
                      >
                        {t(STATUS[project.status])}
                      </span>
                    </div>
                    <div className={styles.cardButtons}>
                      <button type="button" className={styles.seeMoreBtn} onClick={() => openModal(project)}>
                        {t({ es: 'Ver más', en: 'See more' })} <span className={styles.btnArrow}>→</span>
                      </button>
                      <button
                        type="button"
                        className={styles.requestBtn}
                        onClick={() => handleRequestProject(project.name)}
                      >
                        <FaWhatsapp /> {t({ es: 'Quiero uno así', en: 'I want one' })}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Detail modal ---------- */}
      {selectedProject && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div
            className={styles.modal}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.name}
          >
            <button className={styles.modalClose} onClick={closeModal} aria-label={t({ es: 'Cerrar', en: 'Close' })}>
              <FaTimes />
            </button>

            {totalMediaCount > 0 && (
              <div className={styles.carouselContainer}>
                <div className={styles.carousel}>
                  {currentMedia?.type === 'image' && (
                    <MediaStage
                      key={currentMedia.src}
                      src={currentMedia.src}
                      alt={selectedProject.name}
                      label={
                        selectedProject.demoUrl
                          ? selectedProject.demoUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
                          : selectedProject.name
                      }
                    />
                  )}
                  {currentMedia?.type === 'video' && (
                    <video
                      ref={videoRef}
                      src={currentMedia.src}
                      className={styles.carouselVideo}
                      onEnded={() => goTo(1)}
                      onPlay={() => setIsVideoPlaying(true)}
                      onPause={() => setIsVideoPlaying(false)}
                      preload="metadata"
                      playsInline
                      controls
                    />
                  )}
                </div>

                {totalMediaCount > 1 && (
                  <>
                    <button
                      className={styles.carouselBtnPrev}
                      onClick={() => goTo(-1)}
                      aria-label={t({ es: 'Anterior', en: 'Previous' })}
                    >
                      <FaChevronLeft />
                    </button>
                    <button
                      className={styles.carouselBtnNext}
                      onClick={() => goTo(1)}
                      aria-label={t({ es: 'Siguiente', en: 'Next' })}
                    >
                      <FaChevronRight />
                    </button>
                    <div className={styles.carouselControls}>
                      <button
                        className={styles.playPauseBtn}
                        onClick={() => setIsPlaying((v) => !v)}
                        aria-label={isPlaying ? t({ es: 'Pausar', en: 'Pause' }) : t({ es: 'Reproducir', en: 'Play' })}
                      >
                        {isPlaying ? <FaPause /> : <FaPlay />}
                      </button>
                      <div className={styles.carouselDots}>
                        {Array.from({ length: totalMediaCount }).map((_, idx) => (
                          <button
                            key={idx}
                            className={`${styles.dot} ${currentMediaIndex === idx ? styles.active : ''}`}
                            aria-label={`${idx + 1} / ${totalMediaCount}`}
                            onClick={() => {
                              setCurrentMediaIndex(idx);
                              setIsVideoPlaying(false);
                              videoRef.current?.pause();
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            <div className={styles.modalContent}>
              <div className={styles.modalHeader}>
                <h2 className={styles.modalTitle}>{selectedProject.name}</h2>
                <span className={styles.modalCategory}>{selectedProject.category}</span>
              </div>
              <p className={styles.modalDescription}>{t(selectedProject.longDescription)}</p>

              {selectedProject.partnership && (
                <div className={styles.partnership}>
                  <span className={styles.partnershipIcon}>
                    <img src="/assets/logo.webp" alt="" />
                  </span>
                  <div>
                    <strong>{t({ es: 'Socio tecnológico', en: 'Technology partner' })}</strong>
                    <p>{t(selectedProject.partnership)}</p>
                  </div>
                </div>
              )}

              <div className={styles.modalDetails}>
                {selectedProject.film && (
                  <div className={styles.detailSection}>
                    <h4>{t({ es: 'Funcionalidades', en: 'Features' })}</h4>
                    <ul className={styles.featureList}>
                      {selectedProject.film.chapters.map((c, i) => (
                        <li key={i}>
                          <strong>{t(c.title)}.</strong> {t(c.text)}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.technologies.length > 0 && (
                  <div className={styles.detailSection}>
                    <h4>{t({ es: 'Tecnologías', en: 'Technologies' })}</h4>
                    <div className={styles.techList}>
                      {selectedProject.technologies.map((tech, idx) => (
                        <span key={idx} className={styles.techBadge}>
                          {t(tech)}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className={styles.detailGrid}>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>{t({ es: 'Estado', en: 'Status' })}</span>
                    <span
                      className={`${styles.detailValue} ${
                        selectedProject.status === 'dev' ? styles.developmentText : styles.completedText
                      }`}
                    >
                      {t(STATUS[selectedProject.status])}
                    </span>
                  </div>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>{t({ es: 'Fecha', en: 'Date' })}</span>
                    <span className={styles.detailValue}>{t(selectedProject.launch)}</span>
                  </div>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>{t({ es: 'Cliente', en: 'Client' })}</span>
                    <span className={styles.detailValue}>{selectedProject.client}</span>
                  </div>
                </div>

                <div className={styles.detailSection}>
                  <h4>{t({ es: 'Desafío', en: 'Challenge' })}</h4>
                  <p>{t(selectedProject.challenge)}</p>
                </div>
                <div className={styles.detailSection}>
                  <h4>{t({ es: 'Solución', en: 'Solution' })}</h4>
                  <p>{t(selectedProject.solution)}</p>
                </div>
                <div className={styles.impactSection}>
                  <h4>{t({ es: 'Impacto', en: 'Impact' })}</h4>
                  <p>{t(selectedProject.impact)}</p>
                </div>
              </div>

              <div className={styles.modalFooter}>
                <button className={styles.requestNowBtn} onClick={() => handleRequestProject(selectedProject.name)}>
                  <FaWhatsapp /> {t({ es: 'Quiero un proyecto así', en: 'I want a project like this' })}
                </button>
                {selectedProject.demoUrl && (
                  <a href={selectedProject.demoUrl} target="_blank" rel="noopener noreferrer" className={styles.demoLink}>
                    <FaExternalLinkAlt /> {t({ es: 'Ver sitio', en: 'Visit site' })}
                  </a>
                )}
                {selectedProject.repoUrl && (
                  <a href={selectedProject.repoUrl} target="_blank" rel="noopener noreferrer" className={styles.repoLink}>
                    <FaGithub /> {t({ es: 'Ver repositorio', en: 'View repository' })}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
