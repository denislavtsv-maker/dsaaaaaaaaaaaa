import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { Sticker as StickerIcon, Trash2, Upload } from "lucide-react";
import { StickerImage } from "./StickerImage.js?v=20261206-v10-cpanel-repair-1";
import { demoMode, uploadAttachment } from "./api.js?v=20261206-v10-cpanel-repair-1";
import { useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";
const readAsDataUrl = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
});
function Group({ title, list, onPick }) {
    return (_jsxs("section", { "aria-label": title, children: [_jsx("small", { className: "muted", children: title }), _jsx("div", { className: "sticker-grid", children: list.map((s) => (_jsxs("button", { type: "button", className: "sticker-tile", title: s.emoji, "aria-label": s.emoji, onClick: () => onPick(s.id), children: [_jsx("img", { src: s.url, alt: "", loading: "lazy", onError: (event) => { const tile = event.currentTarget.closest(".sticker-tile"); if (tile) tile.classList.add("is-broken"); } }), _jsx("span", { className: "sticker-tile-fallback", "aria-hidden": true, children: s.emoji || "✨" })] }, s.id))) })] }));
}
export function StickerPicker({ onPick, style, rootRef }) {
    const { t, data } = useWorkspace();
    const originals = data.stickers.filter((s) => !s.own);
    const mine = data.stickers.filter((s) => s.own);
    return (_jsxs("div", { ref: rootRef, className: "sticker-pop", role: "dialog", "aria-label": t("Stickers", "Стикери"), style: style, children: [originals.length > 0 && _jsx(Group, { title: "AUREON Originals", list: originals, onPick: onPick }), mine.length > 0 && _jsx(Group, { title: t("My stickers", "Моите стикери"), list: mine, onPick: onPick }), originals.length === 0 && mine.length === 0 && _jsx("p", { className: "sticker-empty", children: t("No stickers are available. Apply database migration 030 and reload.", "Няма налични стикери. Приложи миграция 030 и презареди.") })] }));
}
export function StickerButton({ onPick, disabled, portal = false }) {
    const { t } = useWorkspace();
    const [open, setOpen] = useState(false);
    const [position, setPosition] = useState();
    const anchor = useRef(null);
    const pickerRef = useRef(null);
    useEffect(() => {
        if (!open)
            return;
        const reposition = () => {
            if (!portal || !anchor.current)
                return;
            const rect = anchor.current.getBoundingClientRect();
            const width = Math.min(330, Math.max(240, window.innerWidth - 24));
            const height = Math.min(340, Math.round(window.innerHeight * 0.58));
            const left = Math.max(12, Math.min(rect.right - width, window.innerWidth - width - 12));
            let top = rect.top - height - 10;
            if (top < 12)
                top = Math.min(window.innerHeight - height - 12, rect.bottom + 10);
            setPosition({ position: "fixed", left, top, bottom: "auto", right: "auto", width, maxHeight: height, zIndex: 10000 });
        };
        const away = (event) => {
            const target = event.target;
            if (!anchor.current?.contains(target) && !pickerRef.current?.contains(target))
                setOpen(false);
        };
        reposition();
        document.addEventListener("pointerdown", away);
        window.addEventListener("resize", reposition);
        window.addEventListener("scroll", reposition, true);
        return () => {
            document.removeEventListener("pointerdown", away);
            window.removeEventListener("resize", reposition);
            window.removeEventListener("scroll", reposition, true);
        };
    }, [open, portal]);
    const picker = open ? _jsx(StickerPicker, { rootRef: pickerRef, style: portal ? position : undefined, onPick: (id) => { setOpen(false); onPick(id); } }) : null;
    return (_jsxs(_Fragment, { children: [_jsxs("span", { className: "emoji-anchor", style: { position: "relative" }, ref: anchor, children: [_jsx("button", { type: "button", className: "icon-button", title: t("Stickers", "Стикери"), "aria-label": t("Stickers", "Стикери"), "aria-expanded": open, disabled: disabled, onClick: () => setOpen((value) => !value), children: _jsx(StickerIcon, { size: 19 }) }), !portal && picker] }), portal && picker && position && typeof document !== "undefined" ? createPortal(picker, document.body) : null] }));
}
export function StickerAdder({ shared = false, disabled = false }) {
    const { t, mutate, pending } = useWorkspace();
    const [emoji, setEmoji] = useState("⭐");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const input = useRef(null);
    const add = async (picked) => {
        if (!picked)
            return;
        setError("");
        if (!/^image\/(png|jpeg|webp|gif)$/.test(picked.type)) {
            setError(t("Use PNG, JPEG, WebP or GIF.", "Използвай PNG, JPEG, WebP или GIF."));
            return;
        }
        if (picked.size > 1024 * 1024) {
            setError(t("Choose a file smaller than 1 MB.", "Избери файл под 1 MB."));
            return;
        }
        setBusy(true);
        try {
            const attachment = demoMode
                ? { name: picked.name, type: picked.type, url: await readAsDataUrl(picked) }
                : await uploadAttachment(picked);
            await mutate({ type: "addSticker", attachment, text: emoji.trim() || "⭐", ...(shared ? { value: true } : {}) }, ["Sticker added", "Стикерът е добавен"]);
        }
        catch {
            setError(t("Upload failed. Check the size (up to 512 × 512 px) and try again.", "Качването не успя. Провери размера (до 512 × 512 px) и опитай пак."));
        }
        finally {
            setBusy(false);
            if (input.current)
                input.current.value = "";
        }
    };
    return (_jsxs("div", { className: "sec-actions", children: [_jsx("input", { "aria-label": t("Sticker emoji", "Емоджи на стикера"), value: emoji, maxLength: 8, onChange: (e) => setEmoji(e.target.value), style: { width: 90 } }), _jsxs("button", { type: "button", className: "button primary", disabled: busy || pending || disabled, onClick: () => input.current?.click(), children: [_jsx(Upload, { size: 15 }), " ", busy ? t("Uploading…", "Качване…") : t("Add sticker", "Добави стикер")] }), _jsx("input", { ref: input, type: "file", accept: "image/png,image/jpeg,image/webp,image/gif", hidden: true, onChange: (e) => void add(e.target.files?.[0]) }), error && _jsx("small", { role: "alert", children: error })] }));
}
export function StickerStudio() {
    const { t, data, mutate, pending } = useWorkspace();
    const mine = data.stickers.filter((s) => s.own);
    return (_jsxs("section", { className: "studio", "aria-labelledby": "sticker-studio-title", children: [_jsxs("header", { children: [_jsx("strong", { id: "sticker-studio-title", children: t("Sticker Studio", "Студио за стикери") }), _jsxs("span", { className: "muted", children: [mine.length, " / 40"] })] }), _jsx("small", { className: "muted", children: t("Your stickers: PNG, JPEG, WebP or GIF up to 1 MB and 512 × 512 px. Only you and the people you message can see them.", "Твоите стикери: PNG, JPEG, WebP или GIF до 1 MB и 512 × 512 px. Виждаш ги ти и хората, с които пишеш.") }), _jsx(StickerAdder, { disabled: mine.length >= 40 }), _jsx("div", { className: "sticker-grid", children: mine.map((s) => (_jsxs("div", { className: "sticker-tile", children: [_jsx(StickerImage, { url: s.url, label: s.emoji, className: "sticker-tile-image" }), _jsx("button", { type: "button", className: "sticker-remove", disabled: pending, "aria-label": t("Remove sticker", "Премахни стикера"), onClick: () => void mutate({ type: "removeSticker", id: s.id }, ["Sticker removed", "Стикерът е премахнат"]), children: _jsx(Trash2, { size: 13 }) })] }, s.id))) }), !mine.length && _jsx("small", { className: "muted", children: t("No personal stickers yet.", "Още нямаш лични стикери.") })] }));
}
