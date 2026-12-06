import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { ObservatoryRail, ObservatoryMobile, sections } from "./Observatory.js?v=20261206-ui-menu-polish-2";
import { Activity, ArrowRight, Bell, Bookmark, Check, ChevronDown, CircleDot, CircleHelp, Compass, Gamepad2, Gem, Globe2, House, LogOut, Menu, MessageCircle, Moon, Plus, Radio, Search, Settings, Shield, Sparkles, Sun, UserRound, UsersRound, Vault, } from "lucide-react";
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from "react-router";
import { demoMode } from "./api.js?v=20261206-v10-cpanel-repair-1";
import { SELECTABLE_LANGS } from "./locales.js?v=20261206-v10-cpanel-repair-1";
import { PinStrip } from "./Pins.js?v=20261206-v10-cpanel-repair-1";
import { QuickChat } from "./QuickChat.js?v=20261206-v10-cpanel-repair-1";
import { dictionary as labels, statusLabels, useApp } from "./state.js?v=20261206-v10-cpanel-repair-1";
import { Avatar, Brand, Empty, IconButton, includes, Modal, SearchField } from "./ui.js?v=20261206-v10-cpanel-repair-1";
import { fxClass } from "./progress.js?v=20261206-v10-cpanel-repair-1";
const nav = [
    ["/", "home", House],
    ["/pulse", "pulse", Activity],
    ["/circles", "circles", CircleDot],
    ["/messages", "messages", MessageCircle],
    ["/live", "live", Radio],
    ["/arcade", "arcade", Gamepad2],
    ["/vault", "vault", Vault],
    ["/intelligence", "intelligence", Sparkles],
    ["/discover", "discover", Compass],
    ["/store", "store", Gem],
];
const account = [
    ["/profile", "profile", UserRound],
    ["/settings", "settings", Settings],
    ["/notifications", "notifications", Bell],
    ["/friends", "friends", UsersRound],
    ["/help", "help", CircleHelp],
];
const quick = [
    ["/pulse?compose=1", ["New post", "Нова публикация"], Activity],
    ["/messages?compose=1", ["New conversation", "Нов разговор"], MessageCircle],
    ["/circles?compose=1", ["Create circle", "Създай кръг"], CircleDot],
];
const locales = SELECTABLE_LANGS;
export function Shell() {
    const { data, loading, failure, refresh, toast, t, lang, setLang, mutate, pending, auth } = useApp();
    const loc = useLocation();
    const navigate = useNavigate();
    const [menu, setMenu] = useState("");
    const [search, setSearch] = useState(false);
    const [query, setQuery] = useState("");
    const [quickChatOpen, setQuickChatOpen] = useState(false);
    const menuTrigger = useRef(null);
    const panel = useRef(null);
    const searchTrigger = useRef(null);
    const authPage = loc.pathname === "/login" || loc.pathname === "/register" || loc.pathname === "/recover" || loc.pathname.startsWith("/reset/");
    const guestHome = loc.pathname === "/";
    const showRail = !authPage && (!!data || guestHome);
    const unavailable = !data && failure === "preview_backend_unavailable";
    const unread = data?.noticeDnd ? 0 : (data?.notices.filter((n) => !n.read).length || 0);
    const light = (data?.me.preferences.theme || "light") === "light";
    const themeLabel = light
        ? t("Switch to dark theme", "Към тъмна тема")
        : t("Switch to light theme", "Към светла тема");
    const ThemeIcon = light ? Moon : Sun;
    const admin = data?.me.role === "admin" ? [["/admin", "admin", Shield]] : [];
    const isLabel = (label) => Array.isArray(label) ? label : labels[label];
    const extras = sections.flatMap(([, links]) => links).filter(([to]) => ![...nav, ...account].some(([p])=>p===to));
    const options = [...nav, ...account, ...extras, ...admin];
    const langLabel = t("Language", "Език");
    useEffect(() => {
        setMenu("");
        setSearch(false);
        setQuery("");
        const mainViewport = document.getElementById("main"); if (mainViewport) mainViewport.scrollTop = 0;
    }, [loc.pathname]);
    useEffect(() => {
        const keys = (e) => {
            if (data && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setMenu("");
                setSearch((open) => !open);
            }
            if (menu && e.key === "Escape") {
                setMenu("");
                menuTrigger.current?.focus();
            }
        };
        window.addEventListener("keydown", keys);
        return () => window.removeEventListener("keydown", keys);
    }, [data, menu]);
    useEffect(() => {
        if (menu)
            panel.current?.focus();
    }, [menu]);
    const toggle = (kind, trigger) => {
        menuTrigger.current = trigger;
        setMenu((current) => (current === kind ? "" : kind));
    };
    const close = () => setMenu("");
    const showSearch = () => {
        close();
        setQuery("");
        setSearch(true);
    };
    const chooseLanguage = async (next) => {
        if (next !== lang) {
            if (data && !(await mutate({ type: "preferences", prefs: { language: next } })))
                return;
            if (!data)
                setLang(next);
        }
        close();
        menuTrigger.current?.focus();
    };
    const themeAction = () => void mutate({ type: "preferences", prefs: { theme: light ? "dark" : "light" } });
    const pageMatches = options.filter(([, k]) => includes(query, ...isLabel(k)));
    const personMatches = query.trim()
        ? (data?.people.filter((p) => includes(query, p.name, p.handle)).slice(0, 6) ?? [])
        : [];
    const circleMatches = query.trim()
        ? (data?.circles.filter((c) => includes(query, c.name)).slice(0, 6) ?? [])
        : [];
    return (_jsxs(_Fragment, { children: [_jsx("a", { className: "skip", href: "#main", children: t("Skip to content", "Към съдържанието") }), _jsxs("header", { className: `command-header${showRail ? " obs-header" : ""}`, children: [_jsxs("div", { className: "command-inner", children: [_jsx(Link, { className: "wordmark", to: "/", "aria-label": "AUREON", children: _jsx(Brand, {}) }), !data && guestHome && _jsxs("span", { className: "obs-top-status", children: [_jsx("i", {}), t("Guest workspace", "Гост достъп")] }), data && (_jsxs("button", { type: "button", className: "command-search", ref: searchTrigger, onClick: showSearch, "aria-label": t("Search (Ctrl+K)", "Търсене (Ctrl+K)"), children: [_jsx(Search, { size: 17, strokeWidth: 1.75 }), _jsx("span", { children: t("Search AUREON…", "Търси в AUREON…") }), _jsx("kbd", { children: "Ctrl K" })] })), _jsxs("div", { className: "command-tools", children: [!data && guestHome && _jsx(Link, { to: "/login", className: "obs-button top-login", children: t(labels.login) }), data && (_jsxs(_Fragment, { children: [_jsx(IconButton, { className: "command-optional command-quick", icon: Plus, label: t("Quick actions", "Бързи действия"), "aria-expanded": menu === "quick", "aria-controls": menu === "quick" ? "command-panel" : undefined, onClick: (e) => toggle("quick", e.currentTarget) }), _jsxs(Link, { className: "bell icon-button", to: "/notifications", title: t(labels.notifications), "aria-label": `${t(labels.notifications)} (${unread})`, children: [_jsx(Bell, { size: 18, strokeWidth: 1.8 }), unread > 0 && _jsx("i", {})] }), _jsx(IconButton, { className: "command-optional command-quick-chat", icon: MessageCircle, label: t("Quick chat", "Бърз чат"), "aria-expanded": quickChatOpen, onClick: () => { setMenu(""); setQuickChatOpen((open) => !open); } }), _jsx(Link, { className: "icon-button command-optional", to: "/friends", title: t("Friends activity", "Активност на приятели"), "aria-label": t("Friends activity", "Активност на приятели"), children: _jsx(UsersRound, { size: 18, strokeWidth: 1.8 }) })] })), _jsx(IconButton, { className: data ? "command-optional" : "", icon: Globe2, label: langLabel, "aria-expanded": menu === "language", "aria-controls": menu === "language" ? "command-panel" : undefined, onClick: (e) => toggle("language", e.currentTarget) }), data && (_jsxs(_Fragment, { children: [_jsx(IconButton, { className: "command-optional", icon: ThemeIcon, label: themeLabel, disabled: pending, onClick: themeAction }), _jsx("span", { className: "command-divider", "aria-hidden": "true" }), _jsxs("button", { type: "button", className: "account-trigger", "aria-expanded": menu === "user", "aria-controls": menu === "user" ? "command-panel" : undefined, "aria-label": t("Profile menu", "Меню на профила"), onClick: (e) => toggle("user", e.currentTarget), children: [_jsx(Avatar, { person: data.me, frame: data.me.avatarFrame || data.me.equipped, size: 32, status: true }), _jsx(ChevronDown, { size: 13 })] }), _jsx(IconButton, { className: "command-mobile", icon: Menu, label: t("Menu", "Меню"), "aria-expanded": menu === "mobile", "aria-controls": menu === "mobile" ? "command-panel" : undefined, onClick: (e) => toggle("mobile", e.currentTarget) })] }))] }), menu && (_jsxs(_Fragment, { children: [_jsx("div", { className: "command-scrim", "aria-hidden": "true", onClick: close }), _jsxs("div", { className: `pop-menu command-panel command-${menu}-panel`, id: "command-panel", ref: panel, tabIndex: -1, children: [menu === "user" && data && (_jsxs("div", { className: "pop-profile", children: [_jsx("strong", { className: fxClass(data.me.fx), children: data.me.name }), _jsxs("small", { children: ["@", data.me.handle, " \u00B7 ", t(statusLabels[data.me.presence])] })] })), menu === "quick" && (_jsx("div", { className: "command-menu-label", children: t("Create in AUREON", "Създай в AUREON") })), menu === "quick" &&
                                                quick.map(([to, label, Icon]) => (_jsxs(Link, { to: to, onClick: close, children: [_jsx(Icon, { size: 17 }), t(label)] }, to))), (menu === "user" || menu === "mobile") &&
                                                (menu === "mobile" ? [...nav, ...extras] : [...account, ...admin]).map(([to, key, Icon]) => (_jsxs(NavLink, { to: to, end: to === "/", onClick: close, children: [_jsx(Icon, { size: 17 }), t(isLabel(key))] }, to))), menu === "language" && _jsx("div", { className: "command-menu-label", children: langLabel }), (menu === "language" || menu === "mobile") &&
                                                locales.map(([code, label]) => (_jsxs("button", { type: "button", lang: code, disabled: pending, "aria-pressed": lang === code, onClick: () => void chooseLanguage(code), children: [_jsx(Globe2, { size: 16 }), label, lang === code && _jsx(Check, { className: "language-check", size: 15 })] }, code))), menu === "mobile" && (_jsxs(_Fragment, { children: [_jsxs("button", { type: "button", onClick: themeAction, disabled: pending, children: [_jsx(ThemeIcon, { size: 16 }), themeLabel] }), _jsx("div", { className: "command-menu-label", children: t("Quick actions", "Бързи действия") }), quick.map(([to, label, Icon]) => (_jsxs(Link, { to: to, onClick: close, children: [_jsx(Icon, { size: 17 }), t(label)] }, to)))] })), menu === "user" &&
                                                (demoMode ? (_jsxs(Link, { to: "/login", onClick: close, children: [_jsx(LogOut, { size: 17 }), t(labels.login)] })) : (_jsxs("button", { type: "button", disabled: pending, onClick: async () => {
                                                        if (await auth("logout")) {
                                                            close();
                                                            navigate("/login");
                                                        }
                                                    }, children: [_jsx(LogOut, { size: 17 }), t(labels.logout)] })))] })] }))] }), data && !authPage && (_jsx("nav", { className: "command-nav", "aria-label": t("Main navigation", "Основна навигация"), children: _jsx("div", { className: "command-nav-inner", children: nav.map(([to, key, Icon]) => (_jsxs(NavLink, { to: to, end: to === "/", "aria-label": t(labels[key]), children: [_jsx(Icon, { size: 17, strokeWidth: 1.75 }), _jsx("span", { children: t(labels[key]) })] }, to))) }) }))] }), showRail && _jsx(ObservatoryRail, {}), showRail && _jsx(ObservatoryMobile, {}), data && !authPage && _jsx(ContextNav, {}), data && !authPage && _jsx(PinStrip, {}), _jsx("main", { className: `${loc.pathname.startsWith("/messages") ? "shell messages-shell" : loc.pathname.startsWith("/circles/") ? "shell circle-detail-shell" : "shell"}${showRail ? " obs-shell" : ""}${guestHome ? " obs-home" : ""}${authPage ? " obs-auth" : ""}`, id: "main", tabIndex: -1, children: guestHome ? _jsx(Outlet, {}) : loading ? (_jsxs("div", { className: "loading", role: "status", children: [_jsx("span", { className: "spinner" }), t("Connecting to AUREON…", "Свързване с AUREON…")] })) : unavailable && authPage ? _jsxs(_Fragment, {children:[_jsx("p",{className:"obs-module-status",role:"status",children:t("This preview has no PHP connection. Sign-in requires the configured AUREON server.","Този предпреглед не е свързан с PHP. За вход е нужен конфигуриран AUREON сървър.")}),_jsx(Outlet,{})]}) : failure && !unavailable ? (_jsxs("div", { className: "panel padded", children: [_jsx(Empty, { title: failure }), _jsx("button", { className: "button secondary", onClick: () => void refresh(), children: t("Try again", "Опитай отново") })] })) : !data && !authPage ? (_jsx(Navigate, { to: "/login", replace: true, state: { from: loc.pathname + loc.search } })) : (_jsx(Outlet, {})) }), data && (_jsxs("footer", { className: "footer obs-footer", children: [_jsxs("span", { children: [_jsx(Brand, { iconOnly: true }), _jsx("span", { children: demoMode
                                    ? t("LOCAL DEMO · BROWSER DATA ONLY", "ЛОКАЛНО ДЕМО · ДАННИ САМО В БРАУЗЪРА")
                                    : t("AUREON NETWORK", "МРЕЖА AUREON") })] }), _jsxs(Link, { to: "/help", children: [t(labels.help), _jsx(ArrowRight, { size: 13 })] })] })), data && !authPage && _jsx(QuickChat, { open: quickChatOpen, onClose: () => setQuickChatOpen(false) }), toast && (_jsx("div", { className: "toast", role: "status", children: toast })), search && data && (_jsxs(Modal, { title: ["Search AUREON", "Търси в AUREON"], onClose: () => {
                    setSearch(false);
                    searchTrigger.current?.focus();
                }, children: [_jsx(SearchField, { autoFocus: true, value: query, onChange: setQuery, placeholder: ["Pages, people, circles…", "Страници, хора, кръгове…"] }), _jsxs("div", { className: "search-results", children: [pageMatches.map(([to, k, Icon]) => (_jsxs(Link, { to: to, onClick: () => setSearch(false), children: [_jsx(Icon, { size: 17 }), t(isLabel(k)), _jsx(ArrowRight, { size: 14 })] }, to))), personMatches.map((p) => (_jsxs(Link, { to: `/profile/${p.id}`, onClick: () => setSearch(false), children: [_jsx(UserRound, { size: 17 }), p.name, _jsx(ArrowRight, { size: 14 })] }, p.id))), circleMatches.map((c) => (_jsxs(Link, { to: `/circles/${c.id}`, onClick: () => setSearch(false), children: [_jsx(CircleDot, { size: 17 }), c.name, _jsx(ArrowRight, { size: 14 })] }, c.id))), !pageMatches.length && !personMatches.length && !circleMatches.length && (_jsx(Empty, { title: ["No results", "Няма резултати"] }))] })] }))] }));
}
function ContextNav() {
    const { t } = useApp();
    const { pathname, search } = useLocation();
    const params = new URLSearchParams(search);
    const view = params.get("view") || "";
    const circle = pathname.startsWith("/circles");
    const messages = pathname.startsWith("/messages") || pathname === "/pinboard";
    const profile = pathname === "/profile" || pathname === "/settings";
    if (!circle && !messages && !profile)
        return null;
    const links = circle
        ? [
            ["/circles", ["Browse circles", "Разгледай кръгове"], ""],
            ["/circles?view=mine", ["My circles", "Моите кръгове"], "mine"],
            ["/circles?view=invites", ["Invites", "Покани"], "invites"],
        ]
        : messages
            ? [
                ["/messages", ["All conversations", "Всички разговори"], ""],
                ["/messages?view=direct", ["Direct", "Директни"], "direct"],
                ["/messages?view=groups", ["Groups", "Групи"], "groups"],
                ["/vault?view=message", ["Saved messages", "Запазени съобщения"], "saved"],
                ["/pinboard", ["Pinned messages", "Закачени съобщения"], "pins"],
            ]
            : [
                ["/profile", ["Overview", "Преглед"], "profile"],
                ["/settings", labels.settings, "settings"],
                ["/store", ["Cosmetics", "Козметика"], "cosmetics"],
            ];
    return (_jsx("nav", { className: "module-nav", "aria-label": t("Section navigation", "Навигация в секцията"), children: _jsx("div", { children: links.map(([to, label, key]) => {
                const active = profile ? to === pathname : pathname === "/pinboard" ? to === "/pinboard" : view === key || (view === "public" && !key);
                return (_jsxs(Link, { to: to, "aria-current": active ? "page" : undefined, children: [key === "saved" && _jsx(Bookmark, { size: 14 }), t(label)] }, to));
            }) }) }));
}
export function AdminGuard({ children }) {
    const { data } = useApp();
    return data?.me.role === "admin" ? (children) : (_jsx(Empty, { title: ["Access restricted", "Ограничен достъп"], detail: [
            "This area requires an administrator account.",
            "Тази зона изисква администраторски профил.",
        ], icon: Shield }));
}
