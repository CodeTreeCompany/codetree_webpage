// Renders a legal text (terms, privacy, cookies) in the current language.
// `doc` is { es: { sections, updated }, en: { sections, updated } }; each section is
// { title, body: [string | string[] | { note, items }] }: a paragraph, a list, or a highlighted note.
import { useLang, type Pair } from '../../../i18n/lang';
import styles from './Legal.module.css';

type LegalBlock = string | string[] | { note: string; items: string[] };

export interface LegalText {
  updated: string;
  sections: { title: string; body: LegalBlock[] }[];
}

const LegalDoc = ({ doc }: { doc: Pair<LegalText> }) => {
  const { lang } = useLang();
  const { sections, updated } = doc[lang];
  return (
    <div className={styles.termsContent}>
      {sections.map((s) => (
        <div key={s.title} className={styles.termsSection}>
          <h3 className={styles.termsTitle}>{s.title}</h3>
          {s.body.map((b, i) =>
            typeof b === 'object' && 'note' in b ? (
              <div key={i} className={styles.warningBox}>
                <div className={styles.warningIcon}>🔴</div>
                <div className={styles.warningContent}>
                  <strong>{b.note}</strong>
                  <ul className={styles.warningList}>
                    {b.items.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : Array.isArray(b) ? (
              <ul key={i} className={styles.termsList}>
                {b.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            ) : (
              <p key={i} className={styles.termsText}>
                {b}
              </p>
            )
          )}
        </div>
      ))}
      <div className={styles.termsFooter}>
        <p className={styles.termsUpdate}>{updated}</p>
      </div>
    </div>
  );
};

export default LegalDoc;
