import { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../Icon';
import Tooltip from '../Tooltip';
import SortPopover from './SortPopover';
import type { SidebarPersona } from '../../data/sidebarData';
import styles from './ResponseSidebar.module.css';

type Props = {
  question: string;
  personas: SidebarPersona[];
  onClose: () => void;
  onPersonaClick: (persona: SidebarPersona) => void;
};

const slideTransition = { duration: 0.24, ease: [0.4, 0, 0.2, 1] as const };

export default function ResponseSidebar({
  question,
  personas,
  onClose,
  onPersonaClick,
}: Props) {
  const [sortOpen, setSortOpen] = useState(false);

  return (
    <motion.div
      className={styles.sidebar}
      initial={{ width: 0, opacity: 0 }}
      animate={{ width: 356, opacity: 1 }}
      exit={{ width: 0, opacity: 0 }}
      transition={slideTransition}
    >
      {/* Close button — lives outside .inner so it isn't clipped */}
      <Tooltip label="Close sidebar" side="left">
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <Icon name="chevron-right" size={14} />
        </button>
      </Tooltip>

      <div className={styles.inner}>
        {/* Header */}
        <div className={styles.header}>
          <p className={styles.question}>{question}</p>
          <div className={styles.meta}>
            <span className={styles.count}>
              <Icon name="response" />
              <span>{personas.length} Responses</span>
            </span>
            <SortPopover
              open={sortOpen}
              onOpenChange={setSortOpen}
              trigger={
                <Tooltip label="Sort responses" side="bottom" enabled={!sortOpen}>
                  <button
                    type="button"
                    className={`${styles.sortButton} ${sortOpen ? styles.sortButtonActive : ''}`}
                  >
                    <Icon name="sort" />
                    <span>Sort</span>
                  </button>
                </Tooltip>
              }
            />
          </div>
        </div>

        {/* Scrollable persona list */}
        <div className={styles.listWrap}>
          <div className={styles.gradientTop} aria-hidden="true" />
          <div className={styles.list}>
            {personas.map((persona) => (
              <button
                key={persona.id}
                type="button"
                className={styles.personaRow}
                onClick={() => onPersonaClick(persona)}
              >
                <div className={styles.personaHeader}>
                  <div className={styles.personaIdentity}>
                    <div className={styles.avatar}>
                      <img src={persona.avatar} alt="" />
                    </div>
                    <span className={styles.personaName}>{persona.name}</span>
                  </div>
                  <span className={styles.chatIcon}>
                    <Icon name="chat" size={14} />
                  </span>
                </div>
                <p className={styles.personaQuote}>{persona.quote}</p>
              </button>
            ))}
          </div>
          <div className={styles.gradientBottom} aria-hidden="true" />
        </div>
      </div>
    </motion.div>
  );
}
