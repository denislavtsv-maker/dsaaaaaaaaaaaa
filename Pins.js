import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo } from "react";
import { Link } from "react-router";
import { Pin, X } from "lucide-react";
import { useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";
export const PIN_LIMIT = 12;
export function resolvePins(data, untitled) {
    const out = [];
    for (const pin of data.pins ?? []) {
        const key = `${pin.kind}-${pin.id}`;
        if (pin.kind === "circle") {
            const c = data.circles.find((x) => x.id === pin.id);
            if (c)
                out.push({ key, kind: pin.kind, id: pin.id, title: c.name, href: `/circles/${c.id}` });
        }
        else if (pin.kind === "conversation") {
            const c = data.conversations.find((x) => x.id === pin.id);
            if (c) {
                const names = c.people.map((id) => data.people.find((p) => p.id === id)?.name).filter(Boolean).join(", ");
                out.push({ key, kind: pin.kind, id: pin.id, title: c.name || names || untitled, href: `/messages/${c.id}` });
            }
        }
        else if (pin.kind === "message") {
            const message = (data.pinboard || []).find((item) => item.messageId === pin.id);
            if (message) {
                const preview = String(message.text || message.attachment?.name || "Прикачен файл").trim();
                out.push({ key, kind: pin.kind, id: pin.id, title: `${message.conversationName}: ${preview.slice(0, 64) || "Съобщение"}`, href: "/pinboard" });
            }
        }
        else if (pin.kind === "room") {
            const r = data.rooms.find((x) => x.id === pin.id);
            if (r)
                out.push({ key, kind: pin.kind, id: pin.id, title: r.name, href: `/live/${r.id}` });
        }
        else if (pin.kind === "person") {
            const p = data.people.find((x) => x.id === pin.id);
            if (p)
                out.push({ key, kind: pin.kind, id: pin.id, title: p.name, href: `/profile/${p.id}` });
        }
    }
    return out;
}
export function PinStrip() {
    const { data, t, mutate, pending } = useWorkspace();
    const untitled = t(["Conversation", "Разговор"]);
    const pins = useMemo(() => resolvePins(data, untitled), [data, untitled]);
    if (!pins.length)
        return null;
    return (_jsxs("nav", { className: "pin-strip", "aria-label": t(["Pinned to Orbit", "Закачено в Orbit"]), children: [_jsx(Pin, { size: 14, "aria-hidden": "true" }), _jsx("ul", { children: pins.map((p) => (_jsxs("li", { className: `pin-chip kind-${p.kind}`, children: [_jsx(Link, { to: p.href, children: p.title }), _jsx("button", { type: "button", disabled: pending, "aria-label": `${t(["Unpin", "Откачи"])}: ${p.title}`, onClick: () => void mutate({ type: "pin", id: p.id, category: p.kind, value: false }), children: _jsx(X, { size: 13, "aria-hidden": "true" }) })] }, p.key))) })] }));
}
export function PinToggle({ kind, id, label, className = "" }) {
    const { data, t, mutate, pending } = useWorkspace();
    const pins = data.pins ?? [];
    const pinned = pins.some((p) => p.kind === kind && p.id === id);
    const full = !pinned && pins.length >= PIN_LIMIT;
    return (_jsxs("button", { type: "button", className: `pin-toggle ${className}`.trim(), "aria-pressed": pinned, disabled: pending || full, title: full ? t(["Orbit is full. Unpin something first.", "Orbit е пълен. Откачи нещо първо."]) : t(label), onClick: () => void mutate({ type: "pin", id, category: kind, value: !pinned }), children: [_jsx(Pin, { size: 14, "aria-hidden": "true" }), _jsx("span", { children: pinned ? t(["Pinned", "Закачено"]) : t(["Pin to Orbit", "Закачи в Orbit"]) })] }));
}
