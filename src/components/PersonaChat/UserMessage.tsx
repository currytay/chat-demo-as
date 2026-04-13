import Icon from '../Icon';
import Tooltip from '../Tooltip';
import type { Message } from '../../data/persona';
import styles from './UserMessage.module.css';

type Props = {
  message: Extract<Message, { role: 'user' }>;
};

export default function UserMessage({ message }: Props) {
  const handleCopy = () => {
    navigator.clipboard?.writeText(message.text).catch(() => {
      // ignore
    });
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.bubble}>{message.text}</div>
      <div className={styles.meta}>
        <span className={styles.timestamp}>{message.timestamp}</span>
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
