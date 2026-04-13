import type { ReactNode } from 'react';
import * as Popover from '@radix-ui/react-popover';
import Icon, { type IconName } from '../Icon';
import type { ChatSummary } from '../../data/chats';
import styles from './HistoryPopover.module.css';

type Props = {
  chats: ChatSummary[];
  currentChatId: string;
  onNavigate: (chatId: string) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger: ReactNode;
};

function chatIcon(chat: ChatSummary): IconName {
  return chat.type === 'persona' ? 'user' : 'response';
}

export default function HistoryPopover({
  chats,
  currentChatId,
  onNavigate,
  open,
  onOpenChange,
  trigger,
}: Props) {
  return (
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Trigger asChild>{trigger}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          className={styles.content}
          align="end"
          sideOffset={6}
          collisionPadding={16}
        >
          <ul className={styles.list} role="listbox">
            {chats.map((chat) => {
              const isActive = chat.id === currentChatId;
              return (
                <li key={chat.id}>
                  <button
                    type="button"
                    className={`${styles.item} ${isActive ? styles.itemActive : ''}`}
                    onClick={() => onNavigate(chat.id)}
                    role="option"
                    aria-selected={isActive}
                  >
                    <span className={styles.itemMain}>
                      <Icon name={chatIcon(chat)} />
                      <span className={styles.itemLabel}>
                        <span>{chat.title}</span>
                        {chat.subtitle && !chat.title.includes(chat.subtitle) && (
                          <>
                            <span className={styles.itemSeparator} aria-hidden="true">
                              •
                            </span>
                            <span className={styles.itemSubtitle}>{chat.subtitle}</span>
                          </>
                        )}
                      </span>
                    </span>
                    {isActive && (
                      <Icon name="check" className={styles.itemCheck} />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
