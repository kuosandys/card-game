import { useEffect, useRef } from 'react';

import { Box } from '@/ui/Box';
import { Typography } from '@/ui/Typography';

import styles from './PlayerField.module.css';

export const PlayerField = ({
  label,
  value,
}: {
  label: string;
  value: string;
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const resizeTextarea = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight + 1}px`;
    }
  };

  useEffect(() => {
    resizeTextarea();
    window.addEventListener('resize', resizeTextarea);
    return () => window.removeEventListener('resize', resizeTextarea);
  }, [value]);

  return (
    <Box>
      <label htmlFor={`${label}-input`} className={styles.label}>
        <Typography variant="p">{label}:</Typography>
      </label>
      <textarea
        ref={textareaRef}
        id={`${label}-input`}
        name={label}
        value={value}
        readOnly
        className={styles.textArea}
        aria-label={`${label} value`}
        rows={1}
      />
    </Box>
  );
};
