import styles from './ThinkingIndicator.module.css';

export default function ThinkingIndicator() {
  return (
    <div className={styles.wrapper}>
      <span className={styles.text}>Thinking...</span>
    </div>
  );
}
