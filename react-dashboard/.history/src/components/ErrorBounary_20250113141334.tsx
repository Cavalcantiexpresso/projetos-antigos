import { Component, ErrorInfo, ReactNode } from "react"

interface ErrorBounaryProps {
    children: ReactNode;
}

interface ErrorBounaryProps {
    hasError: boolean;
    error: Error | null;
    errorinfo: ErrorInfo | null;
}

class ErrorBounary extends Component<ErrorBounaryProps, ErrorBounaryState> {
    construtor(props: ErrorBoundaryProps) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorinfo: null;
        };
    }
    static getDerivesStateFromError(error: Error): ErrorBounaryState {
        return {
            hasError: true,
            error,
            errorinfo: null,
        };
    }
    componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
        this.setState({
            error,
            errorInfo,
        });
    }
    render() {
        if (this.state.hasError) {
            return (
                <div style={{
                    padding: "lem", backgroundColor: "#ffe5e5", color: "#900"
                }}
                >
                    <h1>Algo deu errado</h1>
                    <details style={{ whiteSpace: "pre-wrap" }}>
                        {this.state.error && this.state.error.toString()}
                        <br />
                        {this.state.errorinfo?.componentStack}
                    </details>
                    <button onClick={() => window.location.reload()}>Recarregar</button>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBounary;