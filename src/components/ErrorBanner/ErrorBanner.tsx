import { Button } from './../Button/Button';

import styles from './ErrorBanner.module.css';

type PropsType = {
  message: string | null;
  onClose?: () => void;
  isAbsolute?: boolean;
  variant?: 'default' | 'compact' | 'overlay';
};

export function ErrorBanner({
  message,
  onClose,
  isAbsolute = false,
  variant = 'default',
}: PropsType) {
  if (!message) return null;

  const classNames = `${styles.errorBanner} ${styles[variant]}${
    isAbsolute ? ` ${styles.positionAbsolute}` : ''
  }`;

  return (
    <div className={classNames} role="alert">
      <span className={styles.errorText}>{message}</span>
      {onClose && (
        <Button variant="corner" className={styles.closeBtn} onClick={onClose} aria-label="Close">
          &times;
        </Button>
      )}
    </div>
  );
}

export default ErrorBanner;
