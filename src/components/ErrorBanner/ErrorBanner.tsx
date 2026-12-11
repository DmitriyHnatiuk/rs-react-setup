import style from './style.module.css';

type PropsType = {
  message: string;
  onClose?: () => void;
};

export default function ErrorBanner({ message, onClose }: PropsType) {
  return (
    <div className={style.errorBanner}>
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
