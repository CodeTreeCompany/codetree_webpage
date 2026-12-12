// One flagship project told as a scroll-driven "film" (sticky stage, --p = 0..1):
//   0.00–0.20  title card rises out of the dark (serif headline, status, launch)
//   0.12–0.46  the product UI flies in tilted in deep perspective under a moving
//              spotlight, then settles flat
//   0.46–0.93  chapters: the screen, the phone and the copy change together
//   0.93–1.00  fade to black before the next film
// Under prefers-reduced-motion the stage is shown settled on its first chapter.
import { useEffect, useRef, useState } from 'react';
import { FaArrowRight, FaWhatsapp, FaUbuntu, FaDocker, FaServer, FaExternalLinkAlt } from 'react-icons/fa';
import { useLang, type Translate } from '../../i18n/lang';
import { STATUS, type FeaturedProject } from './projectsData';
import styles from './ProjectFilm.module.css';
import { subscribeScrollFrame } from '../../utils/scrollFrame';

const CH_START = 0.46;
const CH_END = 0.93;

const ServerCard = ({ t }: { t: Translate }) => (
  <div className={styles.server} aria-hidden="true">
    <div className={styles.serverHead}>
      <FaUbuntu /> Ubuntu Server
    </div>
    {[
      { es: 'Tienda y pedidos', en: 'Store & orders' },
      { es: 'App de repartidores', en: 'Courier app' },
      { es: 'Panel de logística', en: 'Logistics panel' },
    ].map((label, i) => (
      <div key={i} className={styles.container} style={{ '--i': i }}>
        <FaDocker />
        <span>{t(label)}</span>
        <em />
      </div>
    ))}
    <div className={styles.serverFoot}>
      <FaServer /> {t({ es: 'Servidor propio · Docker', en: 'Own server · Docker' })}
    </div>
  </div>
);

interface ProjectFilmProps {
  project: FeaturedProject;
  index: number;
  total: number;
  onOpen: (project: FeaturedProject) => void;
  onRequest: (projectName: string) => void;
}

const ProjectFilm = ({ project, index, total, onOpen, onRequest }: ProjectFilmProps) => {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const [chapter, setChapter] = useState(0);
  const [tall, setTall] = useState<Record<string, boolean>>({}); // full-page screenshots pan instead of shrinking
  const [near, setNear] = useState(false);
  const { film } = project;
  const n = film.chapters.length;

  // Browser lazy loading can't be trusted inside the stage: screens that are tilted
  // or clipped out of it count as "not visible", so they only start downloading once
  // their chapter is already on. Load them all when the film gets close instead.
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        setNear(true);
      },
      { rootMargin: '150% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Decode them ahead too, so switching chapters never shows an empty screen
  useEffect(() => {
    if (!near) return;
    ref.current?.querySelectorAll('img').forEach((img) => {
      img
        .decode()
        .then(() => {
          const src = img.getAttribute('src');
          if (src && img.naturalHeight > img.naturalWidth) setTall((m) => ({ ...m, [src]: true }));
        })
        .catch(() => {}); // a missing picture just stays dark
    });
  }, [near]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let last = '';
    return subscribeScrollFrame(
      () => {
        const r = el.getBoundingClientRect();
        const span = r.height - window.innerHeight;
        return reduce ? 0.5 : Math.min(1, Math.max(0, -r.top / Math.max(1, span)));
      },
      (p) => {
        // Films above or below the screen sit at 0 or 1: skip their writes entirely
        const v = p.toFixed(4);
        if (v === last) return;
        last = v;
        el.style.setProperty('--p', v);
        el.dataset.open = p > 0.45 ? '1' : '0';
        const c = Math.floor(((p - CH_START) / (CH_END - CH_START)) * n);
        setChapter(Math.min(n - 1, Math.max(0, c)));
      }
    );
  }, [n]);

  const deskIdx = film.deskFor ? film.deskFor[chapter] : Math.min(chapter, film.desktop.length - 1);
  const hasPhone = film.mobile.length > 0;
  const phoneIdx = !hasPhone ? -1 : film.phoneFor ? film.phoneFor[chapter] : chapter % film.mobile.length;
  const showServer = project.server && chapter === n - 1;
  const num = String(index + 1).padStart(2, '0');

  return (
    <section
      ref={ref}
      id={project.slug}
      className={styles.film}
      style={{ '--accent-c': project.accent, '--n': n }}
      aria-label={project.name}
    >
      <div className={styles.stage}>
        <div className={styles.glow} aria-hidden="true" />
        <div className={styles.grain} aria-hidden="true" />

        {/* ---- Title card ---- */}
        <header className={styles.titleCard}>
          <span className={styles.kicker}>
            {num} / {String(total).padStart(2, '0')} · {t(STATUS[project.status])}
          </span>
          <h2 className={styles.name}>{project.name}</h2>
          <p className={styles.tagline}>{t(project.tagline)}</p>
          <span className={styles.launch}>{t(project.launch)}</span>
        </header>

        {/* ---- Product rig: browser + phone ---- */}
        <div className={styles.rig} aria-hidden="true">
          <div className={styles.browser}>
            <div className={styles.bar}>
              <span />
              <span />
              <span />
              <em>{t(project.url)}</em>
            </div>
            <div className={styles.screen}>
              {film.desktop.map((src, i) => (
                <div
                  key={src}
                  className={`${styles.shot} ${i === deskIdx ? styles.on : ''} ${tall[src] ? styles.tall : ''}`}
                  style={{ '--img': `url("${src}")` }}
                >
                  <img
                    src={src}
                    alt=""
                    loading={near ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </div>
              ))}
              <div className={styles.spot} />
            </div>
          </div>

          {hasPhone && (
          <div className={`${styles.phone} ${showServer ? styles.phoneAway : ''}`}>
            <div className={styles.phoneScreen}>
              {film.mobile.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  loading={near ? 'eager' : 'lazy'}
                  decoding="async"
                  className={i === phoneIdx ? styles.on : ''}
                />
              ))}
            </div>
          </div>
          )}

          {project.server && (
            <div className={`${styles.serverSlot} ${showServer ? styles.serverOn : ''}`}>
              <ServerCard t={t} />
            </div>
          )}
        </div>

        {/* ---- Chapters ---- */}
        <div className={styles.panel}>
          <span className={styles.panelKicker}>
            <i style={{ background: project.accent }} /> {project.name} · {t(project.launch)}
          </span>
          <div className={styles.chapters}>
            {film.chapters.map((c, i) => (
              <article
                key={i}
                className={`${styles.chapter} ${i === chapter ? styles.chapterOn : ''}`}
                aria-hidden={i !== chapter}
              >
                <span className={styles.chapterNum}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{t(c.title)}</h3>
                <p>{t(c.text)}</p>
              </article>
            ))}
          </div>
          <div className={styles.progress} aria-hidden="true">
            {film.chapters.map((_, i) => (
              <span key={i} className={i <= chapter ? styles.done : ''} />
            ))}
          </div>
          <div className={styles.actions}>
            <button type="button" className={styles.primary} onClick={() => onOpen(project)}>
              {t({ es: 'Ver proyecto completo', en: 'See full project' })} <FaArrowRight />
            </button>
            <button type="button" className={styles.ghost} onClick={() => onRequest(project.name)}>
              <FaWhatsapp /> {t({ es: 'Quiero uno así', en: 'I want one like this' })}
            </button>
            {project.demoUrl && (
              <a className={styles.siteLink} href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                <FaExternalLinkAlt /> {project.demoUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectFilm;
