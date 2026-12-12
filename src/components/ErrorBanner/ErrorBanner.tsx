import style from './style.module.css';

type PropsType = {
  message: string;
  onClose?: () => void;
  isAbsolute?: boolean;
};

export default function ErrorBanner({ message, onClose, isAbsolute }: PropsType) {
  return (
    <div className={`${style.errorBanner} ${isAbsolute ? style.positionAbsolute : ' '}`}>
      <span className={style.errorText}>{message}</span>
      {onClose ? (
        <button type="button" onClick={onClose}>
          &times;
        </button>
      ) : (
        ''
      )}
    </div>
  );
}
