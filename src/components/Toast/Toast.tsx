import type { ReactNode } from 'react';
import { Button } from '../Button/Button';
import styles from './style.module.css';

type ToastProps = {
  isOpen: boolean;
  onClose: () => void;
  children?: ReactNode;
};

export default function Toast({ isOpen, onClose, children }: ToastProps) {
  if (!isOpen) return null;

  return (
    <div className={styles.toast}>
      <div className={styles.content}>{children}</div>
      <Button className={styles.closeButton} onClick={onClose}>
        &times;
      </Button>
    </div>
  );
}
