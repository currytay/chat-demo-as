import { useState } from 'react';
import Icon, { type IconName } from '../Icon';
import Tooltip from '../Tooltip';
import HistoryPopover from './HistoryPopover';
import type { ChatSummary } from '../../data/chats';
import styles from './BreadcrumbNav.module.css';

type Crumb = {
  label: string;
  icon: IconName;
};

type Props = {
  pollQuestion: string;
  current: Crumb;
  /** Optional middle breadcrumb (e.g. the parent main chat). */
  parent?: Crumb;
  /** Called when the parent breadcrumb is clicked. */
  onParentClick?: () => void;
  chats: ChatSummary[];
  currentChatId: string;
  onNavigate: (chatId: string) => void;
};

export default function BreadcrumbNav({
  pollQuestion,
  current,
  parent,
  onParentClick,
  chats,
  currentChatId,
  onNavigate,
}: Props) {
  const [historyOpen, setHistoryOpen] = useState(false);

  return (
    <nav className={styles.nav} aria-label="Investigation breadcrumb">
      <ol className={styles.list}>
        <li className={styles.crumb}>
          <button type="button" className={styles.crumbButton}>
            <Icon name="poll" />
            <span className={styles.crumbText}>{pollQuestion}</span>
          </button>
        </li>
        {parent && (
          <>
            <li className={styles.separator} aria-hidden="true">
              <Icon name="chevron-right" />
            </li>
            <li className={styles.crumb}>
              <button
                type="button"
                className={styles.crumbButton}
                onClick={onParentClick}
              >
                <Icon name={parent.icon} />
                <span className={styles.crumbText}>{parent.label}</span>
              </button>
            </li>
          </>
        )}
        <li className={styles.separator} aria-hidden="true">
          <Icon name="chevron-right" />
        </li>
        <li className={`${styles.crumb} ${styles.crumbCurrent}`}>
          <span className={styles.crumbButton} aria-current="page">
            <Icon name={current.icon} />
            <span className={styles.crumbText}>{current.label}</span>
          </span>
        </li>
      </ol>

      <div className={styles.actions}>
        <div className={styles.actionGroup}>
          <HistoryPopover
            chats={chats}
            currentChatId={currentChatId}
            onNavigate={(id) => {
              setHistoryOpen(false);
              onNavigate(id);
            }}
            open={historyOpen}
            onOpenChange={setHistoryOpen}
            trigger={
              <Tooltip label="Chat history" side="bottom" enabled={!historyOpen}>
                <button
                  type="button"
                  className={`${styles.iconButton} ${styles.iconButtonMuted} ${styles.iconButtonFilled} ${
                    historyOpen ? styles.iconButtonActive : ''
                  }`}
                  aria-label="Chat history"
                  aria-expanded={historyOpen}
                >
                  <Icon name="history" size={18} />
                </button>
              </Tooltip>
            }
          />
          <Tooltip label="New chat" side="bottom">
            <button
              type="button"
              className={`${styles.iconButton} ${styles.iconButtonMuted} ${styles.iconButtonDisabled}`}
              aria-label="New chat"
              onClick={() => {
                /* not yet implemented */
              }}
            >
              <Icon name="new-note" size={16} />
            </button>
          </Tooltip>
        </div>
        <span className={styles.divider} aria-hidden="true" />
        <Tooltip label="Close" side="bottom">
          <button
            type="button"
            className={`${styles.iconButton} ${styles.iconButtonDisabled}`}
            aria-label="Close chat"
            onClick={() => {
              /* close intentionally disabled in prototype */
            }}
          >
            <Icon name="exit" size={18} />
          </button>
        </Tooltip>
      </div>
    </nav>
  );
}
