import { Button } from '../Button/Button';

import style from './style.module.css';

type PropsType = {
  message: string | null;
  onClose?: () => void;
  isAbsolute?: boolean;
  variant?: 'default' | 'compact' | 'overlay';
};

export default function ErrorBanner({
  message,
  onClose,
  isAbsolute = false,
  variant = 'default',
}: PropsType) {
  if (!message) return null;

  const classNames = `${style.errorBanner} ${style[variant]}${
    isAbsolute ? ` ${style.positionAbsolute}` : ''
  }`;

  return (
    <div className={classNames}>
      <span className={style.errorText}>{message}</span>
      {onClose && (
        <Button variant="conner" onClick={onClose}>
          &times;
        </Button>
      )}
    </div>
  );
}
