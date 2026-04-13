import { useEffect, useState } from 'react';

type Props = {
  text: string;
  /** Characters per second. */
  speed?: number;
  onComplete?: () => void;
};

export default function StreamingText({
  text,
  speed = 40,
  onComplete,
}: Props) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    let i = 0;
    setDisplayed('');
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        onComplete?.();
      }
    }, 1000 / speed);
    return () => clearInterval(interval);
  }, [text, speed, onComplete]);

  return <>{displayed}</>;
}
