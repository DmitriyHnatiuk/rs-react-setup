import { useState } from 'react';
import styles from './style.module.css';

export default function ErrorTrigger() {
  const [shouldThrow, setShouldThrow] = useState(false);

  function handleTrigger(): void {
    setShouldThrow(true);
  }

  if (shouldThrow) {
    throw new Error('Test error from ErrorTrigger');
  }

  return (
    <button type="button" className={styles.triggerButton} onClick={handleTrigger}>
      Trigger error
    </button>
  );
}
