import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

export function StickerImage({ url, label, className = "" }) {
    return (_jsxs("span", { className: `sticker-render ${className}`.trim(), role: "img", "aria-label": label || "AUREON sticker", children: [_jsx("img", { src: url, alt: "", loading: "lazy", onError: (event) => { const wrapper = event.currentTarget.closest(".sticker-render"); if (wrapper) wrapper.classList.add("is-broken"); } }), _jsx("span", { className: "sticker-render-fallback", "aria-hidden": true, children: label || "✨" })] }));
}
