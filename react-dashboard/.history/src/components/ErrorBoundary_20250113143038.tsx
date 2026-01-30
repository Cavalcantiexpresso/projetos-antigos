import { Component, ErrorInfo, ReactNode } from "react"

interface ErrorBoundaryProps {
    children: ReactNode;
}


interface ErrorBoundaryProps {
    hasError: boolean;
    error: Error | null;
    errorinfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    construtor(props: ErrorBoundaryProps) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorinfo: null;
        };
    }
    static getDerivesStateFromError(error: Error): ErrorBoundaryState {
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

export default ErrorBoundary;