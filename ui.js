import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowRight, Search, X } from "lucide-react";
import { Link } from "react-router";
import { useApp } from "./state.js?v=20261206-v10-cpanel-repair-1";
export const media = (name) => `${"/"}media/${name}.webp`;
export function safeImageUrl(value) {
    const url = value.trim();
    if (/^https:\/\//i.test(url))
        return url;
    if (/^data:image\/(?:png|jpeg|webp|gif);base64,[a-z0-9+/]+=*$/i.test(url))
        return url;
    if (/^\/api\/v1\/uploads\/[a-f0-9]{32}$/i.test(url))
        return url;
    try {
        const parsed = new URL(url, window.location.origin);
        if (parsed.origin === window.location.origin &&
            /^\/api\/v1\/uploads\/[a-f0-9]{32}$/i.test(parsed.pathname) &&
            !parsed.search &&
            !parsed.hash)
            return parsed.href;
    }
    catch {
        return undefined;
    }
    return undefined;
}
export function Brand({ iconOnly = false }) {
    return (_jsxs("span", { className: "brand", children: [_jsxs("svg", { viewBox: "0 0 38 38", width: "36", height: "36", "aria-hidden": "true", children: [_jsx("path", { d: "M18.9 2.5 36 32.5l-8.3-2.8-8.8-15.2-8.6 15.2L2 32.5 18.9 2.5Z", fill: "currentColor" }), _jsx("path", { d: "m19 20.5 4.1 7.2L19 34l-4.1-6.3 4.1-7.2Z", fill: "currentColor" })] }), !iconOnly && _jsx("b", { children: "AUREON" })] }));
}
export function Avatar({ person, size = 36, status = false, frame, }) {
    const imageUrl = typeof person?.avatar === "string" && person.avatar ? safeImageUrl(person.avatar) : undefined;
    const [imageFailed, setImageFailed] = useState(false);
    useEffect(() => { setImageFailed(false); }, [imageUrl]);
    const activeFrame = frame || person?.avatarFrame || undefined;
    const showImage = Boolean(imageUrl && !imageFailed);
    const initials = person?.initials || (person?.name ? person.name.trim().slice(0, 1).toLocaleUpperCase() : "A");
    return (_jsxs("span", {
        className: `avatar tone-${person?.color || "purple"} ${activeFrame ? `frame-${activeFrame}` : ""} ${showImage ? "has-image" : "no-image"}`,
        style: { width: size, height: size, fontSize: size * 0.32 },
        "aria-label": person?.name || "AUREON user",
        children: [
            showImage
                ? _jsx("img", { className: "avatar-image", src: imageUrl, alt: "", loading: "lazy", decoding: "async", draggable: false, onError: () => setImageFailed(true) })
                : _jsx("span", { className: "avatar-initials", "aria-hidden": true, children: initials }),
            status && _jsx("i", { className: `presence ${person?.presence || "offline"}` })
        ]
    }));
}
export function IconButton({ icon: Icon, label, className = "", ...props }) {
    return (_jsx("button", { type: "button", className: `icon-button ${className}`, title: label, "aria-label": label, ...props, children: _jsx(Icon, { size: 19, strokeWidth: 1.8 }) }));
}
export function Empty({ title, detail, icon: Icon = ArrowDownRight, }) {
    const { t } = useApp();
    return (_jsxs("div", { className: "empty", children: [_jsx(Icon, { size: 28 }), _jsx("strong", { children: t(title) }), detail && _jsx("p", { children: t(detail) })] }));
}
export function PageHeading({ label, title, detail, icon: Icon, action, }) {
    const { t } = useApp();
    return (_jsxs("header", { className: "page-heading", children: [_jsxs("div", { children: [_jsxs("div", { className: "eyebrow", children: [_jsx(Icon, { size: 15 }), t(label)] }), _jsx("h1", { children: t(title) }), _jsx("p", { children: t(detail) })] }), action && _jsx("div", { className: "heading-action", children: action })] }));
}
export function SectionTitle({ icon: Icon, title, to, action, }) {
    const { t } = useApp();
    return (_jsxs("div", { className: "section-title", children: [_jsxs("h2", { children: [_jsx(Icon, { size: 19, strokeWidth: 1.8 }), t(title)] }), to && (_jsxs(Link, { className: "text-link", to: to, children: [t("View all", "Виж всички"), _jsx(ArrowRight, { size: 14 })] })), action] }));
}
export function SearchField({ value, onChange, placeholder, autoFocus = false, }) {
    const { t } = useApp();
    const label = t(placeholder || ["Search…", "Търси…"]);
    return (_jsxs("label", { className: "search-field", children: [_jsx(Search, { size: 17 }), _jsx("input", { type: "search", "data-dialog-focus": autoFocus || undefined, value: value, onChange: (e) => onChange(e.target.value), placeholder: label, "aria-label": label })] }));
}
export function Tabs({ options, value, onChange, }) {
    const { t } = useApp();
    return (_jsx("div", { className: "tabs", children: options.map(([key, label]) => (_jsx("button", { type: "button", "aria-pressed": value === key, className: value === key ? "selected" : "", onClick: () => onChange(key), children: t(label) }, key))) }));
}
export function Modal({ title, onClose, children, }) {
    const { t, toast } = useApp();
    const dialog = useRef(null);
    useEffect(() => {
        const element = dialog.current;
        element?.showModal();
        element?.querySelector("[data-dialog-focus]")?.focus();
    }, []);
    const close = () => {
        dialog.current?.close();
        onClose();
    };
    return (_jsx("dialog", { className: "modal", ref: dialog, "aria-label": t(title), onCancel: (event) => {
            event.preventDefault();
            close();
        }, onClick: (e) => {
            if (e.target === e.currentTarget)
                close();
        }, children: _jsxs("div", { className: "modal-inner", children: [_jsxs("div", { className: "modal-head", children: [_jsx("h2", { children: t(title) }), _jsx(IconButton, { icon: X, label: t("Close", "Затвори"), onClick: close })] }), children, toast && (_jsx("div", { className: "inline-notice modal-feedback", role: "status", children: toast }))] }) }));
}
export function Confirm({ title, detail, close, accept, busy, danger, }) {
    const { t } = useApp();
    return (_jsxs(Modal, { title: title, onClose: close, children: [_jsx("p", { className: "muted", children: t(detail) }), _jsxs("div", { className: "modal-actions", children: [_jsx("button", { className: "button secondary", onClick: close, children: t("Cancel", "Отказ") }), _jsx("button", { className: `button ${danger ? "danger" : "primary"}`, disabled: busy, onClick: accept, children: t("Confirm", "Потвърди") })] })] }));
}
export const all = ["all", ["All", "Всички"]];
export const tags = [
    ["general", ["General", "Общо"]],
    ["design", ["Design", "Дизайн"]],
    ["music", ["Music", "Музика"]],
    ["gaming", ["Gaming", "Игри"]],
];
export const includes = (query, ...values) => values.join(" ").toLocaleLowerCase().includes(query.toLocaleLowerCase().trim());
export function safeLink(url) {
    try {
        const parsed = new URL(url);
        return ["https:", "http:"].includes(parsed.protocol) ? parsed.href : undefined;
    }
    catch {
        return undefined;
    }
}
