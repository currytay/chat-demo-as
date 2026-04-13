import { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../Icon';
import Tooltip from '../Tooltip';
import type { Message } from '../../data/persona';
import styles from './PersonaMessage.module.css';

type Props = {
  message: Extract<Message, { role: 'persona' }>;
};

const expandTransition = { duration: 0.14, ease: 'easeOut' as const };

export default function PersonaMessage({ message }: Props) {
  const [reasoningOpen, setReasoningOpen] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(message.text).catch(() => {
      // ignore — clipboard may be unavailable in certain contexts
    });
  };

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={`${styles.reasoningToggle} ${
          reasoningOpen ? styles.reasoningToggleOpen : ''
        }`}
        onClick={() => setReasoningOpen((v) => !v)}
        aria-expanded={reasoningOpen}
      >
        <span>{message.reasoning.durationLabel}</span>
        <Icon name="arrow" className={styles.reasoningChevron} />
      </button>

      <motion.div
        className={styles.reasoningPanel}
        initial={false}
        animate={{ height: reasoningOpen ? 'auto' : 0 }}
        transition={expandTransition}
        style={{ overflow: 'hidden' }}
      >
        <div className={styles.reasoningInner}>
          <span className={styles.reasoningLine} aria-hidden="true" />
          <p className={styles.reasoningDetail}>{message.reasoning.detail}</p>
        </div>
      </motion.div>

      <p className={styles.text}>{message.text}</p>

      <div className={styles.actions}>
        <Tooltip label="Copy" side="bottom">
          <button
            type="button"
            className={styles.iconButton}
            onClick={handleCopy}
            aria-label="Copy message"
          >
            <Icon name="copy" />
          </button>
        </Tooltip>
      </div>
    </div>
  );
}
