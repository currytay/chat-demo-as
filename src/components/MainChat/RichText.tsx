import { Fragment } from 'react';
import * as RadixTooltip from '@radix-ui/react-tooltip';
import Icon from '../Icon';
import type { Segment, CitationTooltipData } from '../../data/mainChatData';
import styles from './RichText.module.css';

type Props = {
  segments: Segment[];
};

function TooltipInner({ data }: { data: CitationTooltipData }) {
  if (data.type === 'persona') {
    return (
      <>
        <div className={styles.tooltipAvatar}>
          <img src={data.avatar} alt="" />
        </div>
        <div className={styles.tooltipBody}>
          <p className={styles.tooltipName}>{data.name}</p>
          <p className={styles.tooltipQuote}>{data.quote}</p>
        </div>
      </>
    );
  }

  return (
    <>
      <div className={styles.tooltipIcon}>
        <Icon name={data.icon} size={14} />
      </div>
      <div className={styles.tooltipBody}>
        <p className={styles.tooltipName}>{data.headline}</p>
        <p className={styles.tooltipSubtitle}>{data.subtitle}</p>
      </div>
    </>
  );
}

function CitationPill({
  label,
  dotColor,
  tooltip,
}: {
  label: string;
  dotColor?: string;
  tooltip?: CitationTooltipData;
}) {
  const pill = (
    <span className={styles.citation}>
      {dotColor && (
        <span
          className={styles.dot}
          style={{ backgroundColor: dotColor }}
          aria-hidden="true"
        />
      )}
      {label}
    </span>
  );

  if (!tooltip) return pill;

  return (
    <RadixTooltip.Root>
      <RadixTooltip.Trigger asChild>{pill}</RadixTooltip.Trigger>
      <RadixTooltip.Portal>
        <RadixTooltip.Content
          className={styles.tooltipContent}
          side="bottom"
          sideOffset={4}
          collisionPadding={16}
        >
          <TooltipInner data={tooltip} />
        </RadixTooltip.Content>
      </RadixTooltip.Portal>
    </RadixTooltip.Root>
  );
}

export default function RichText({ segments }: Props) {
  return (
    <span>
      {segments.map((seg, i) => {
        if (seg.type === 'text') {
          const parts = seg.content.split('\n\n');
          return (
            <Fragment key={i}>
              {parts.map((part, j) => (
                <Fragment key={j}>
                  {j > 0 && (
                    <>
                      <br />
                      <br />
                    </>
                  )}
                  {part}
                </Fragment>
              ))}
            </Fragment>
          );
        }

        if (seg.type === 'citation') {
          return (
            <CitationPill
              key={i}
              label={seg.label}
              dotColor={seg.dotColor}
              tooltip={seg.tooltip}
            />
          );
        }

        if (seg.type === 'tag') {
          return (
            <span key={i} className={styles.tag}>
              {seg.label}
            </span>
          );
        }

        return null;
      })}
    </span>
  );
}
