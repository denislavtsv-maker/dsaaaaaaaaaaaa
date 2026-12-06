import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { createPortal } from "react-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { Clock, Cpu, Flag, Gamepad2, Hand, Heart, Hash, Leaf, Lightbulb, Orbit, PartyPopper, PawPrint, Plane, Search, Smile, Sparkles, Star, Trophy, User, Utensils, } from "lucide-react";
import { BASE, SKIN_TONES, applyTone, flagName, isFlag, search } from "./emojiModel.js?v=20261206-v10-cpanel-repair-1";
import { useApp } from "./state.js?v=20261206-v10-cpanel-repair-1";
const CAT_ICONS = [Smile, User, Hand, PawPrint, Leaf, Utensils, Plane, Trophy, Gamepad2, PartyPopper, Lightbulb, Cpu, Heart, Hash, Orbit, Sparkles, Flag];
const CAT_NAMES = [
    ["Smileys", "Усмивки"], ["People", "Хора"], ["Gestures", "Жестове"], ["Animals", "Животни"],
    ["Nature", "Природа"], ["Food", "Храна"], ["Travel", "Пътувания"], ["Activities", "Дейности"],
    ["Games", "Игри"], ["Celebration", "Празник"], ["Objects", "Предмети"], ["Tech", "Техника"],
    ["Hearts", "Сърца"], ["Symbols", "Символи"], ["Space", "Космос"], ["Fantasy", "Фантазия"], ["Flags", "Знамена"],
];
const TONE_NAMES = [
    ["Default", "По подразбиране"], ["Light", "Светъл"], ["Medium-light", "Средно светъл"],
    ["Medium", "Среден"], ["Medium-dark", "Средно тъмен"], ["Dark", "Тъмен"],
];
const PAGE = 120;
const SEARCH_LIMIT = 400;
const LONG_PRESS_MS = 500;
const KEY = "aureon-emoji";
const isEmojiString = (v) => typeof v === "string" && v.length > 0 && v.length <= 32;
function load() {
    try {
        const v = JSON.parse(localStorage.getItem(KEY) || "{}");
        return {
            recent: Array.isArray(v.recent) ? v.recent.filter(isEmojiString).slice(0, 32) : [],
            fav: Array.isArray(v.fav) ? v.fav.filter(isEmojiString).slice(0, 64) : [],
            tone: Number.isInteger(v.tone) && v.tone >= 0 && v.tone < SKIN_TONES.length ? v.tone : 0,
        };
    }
    catch {
        return { recent: [], fav: [], tone: 0 };
    }
}
export function EmojiPicker({ onPick, onClose, style, rootRef }) {
    const { t, lang } = useApp();
    const [store, setStore] = useState(load);
    const [tab, setTab] = useState(() => (store.recent.length ? 0 : 2));
    const [q, setQ] = useState("");
    const [limit, setLimit] = useState(PAGE);
    const [hover, setHover] = useState("");
    const grid = useRef(null);
    const pressTimer = useRef(null);
    const longPressed = useRef(false);
    const tone = store.tone;
    const searching = q.trim().length > 0;
    const save = (next) => {
        setStore(next);
        try {
            localStorage.setItem(KEY, JSON.stringify(next));
        }
        catch { }
    };
    const label = (ch, name) => (isFlag(ch) ? flagName(ch, lang) ?? name : name);
    const tabLabel = (i) => (i === 0 ? ["Recent", "Скорошни"] : i === 1 ? ["Favorites", "Любими"] : CAT_NAMES[i - 2]);
    const items = useMemo(() => {
        if (searching)
            return search(q, SEARCH_LIMIT).map((e) => ({ ch: applyTone(e.ch, tone), name: label(e.ch, e.name) }));
        if (tab === 0)
            return store.recent.map((ch) => ({ ch, name: "" }));
        if (tab === 1)
            return store.fav.map((ch) => ({ ch, name: "" }));
        return BASE.filter((e) => e.cat === tab - 2).map((e) => ({ ch: applyTone(e.ch, tone), name: label(e.ch, e.name) }));
    }, [q, searching, tab, store.recent, store.fav, tone, lang]);
    const shown = items.slice(0, limit);
    useEffect(() => setLimit(PAGE), [q, tab]);
    const pick = (ch) => {
        onPick(ch);
        save({ ...store, recent: [ch, ...store.recent.filter((r) => r !== ch)].slice(0, 32) });
    };
    const toggleFav = (ch) => save({
        ...store,
        fav: store.fav.includes(ch) ? store.fav.filter((f) => f !== ch) : [ch, ...store.fav].slice(0, 64),
    });
    const cancelPress = () => {
        if (pressTimer.current !== null) {
            window.clearTimeout(pressTimer.current);
            pressTimer.current = null;
        }
    };
    const startPress = (ch) => {
        cancelPress();
        longPressed.current = false;
        pressTimer.current = window.setTimeout(() => {
            pressTimer.current = null;
            longPressed.current = true;
            toggleFav(ch);
        }, LONG_PRESS_MS);
    };
    useEffect(() => cancelPress, []);
    const keys = (e) => {
        if (e.key === "Escape") {
            e.stopPropagation();
            onClose();
            return;
        }
        const cells = [...(grid.current?.querySelectorAll("button.emoji-cell") ?? [])];
        const i = cells.indexOf(document.activeElement);
        if (i < 0)
            return;
        const cols = Math.max(1, getComputedStyle(grid.current).gridTemplateColumns.split(" ").length);
        const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols };
        const next = e.key in step ? i + step[e.key] : e.key === "Home" ? 0 : e.key === "End" ? cells.length - 1 : -1;
        if (next >= 0 && next < cells.length) {
            e.preventDefault();
            cells[next].focus();
        }
    };
    const tabCount = CAT_NAMES.length + 2;
    return (_jsxs("div", { ref: rootRef, className: `emoji-pop ${style?.position === "fixed" ? "emoji-pop-portal" : ""}`, role: "dialog", "aria-label": t("Emoji", "Емоджи"), onKeyDown: keys, style: style, children: [_jsxs("label", { className: "emoji-search", children: [_jsx(Search, { size: 15 }), _jsx("input", { autoFocus: true, value: q, onChange: (e) => setQ(e.target.value), placeholder: t("Search emoji…", "Търси емоджи…"), "aria-label": t("Search emoji", "Търси емоджи") })] }), _jsx("div", { className: "emoji-tabs", role: "tablist", "aria-label": t("Emoji categories", "Категории емоджи"), children: Array.from({ length: tabCount }, (_, i) => {
                    const Icon = i === 0 ? Clock : i === 1 ? Star : CAT_ICONS[i - 2];
                    const name = tabLabel(i);
                    const active = !searching && tab === i;
                    return (_jsx("button", { type: "button", role: "tab", "aria-selected": active, title: t(name), "aria-label": t(name), className: active ? "on" : "", onClick: () => { setQ(""); setTab(i); }, children: _jsx(Icon, { size: 16 }) }, i));
                }) }), _jsxs("div", { className: "emoji-grid", ref: grid, role: "grid", "aria-label": t(tabLabel(tab)), children: [items.length === 0 && _jsx("p", { className: "emoji-empty", children: t("Nothing here yet", "Още няма нищо тук") }), shown.map((e, i) => (_jsx("button", { type: "button", className: "emoji-cell", title: e.name || e.ch, "aria-label": e.name || e.ch, onMouseEnter: () => setHover(e.ch), onFocus: () => setHover(e.ch), onPointerDown: () => startPress(e.ch), onPointerUp: cancelPress, onPointerLeave: cancelPress, onPointerCancel: cancelPress, onClick: () => {
                            if (longPressed.current) {
                                longPressed.current = false;
                                return;
                            }
                            pick(e.ch);
                        }, onContextMenu: (ev) => { ev.preventDefault(); toggleFav(e.ch); }, children: e.ch }, `${i}-${e.ch}`)))] }), items.length > shown.length && (_jsx("button", { type: "button", className: "emoji-more", onClick: () => setLimit((n) => n + PAGE), children: t(["Show more", "Покажи още"]) })), _jsxs("div", { className: "emoji-foot", children: [_jsx("span", { className: "emoji-preview", "aria-live": "polite", children: hover || "✨" }), _jsx("button", { type: "button", title: t("Favorite (hold an emoji to toggle)", "Любимо (задръж емоджи, за да сменяш)"), "aria-pressed": !!hover && store.fav.includes(hover), disabled: !hover, onClick: () => toggleFav(hover), children: _jsx(Star, { size: 15 }) }), _jsx("span", { className: "emoji-tones", role: "group", "aria-label": t("Skin tone", "Тон на кожата"), children: SKIN_TONES.map((mark, i) => (_jsx("button", { type: "button", "aria-pressed": tone === i, title: t(TONE_NAMES[i]), "aria-label": t(TONE_NAMES[i]), className: "tone t" + i, onClick: () => save({ ...store, tone: i }), children: "\u{1F44D}" + mark }, i))) })] })] }));
}
export function EmojiButton({ onPick, label, disabled, portal = false }) {
    const [open, setOpen] = useState(false);
    const [position, setPosition] = useState();
    const box = useRef(null);
    const pickerRef = useRef(null);
    useEffect(() => {
        if (!open)
            return;
        const reposition = () => {
            const anchor = box.current;
            if (!anchor || !portal)
                return;
            const rect = anchor.getBoundingClientRect();
            const width = Math.min(392, Math.max(240, window.innerWidth - 24));
            const height = Math.min(460, Math.round(window.innerHeight * 0.62));
            const left = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12));
            let top = rect.top - height - 10;
            if (top < 12)
                top = Math.min(window.innerHeight - height - 12, rect.bottom + 10);
            setPosition({ position: "fixed", left, top, bottom: "auto", right: "auto", insetInlineStart: "auto", insetInlineEnd: "auto", width, height, zIndex: 10000 });
        };
        const away = (event) => {
            const target = event.target;
            if (!box.current?.contains(target) && !pickerRef.current?.contains(target))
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
    const picker = open ? _jsx(EmojiPicker, { rootRef: pickerRef, style: portal ? position : undefined, onPick: (emoji) => { onPick(emoji); setOpen(false); }, onClose: () => setOpen(false) }) : null;
    return (_jsxs(_Fragment, { children: [_jsxs("span", { className: "emoji-anchor", ref: box, children: [_jsx("button", { type: "button", className: "icon-button", title: label, "aria-label": label, "aria-expanded": open, disabled: disabled, onClick: () => setOpen((value) => !value), children: _jsx(Smile, { size: 19 }) }), !portal && picker] }), portal && picker && position && typeof document !== "undefined" ? createPortal(picker, document.body) : null] }));
}
