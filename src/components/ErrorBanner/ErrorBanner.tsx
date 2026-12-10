import style from './style.module.css';

type PropsType = {
  message: string;
};

export default function ErrorBanner({ message }: PropsType) {
  return (
    <div className={style.errorBanner}>
      <span className={style.errorText}>{message}</span>
    </div>
  );
}
