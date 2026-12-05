import { Component, type ReactNode } from 'react';

/** Switch to a fallback when a child throws while rendering (keeps the demo running on PCs without WebGL) */
export class ErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn('Rendering switched to the fallback view', error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
