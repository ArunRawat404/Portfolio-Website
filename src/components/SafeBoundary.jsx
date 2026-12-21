import { Component } from 'react';

// Keeps the rest of the page visible if a 3D scene fails (e.g. no WebGL on the device or crawler).
class SafeBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error) {
        console.warn('3D scene could not be rendered:', error);
    }

    render() {
        if (this.state.hasError) return this.props.fallback ?? null;
        return this.props.children;
    }
}

export default SafeBoundary;
