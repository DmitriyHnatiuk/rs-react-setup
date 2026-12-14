import Toast from '../../Toast/Toast';
import ErrorBanner from '../ErrorBanner';

type PropsType = {
  error: string | null;
  onClose: () => void;
};

export default function ErrorToast({ error, onClose }: PropsType) {
  return (
    <Toast isOpen={Boolean(error)} onClose={onClose}>
      <ErrorBanner message={error} />
    </Toast>
  );
}
