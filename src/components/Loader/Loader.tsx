import styles from './style.module.css';

type LoaderSize = 'sm' | 'md' | 'lg';

type PropsType = {
  isLoading?: boolean;
  size?: LoaderSize;
};

export default function Loader({ isLoading = true, size = 'md' }: PropsType) {
  return (
    <div className={`${styles.loaderWrapper} ${isLoading ? styles.visible : ''}`}>
      <span className={`${styles.loader} ${styles[size]}`} />
    </div>
  );
}
