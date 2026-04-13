import type { ReactNode } from 'react';
import * as Popover from '@radix-ui/react-popover';
import styles from './SortPopover.module.css';

const SORT_OPTIONS = ['Relevance', 'Sentiment', 'Alphabetical'];

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger: ReactNode;
};

export default function SortPopover({ open, onOpenChange, trigger }: Props) {
  return (
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Trigger asChild>{trigger}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          className={styles.content}
          align="end"
          side="bottom"
          sideOffset={6}
          collisionPadding={16}
        >
          <ul className={styles.list} role="listbox">
            {SORT_OPTIONS.map((option) => (
              <li key={option}>
                <button
                  type="button"
                  className={styles.item}
                  onClick={() => onOpenChange(false)}
                  role="option"
                >
                  {option}
                </button>
              </li>
            ))}
          </ul>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
