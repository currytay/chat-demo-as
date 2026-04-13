import type { Message } from '../../data/persona';
import PersonaMessage from './PersonaMessage';
import UserMessage from './UserMessage';
import styles from './MessageList.module.css';

type Props = {
  messages: Message[];
};

export default function MessageList({ messages }: Props) {
  return (
    <div className={styles.list}>
      {messages.map((message) =>
        message.role === 'user' ? (
          <UserMessage key={message.id} message={message} />
        ) : (
          <PersonaMessage key={message.id} message={message} />
        )
      )}
    </div>
  );
}
