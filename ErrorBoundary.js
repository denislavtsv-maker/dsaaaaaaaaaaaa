import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from "react";
export class AppErrorBoundary extends React.Component {
    state = { error: null };
    static getDerivedStateFromError(error) {
        return { error };
    }
    componentDidCatch(error, info) {
        console.error("[AUREON] Application render failed", error, info.componentStack);
    }
    render() {
        if (!this.state.error)
            return this.props.children;
        const isBg = typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("bg");
        const title = isBg ? "AUREON срещна неочаквана грешка" : "AUREON ran into an unexpected error";
        const description = isBg
            ? "Приложението не успя да покаже този екран. Можеш да опиташ да го заредиш отново."
            : "The application could not render this screen. You can try reloading it.";
        return (_jsx("main", { className: "aureon-crash-screen", role: "alert", children: _jsxs("section", { className: "aureon-crash-card", children: [_jsx("div", { className: "aureon-crash-mark", "aria-hidden": "true", children: "A" }), _jsx("p", { className: "aureon-crash-eyebrow", children: "AUREON \u00B7 RECOVERY" }), _jsx("h1", { children: title }), _jsx("p", { className: "aureon-crash-description", children: description }), _jsxs("div", { className: "aureon-crash-actions", children: [_jsx("button", { type: "button", className: "aureon-crash-primary", onClick: () => window.location.reload(), children: isBg ? "Презареди приложението" : "Reload application" }), _jsx("button", { type: "button", className: "aureon-crash-secondary", onClick: () => window.location.assign("/api/v1/health-check.php"), children: isBg ? "Провери API" : "Check API" })] }), _jsxs("details", { className: "aureon-crash-details", children: [_jsx("summary", { children: isBg ? "Технически детайли" : "Technical details" }), _jsx("code", { children: this.state.error.message || (isBg ? "Неизвестна грешка при визуализация." : "Unknown render error.") })] }), _jsx("p", { className: "aureon-crash-footnote", children: isBg ? "Провери Console в браузъра, ако проблемът продължи." : "Check the browser console if the problem persists." })] }) }));
    }
}
