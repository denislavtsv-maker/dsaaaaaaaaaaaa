import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { Clock, X } from "lucide-react";
import { IconButton } from "./ui.js?v=20261206-v10-cpanel-repair-1";

// Message 3.0: schedule a message for later and list/cancel pending ones.
// Server contract: action scheduleMessage {id, text, sendAt (ISO)} and
// cancelScheduled {target}. Pending items arrive in snapshot.scheduled.

function localMin() {
    const d = new Date(Date.now() + 60 * 1000);
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function ScheduleButton({ disabled, onSchedule, t }) {
    const [open, setOpen] = useState(false);
    const [when, setWhen] = useState("");
    const ms = when ? new Date(when).getTime() : NaN;
    const valid = Number.isFinite(ms) && ms >= Date.now() + 60 * 1000 && ms <= Date.now() + 30 * 86400 * 1000;
    return _jsxs("span", { className: "schedule-anchor", children: [
        _jsx(IconButton, { icon: Clock, label: t("Schedule message", "Насрочи съобщение"), disabled, onClick: () => setOpen(!open) }),
        open && _jsxs("div", { className: "schedule-pop panel", role: "dialog", "aria-label": t("Schedule message", "Насрочи съобщение"), children: [
            _jsxs("div", { className: "schedule-head", children: [
                _jsx("strong", { children: t("Send later", "Изпрати по-късно") }),
                _jsx(IconButton, { icon: X, label: t("Close", "Затвори"), onClick: () => setOpen(false) })
            ] }),
            _jsx("input", { type: "datetime-local", min: localMin(), value: when, onChange: (e) => setWhen(e.target.value), "aria-label": t("Date and time", "Дата и час") }),
            _jsx("small", { children: t("Between 1 minute and 30 days from now.", "Между 1 минута и 30 дни от сега.") }),
            _jsx("button", { type: "button", className: "button primary", disabled: !valid, onClick: () => { onSchedule(new Date(when).toISOString()); setOpen(false); setWhen(""); }, children: t("Schedule", "Насрочи") })
        ] })
    ] });
}

export function ScheduledList({ items, onCancel, t }) {
    if (!items || !items.length) return null;
    return _jsxs("div", { className: "scheduled-list", "aria-label": t("Scheduled messages", "Насрочени съобщения"), children: [
        _jsx("small", { className: "scheduled-title", children: t("Scheduled", "Насрочени") + " · " + items.length }),
        items.map((s) => _jsxs("div", { className: "scheduled-item", children: [
            _jsxs("span", { children: [
                _jsx("b", { children: new Date(s.sendAt).toLocaleString() }),
                _jsx("em", { children: s.text || t("(attachment)", "(прикачен файл)") })
            ] }),
            _jsx(IconButton, { icon: X, label: t("Cancel scheduled message", "Отмени насроченото"), onClick: () => onCancel(s.id) })
        ] }, s.id))
    ] });
}
