import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from '../Button/Button';

import styles from './style.module.css';

type PropsType = {
  children: ReactNode;
};

type StateType = {
  hasError: boolean;
  error: Error | null;
};

export default class ErrorBoundary extends Component<PropsType, StateType> {
  constructor(props: PropsType) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): StateType {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  resetError = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className={styles.errorBoundary}>
          <h2>Something went wrong</h2>
          <p>{this.state.error?.message ?? 'Unexpected rendering error.'}</p>
          <Button onClick={this.resetError}>Try again</Button>
        </div>
      );
    }

    return this.props.children;
  }
}
