import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from '../Icon';
import type { Persona } from '../../data/persona';
import styles from './PersonaCard.module.css';

type Props = {
  persona: Persona;
};

const collapseTransition = { duration: 0.14, ease: 'easeOut' as const };

export default function PersonaCard({ persona }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      className={styles.card}
      layout
      transition={collapseTransition}
    >
      <motion.div className={styles.header} layout="position">
        <div className={styles.identity}>
          <div className={styles.avatar}>
            <img src={persona.avatar} alt={`${persona.name} avatar`} />
          </div>
          <div className={styles.identityText}>
            <p className={styles.name}>{persona.name}</p>
            <div className={styles.role}>
              {persona.organizationLogo && (
                <div className={styles.logo}>
                  <img src={persona.organizationLogo} alt="" />
                </div>
              )}
              <span>{persona.role}</span>
              <span className={styles.roleSeparator} aria-hidden="true">
                •
              </span>
              <span>{persona.organization}</span>
            </div>
          </div>
        </div>
        <button
          type="button"
          className={`${styles.toggle} ${expanded ? styles.toggleExpanded : ''}`}
          onClick={() => setExpanded((v) => !v)}
          aria-label={expanded ? 'Collapse persona details' : 'Expand persona details'}
          aria-expanded={expanded}
        >
          <Icon name="chevron-down" className={styles.toggleIcon} />
        </button>
      </motion.div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="body"
            className={styles.bodyWrap}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={collapseTransition}
            style={{ overflow: 'hidden' }}
          >
            <div className={styles.body}>
              <div className={styles.section}>
                <p className={styles.sectionLabel}>Details</p>
                <div className={styles.chips}>
                  {persona.details.map((detail) => (
                    <span key={detail.label} className={styles.chip}>
                      <Icon name={detail.icon} />
                      {detail.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.section}>
                <p className={styles.sectionLabel}>Response</p>
                <span className={styles.chip}>
                  <span
                    className={styles.responseDot}
                    style={{ backgroundColor: persona.response.color }}
                    aria-hidden="true"
                  />
                  {persona.response.label}
                </span>
              </div>

              <div className={styles.section}>
                <p className={styles.sectionLabel}>Comment</p>
                <div className={styles.commentRow}>
                  <span className={styles.commentLine} aria-hidden="true" />
                  <p className={styles.commentText}>{persona.comment}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
