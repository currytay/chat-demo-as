import BreadcrumbNav from '../PersonaChat/BreadcrumbNav';
import type { IconName } from '../Icon';
import type { ChatSummary } from '../../data/chats';
import styles from './MainChatPlaceholder.module.css';

type Props = {
  chat: ChatSummary;
  pollQuestion: string;
  chats: ChatSummary[];
  currentChatId: string;
  onNavigate: (chatId: string) => void;
  /** Optional parent breadcrumb for 3-level navigation. */
  parent?: { label: string; icon: IconName };
  /** Called when the parent breadcrumb is clicked. */
  onParentClick?: () => void;
};

export default function MainChatPlaceholder({
  chat,
  pollQuestion,
  chats,
  currentChatId,
  onNavigate,
  parent,
  onParentClick,
}: Props) {
  const currentIcon: IconName = chat.type === 'persona' ? 'user' : 'response';

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <BreadcrumbNav
          pollQuestion={pollQuestion}
          current={{ label: chat.title, icon: currentIcon }}
          parent={parent}
          onParentClick={onParentClick}
          chats={chats}
          currentChatId={currentChatId}
          onNavigate={onNavigate}
        />

        <div className={styles.body}>
          <p className={styles.placeholder}>{chat.title}</p>
          <p className={styles.placeholderHint}>
            This chat is empty for now. Use the history button in the top right
            to switch to another conversation.
          </p>
        </div>
      </div>
    </div>
  );
}
