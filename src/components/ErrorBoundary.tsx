import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected application error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Application boundary caught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0B0F17] text-white flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-[#111824] border border-white/10 rounded-xl p-8">
            <p className="text-xs font-mono tracking-wider text-[#D97736] mb-3">
              Copperr Technology
            </p>
            <h1 className="text-2xl font-display font-bold mb-3">
              Something interrupted this view
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              Please reload the page or return to the homepage. If the issue persists, contact{' '}
              <a href="mailto:info@copperrtech.com" className="text-[#D97736] underline">
                info@copperrtech.com
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="px-5 py-2.5 text-sm font-semibold bg-[#B85A26] hover:bg-[#9A4618] text-white rounded-lg transition-colors"
            >
              Return Home
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
