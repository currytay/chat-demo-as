import type { ReactNode } from 'react';
import * as Popover from '@radix-ui/react-popover';
import styles from './CohortsPopover.module.css';

const COHORTS = [
  'Technology',
  'Software Development',
  'Higher Education',
  'Financial Services',
  'Venture Capital',
  'IT Services and IT Consulting',
];

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (cohort: string) => void;
  trigger: ReactNode;
};

export default function CohortsPopover({
  open,
  onOpenChange,
  onSelect,
  trigger,
}: Props) {
  return (
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Trigger asChild>{trigger}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          className={styles.content}
          align="start"
          side="top"
          sideOffset={6}
          collisionPadding={16}
        >
          <ul className={styles.list} role="listbox">
            {COHORTS.map((cohort) => (
              <li key={cohort}>
                <button
                  type="button"
                  className={styles.item}
                  onClick={() => {
                    onSelect(cohort);
                    onOpenChange(false);
                  }}
                  role="option"
                >
                  {cohort}
                </button>
              </li>
            ))}
          </ul>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
