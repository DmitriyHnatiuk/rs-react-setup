import styles from './Loader.module.css';

type LoaderSize = 'sm' | 'md' | 'lg';

type PropsType = {
  isLoading?: boolean;
  size?: LoaderSize;
};

export function Loader({ isLoading = true, size = 'md' }: PropsType) {
  return (
    <output className={`${styles.loaderWrapper} ${isLoading ? styles.visible : ''}`}>
      <span className={`${styles.loader} ${styles[size]}`} />
    </output>
  );
}

export default Loader;
