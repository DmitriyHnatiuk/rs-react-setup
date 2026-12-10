import style from './style.module.css';

type PropsType = {
  isLoading: boolean;
};
export default function SubmitButton({ isLoading }: PropsType) {
  return (
    <button type="submit" className={style.submitButton} disabled={isLoading}>
      Search
    </button>
  );
}
