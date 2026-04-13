import { forwardRef, type ReactNode } from 'react';
import * as RadixTooltip from '@radix-ui/react-tooltip';
import { Slot } from '@radix-ui/react-slot';
import styles from './Tooltip.module.css';

type Props = {
  label: string;
  children: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  sideOffset?: number;
  /**
   * When false, suppresses the tooltip entirely. Useful when another
   * overlay (e.g. a popover) is open on the same trigger.
   */
  enabled?: boolean;
};

/**
 * Wraps a single child element with a tooltip on hover/focus. Uses radix's
 * Slot internally so the component is "transparent" for prop forwarding —
 * a parent that uses asChild composition (e.g. Popover.Trigger) can wrap
 * Tooltip and have its props correctly merged onto the inner element.
 */
const Tooltip = forwardRef<HTMLElement, Props>(function Tooltip(
  { label, children, side = 'top', sideOffset = 6, enabled = true, ...rest },
  ref
) {
  if (!enabled) {
    return (
      <Slot ref={ref} {...rest}>
        {children}
      </Slot>
    );
  }

  return (
    <RadixTooltip.Root>
      <RadixTooltip.Trigger asChild>
        <Slot ref={ref} {...rest}>
          {children}
        </Slot>
      </RadixTooltip.Trigger>
      <RadixTooltip.Portal>
        <RadixTooltip.Content
          className={styles.content}
          side={side}
          sideOffset={sideOffset}
          collisionPadding={8}
        >
          {label}
        </RadixTooltip.Content>
      </RadixTooltip.Portal>
    </RadixTooltip.Root>
  );
});

export default Tooltip;
