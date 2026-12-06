import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, AudioLines, Bookmark, Bot, CircleDot, Gamepad2, Gem, Keyboard, LockKeyhole, MicOff, Plus, Radio, Send, Sparkles, Trash2, Trophy, UserRoundPlus, UsersRound, VideoOff, Gift, Heart, } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";
import { demoMode } from "./api.js?v=20261206-v10-cpanel-repair-1";
import { ContentForm } from "./Community.js?v=20261206-v10-cpanel-repair-1";
import { games } from "./model.js?v=20261206-v10-cpanel-repair-1";
import { dictionary, useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";
import { all, Avatar, Confirm, Empty, IconButton, includes, media, Modal, PageHeading, SearchField, SectionTitle, Tabs, tags, } from "./ui.js?v=20261206-v10-cpanel-repair-1";
export function LiveRooms() {
    const { roomId } = useParams();
    const nav = useNavigate();
    const { t, data, mutate, pending } = useWorkspace();
    const [query, setQuery] = useState("");
    const [tab, setTab] = useState("all");
    const [create, setCreate] = useState(false);
    const [invite, setInvite] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const room = data.rooms.find((r) => r.id === roomId);
    const visible = data.rooms.filter((r) => includes(query, r.name, t(r.description)) && (tab === "all" || r.category === tab));
    if (roomId && !room)
        return _jsx(Empty, { title: ["Room not found", "Стаята не е намерена"], icon: Radio });
    return (_jsxs(_Fragment, { children: [room && (_jsxs(Link, { className: "back-link", to: "/live", children: [_jsx(ArrowLeft, { size: 16 }), t(dictionary.live)] })), _jsx(PageHeading, { label: ["REAL-TIME SPACES", "ПРОСТРАНСТВА НА ЖИВО"], icon: Radio, title: room?.name || dictionary.live, detail: room?.description || [
                    "Drop into a room or open a space of your own.",
                    "Влез в стая или отвори свое пространство.",
                ], action: room ? (_jsx("button", { className: `button ${room.joined ? "secondary" : "primary"}`, disabled: pending, onClick: () => void mutate({ type: "joinRoom", id: room.id }, room.joined
                        ? ["Room left", "Стаята е напусната"]
                        : ["Joined room lobby", "Влезе в чакалнята"]), children: room.joined
                        ? t("Leave room", "Напусни стаята")
                        : t("Join room lobby", "Влез в чакалнята") })) : (_jsxs("button", { className: "button primary", onClick: () => setCreate(true), children: [_jsx(Plus, { size: 17 }), t("Create room", "Създай стая")] })) }), room ? (_jsxs("div", { className: "two-column", children: [_jsxs("div", { className: "panel padded room-stage", children: [_jsx(AudioLines, { size: 42 }), _jsx("h2", { children: t("Room lobby", "Чакалня") }), _jsx("p", { children: t("Voice and video are not connected. Joining only changes room membership.", "Гласът и видеото не са свързани. Влизането променя само членството в стаята.") }), _jsxs("div", { className: "inline-form wrap", children: [_jsxs("span", { className: "chip", children: [_jsx(MicOff, { size: 16 }), t("Voice unavailable", "Гласът е недостъпен")] }), _jsxs("span", { className: "chip", children: [_jsx(VideoOff, { size: 16 }), t("Video unavailable", "Видеото е недостъпно")] })] })] }), _jsxs("aside", { className: "panel padded stack", children: [_jsx(SectionTitle, { icon: UsersRound, title: ["Room members", "Членове на стаята"] }), _jsxs("p", { className: "muted", children: [room.count, " ", t("in room", "в стаята")] }), [data.me, ...data.people]
                                .filter((p) => room.participants
                                ? room.participants.includes(p.id)
                                : p.id === room.host ||
                                    (room.joined && p.id === data.me.id) ||
                                    room.moderators?.includes(p.id))
                                .map((p) => (_jsxs("div", { className: "person-row", children: [_jsx(Avatar, { person: p }), _jsx("span", { children: p.name }), p.id === room.host && _jsx("span", { className: "chip", children: t("Host", "Домакин") }), room.moderators?.includes(p.id) && (_jsx("span", { className: "chip", children: t("Moderator", "Модератор") }))] }, p.id))), room.host === data.me.id && (_jsxs("div", { className: "inline-form wrap room-host-actions", children: [_jsxs("button", { className: "button secondary", onClick: () => setInvite(true), children: [_jsx(UserRoundPlus, { size: 16 }), t("Invite people", "Покани хора")] }), _jsxs("button", { className: "button danger", disabled: pending, onClick: () => setConfirmDelete(true), children: [_jsx(Trash2, { size: 16 }), t("Delete room", "Изтрий стаята")] })] }))] })] })) : (_jsxs(_Fragment, { children: [_jsxs("div", { className: "toolstrip", children: [_jsx(Tabs, { options: [all, ...tags.map(([k, v]) => [k, v])], value: tab, onChange: setTab }), _jsx(SearchField, { value: query, onChange: setQuery })] }), _jsx("div", { className: "card-grid", children: visible.map((r, i) => (_jsxs(Link, { to: `/live/${r.id}`, className: `panel padded feature-card tone-${i % 2 ? "purple" : "cyan"}`, children: [_jsx("span", { className: "activity-icon", children: _jsx(AudioLines, { size: 23 }) }), _jsx("h2", { children: r.name }), _jsx("p", { children: t(r.description) }), _jsxs("span", { className: "feature-meta", children: [_jsx(Radio, { size: 16 }), " ", r.count, " ", t("in room", "в стаята"), _jsx(ArrowRight, { size: 16 })] })] }, r.id))) }), !visible.length && (_jsx(Empty, { title: ["No rooms found", "Няма намерени стаи"], icon: Radio }))] })), create && (_jsx(ContentForm, { name: true, categories: true, title: ["Create room", "Създай стая"], close: () => setCreate(false), submit: (a) => mutate({ type: "createRoom", ...a }, ["Room created", "Стаята е създадена"]) })), confirmDelete && room && (_jsx(Confirm, { title: ["Delete this live room?", "Да изтриеш ли тази стая?"], detail: ["The room and its lobby membership will be permanently removed.", "Стаята и членството в нея ще бъдат изтрити окончателно."], close: () => setConfirmDelete(false), busy: pending, accept: async () => { if (await mutate({ type: "deleteRoom", id: room.id }, ["Room deleted", "Стаята е изтрита"])) { setConfirmDelete(false); nav("/live", { replace: true }); } } })), room && invite && (_jsx(Modal, { title: ["Invite people", "Покани хора"], onClose: () => setInvite(false), children: _jsxs("div", { className: "stack compact", children: [data.people.map((p) => (_jsxs("div", { className: "person-row", children: [_jsx(Avatar, { person: p, size: 28 }), _jsx("span", { children: p.name }), _jsx("button", { className: "button secondary small", disabled: pending || room.invited?.includes(p.id), onClick: () => void mutate({ type: "inviteRoom", id: room.id, target: p.id }, [
                                        "Invitation sent",
                                        "Поканата е изпратена",
                                    ]), children: room.invited?.includes(p.id) ? t("Invited", "Поканен") : t("Invite", "Покани") }), room.invited?.includes(p.id) && (_jsx("button", { className: "button secondary small", disabled: pending, onClick: () => void mutate({
                                        type: "roomModerator",
                                        id: room.id,
                                        target: p.id,
                                        value: !room.moderators?.includes(p.id),
                                    }, ["Room role updated", "Ролята е обновена"]), children: room.moderators?.includes(p.id)
                                        ? t("Remove moderator", "Премахни модератора")
                                        : t("Make moderator", "Направи модератор") }))] }, p.id))), !data.people.length && _jsx(Empty, { title: ["No people available", "Няма достъпни хора"] })] }) }))] }));
}
export function Arcade() {
    const { gameId } = useParams();
    const { t, data } = useWorkspace();
    const [tab, setTab] = useState("all");
    const g = games.find((g) => g.id === gameId);
    const history = data.gameHistory.filter((h) => !gameId || h.game === gameId);
    const best = Math.max(0, ...history.map((h) => h.score));
    return (_jsxs(_Fragment, { children: [gameId && (_jsxs(Link, { className: "back-link", to: "/arcade", children: [_jsx(ArrowLeft, { size: 16 }), t(dictionary.arcade)] })), _jsx(PageHeading, { icon: Gamepad2, label: ["03 / PLAY", "03 / ИГРАЙ"], title: g?.name || dictionary.arcade, detail: g?.detail || [
                    "Short games, long rivalries. Play for a personal best.",
                    "Кратки игри, дълги съперничества. Играй за личен рекорд.",
                ] }), gameId && !g ? (_jsx(Empty, { title: ["Game not found", "Играта не е намерена"] })) : g ? (_jsxs("div", { className: "two-column", children: [_jsx(Game, { game: g.id }, g.id), _jsxs("div", { className: "panel padded stack", children: [_jsx(SectionTitle, { icon: Trophy, title: ["Personal leaderboard", "Лична класация"] }), _jsx("div", { className: "stat", children: best }), _jsx("p", { className: "muted", children: t("Best score", "Най-добър резултат") }), best >= 5 && (_jsxs("span", { className: "chip", children: [_jsx(Trophy, { size: 16 }), t("Achievement: Signal Hunter", "Постижение: Ловец на сигнали")] })), history
                                .slice()
                                .sort((a, b) => b.score - a.score)
                                .slice(0, 5)
                                .map((h, i) => (_jsxs("div", { className: "topic", children: [_jsxs("span", { children: ["#", i + 1, " \u00B7 ", new Date(h.date).toLocaleDateString()] }), _jsx("strong", { children: h.score })] }, h.id)))] })] })) : (_jsxs(_Fragment, { children: [_jsx(Tabs, { options: [
                            all,
                            ["Reflex", ["Reflex", "Рефлекси"]],
                            ["Memory", ["Memory", "Памет"]],
                            ["history", ["Game history", "История на игрите"]],
                        ], value: tab, onChange: setTab }), tab === "history" ? (_jsxs("div", { className: "panel padded stack", children: [history.map((h) => (_jsxs("div", { className: "topic", children: [_jsxs("span", { children: [games.find((g) => g.id === h.game)?.name, " \u00B7", " ", new Date(h.date).toLocaleDateString()] }), _jsx("strong", { children: h.score })] }, h.id))), !history.length && (_jsx(Empty, { title: ["No games played yet", "Още няма изиграни игри"] }))] })) : (_jsx("div", { className: "card-grid", children: games
                            .filter((g) => tab === "all" || g.category === tab)
                            .map((g) => (_jsxs(Link, { className: `panel padded feature-card tone-${g.color}`, to: `/arcade/${g.id}`, children: [_jsx("span", { className: "activity-icon", children: _jsx(Gamepad2, { size: 23 }) }), _jsx("h2", { children: g.name }), _jsx("p", { children: t(g.detail) }), _jsxs("span", { className: "feature-meta", children: [t(g.category, g.translated), _jsx(ArrowRight, { size: 16 })] })] }, g.id))) }))] }))] }));
}
function Game({ game }) {
    const { t, mutate, pending } = useWorkspace();
    const [run, setRun] = useState(false);
    const [time, setTime] = useState(15);
    const [score, setScore] = useState(0);
    const [target, setTarget] = useState(-1);
    const [pattern, setPattern] = useState([]);
    const [preview, setPreview] = useState(false);
    const [index, setIndex] = useState(0);
    const [finished, setFinished] = useState(false);
    const [saved, setSaved] = useState(false);
    const signal = game === "signal";
    const pick = (n) => Math.floor(Math.random() * n);
    useEffect(() => {
        if (!run || !signal)
            return;
        const id = window.setTimeout(() => {
            if (time <= 1) {
                setTime(0);
                setRun(false);
                setFinished(true);
            }
            else {
                setTime(time - 1);
                setTarget((old) => (old + 1 + pick(8)) % 9);
            }
        }, 1000);
        return () => clearTimeout(id);
    }, [run, time, signal]);
    useEffect(() => {
        if (!preview)
            return;
        const id = window.setTimeout(() => setPreview(false), 2200);
        return () => clearTimeout(id);
    }, [preview, pattern]);
    function start() {
        setScore(0);
        setFinished(false);
        setSaved(false);
        setTime(15);
        setIndex(0);
        setTarget(pick(9));
        setRun(true);
        if (!signal) {
            setPattern(Array.from({ length: 3 }, () => pick(9)));
            setPreview(true);
        }
    }
    function hit(i) {
        if (!run || preview)
            return;
        if (signal) {
            if (i === target) {
                setScore((s) => s + 1);
                setTarget((i + 1 + pick(8)) % 9);
            }
            return;
        }
        if (pattern[index] !== i) {
            setRun(false);
            setFinished(true);
            return;
        }
        if (index === pattern.length - 1) {
            setScore((s) => s + pattern.length);
            if (pattern.length >= 10) {
                setRun(false);
                setFinished(true);
            }
            else {
                setIndex(0);
                setPattern((p) => [...p, pick(9)]);
                setPreview(true);
            }
        }
        else
            setIndex((x) => x + 1);
    }
    return (_jsxs("div", { className: "panel padded game-stage", children: [_jsxs("div", { className: "game-head", children: [_jsxs("span", { className: "chip", children: [t("Score", "Резултат"), ": ", score] }), signal && _jsxs("span", { className: "chip", children: [time, "s"] })] }), preview && (_jsxs("p", { role: "status", children: [t("Memorize:", "Запомни:"), " ", _jsx("strong", { children: pattern.map((i) => i + 1).join(" · ") })] })), run && !preview && !signal && (_jsxs("p", { children: [t("Repeat the sequence.", "Повтори последователността."), " (", index, "/", pattern.length, ")"] })), _jsx("div", { className: "game-grid", children: Array.from({ length: 9 }, (_, i) => (_jsx("button", { "aria-label": `${t("Tile", "Поле")} ${i + 1}`, className: run && signal && target === i ? "glowing" : "", type: "button", onClick: () => hit(i), disabled: !run || preview, children: i + 1 }, i))) }), !run && (_jsxs("div", { className: "inline-form wrap justify-center", children: [_jsx("button", { className: "button primary", onClick: start, children: finished ? t("Play again", "Играй отново") : t("Start game", "Започни играта") }), finished && (_jsx("button", { className: "button secondary", disabled: saved || pending, onClick: async () => {
                            if (await mutate({ type: "score", id: game, number: score }, [
                                "Score saved",
                                "Резултатът е запазен",
                            ]))
                                setSaved(true);
                        }, children: saved ? t("Saved", "Запазен") : t("Save score", "Запази резултата") }))] })), _jsxs("small", { className: "muted", children: [_jsx(Keyboard, { size: 14 }), " ", t("Use the mouse, touch, or Tab and Enter.", "Използвай мишка, докосване или Tab и Enter.")] })] }));
}
const prompts = [
    ["Help me draft a community welcome message.", "Помогни ми да напиша приветствие за общност."],
    ["Give me ideas for a creative challenge.", "Дай ми идеи за творческо предизвикателство."],
    ["Plan a game night for my circle.", "Планирай вечер за игри за моя кръг."],
];
export function Intelligence() {
    const { chatId } = useParams();
    const nav = useNavigate();
    const { t, data, mutate, pending } = useWorkspace();
    const [saved, setSaved] = useState(false);
    const newChat = async () => {
        if (await mutate({ type: "newChat" })) {
            setSaved(false);
            nav("/intelligence");
        }
    };
    const chat = data.chats.find((c) => c.id === chatId) || (chatId ? undefined : data.chats[0]);
    return (_jsxs(_Fragment, { children: [_jsx(PageHeading, { icon: Sparkles, label: ["NEURAL COMPANION / KAI", "НЕВРОНЕН СПЪТНИК / KAI"], title: ["AUREON Intelligence", "AUREON Интелект"], detail: [
                    "A space to think, draft, and find your next idea.",
                    "Пространство за мислене, писане и нови идеи.",
                ], action: _jsxs("button", { className: "button primary", disabled: pending, onClick: () => void newChat(), children: [_jsx(Plus, { size: 17 }), t("New chat", "Нов чат")] }) }), _jsxs("div", { className: "two-column reverse", children: [_jsxs("aside", { className: "panel padded stack", children: [_jsx(SectionTitle, { icon: Bot, title: ["Chat history", "История на чатовете"] }), _jsx(Tabs, { options: [all, ["saved", ["Saved", "Запазени"]]], value: saved ? "saved" : "all", onChange: (v) => setSaved(v === "saved") }), data.chats
                                .filter((c) => !saved || c.saved)
                                .map((c) => (_jsxs(Link, { className: `topic ${c.id === chat?.id ? "selected" : ""}`, to: `/intelligence/${c.id}`, children: [c.title || t("New chat", "Нов чат"), " ", c.saved && _jsx(Bookmark, { size: 14 })] }, c.id))), !data.chats.filter((c) => !saved || c.saved).length && (_jsx(Empty, { title: ["No conversations yet", "Още няма разговори"] }))] }), chat ? (_jsx(AssistantChat, { chat: chat }, chat.id)) : (_jsxs("div", { className: "panel padded kai-chat", children: [_jsx("img", { src: media("kai-avatar"), alt: "KAI" }), _jsx("h2", { children: t("Hello, I’m KAI.", "Здравей, аз съм KAI.") }), _jsx("p", { children: t("Start a chat to begin.", "Започни чат.") }), _jsxs("button", { className: "button secondary", disabled: pending, onClick: () => void newChat(), children: [t("Start a conversation", "Започни разговор"), _jsx(ArrowRight, { size: 16 })] })] }))] })] }));
}
function AssistantChat({ chat }) {
    const { t, mutate, pending } = useWorkspace();
    const [text, setText] = useState("");
    const [clear, setClear] = useState(false);
    return (_jsxs("section", { className: "panel padded stack", children: [_jsxs("div", { className: "section-title", children: [_jsxs("h2", { children: [_jsx(Sparkles, { size: 18 }), "KAI"] }), _jsxs("div", { className: "inline-form", children: [_jsx(IconButton, { icon: Bookmark, className: chat.saved ? "engaged" : "", label: chat.saved
                                    ? t("Unsave conversation", "Отпази разговора")
                                    : t("Save conversation", "Запази разговора"), disabled: pending, onClick: () => void mutate({ type: "saveChat", id: chat.id }) }), _jsx(IconButton, { icon: Trash2, label: t("Clear conversation", "Изчисти разговора"), onClick: () => setClear(true) })] })] }), _jsx("div", { className: "inline-notice", children: demoMode
                    ? t("Local demo · KAI replies are labeled examples, not AI output.", "Локално демо · Отговорите на KAI са обозначени примери, не отговори на ИИ.")
                    : t("The external AI provider is not connected. Conversation history can still be managed.", "Външният доставчик на ИИ не е свързан. Историята на разговорите може да се управлява.") }), !chat.messages.length && (_jsx("div", { className: "stack compact", children: prompts.map((p) => (_jsxs("button", { className: "topic", onClick: () => setText(t(p)), children: [t(p), _jsx(ArrowRight, { size: 16 })] }, p[0]))) })), chat.messages.map((m, i) => (_jsxs("div", { className: `chat-bubble ${m.role === "user" ? "own" : ""}`, children: [_jsx("strong", { children: m.role === "user" ? t("You", "Ти") : "KAI" }), _jsx("p", { children: t(m.text) })] }, i))), _jsxs("form", { className: "inline-form", onSubmit: async (e) => {
                    e.preventDefault();
                    if (text.trim() && (await mutate({ type: "ask", id: chat.id, text })))
                        setText("");
                }, children: [_jsx("input", { value: text, onChange: (e) => setText(e.target.value), required: true, maxLength: 2000, placeholder: t("Ask KAI…", "Попитай KAI…"), "aria-label": t("Prompt", "Запитване") }), _jsx("button", { className: "button primary", disabled: pending || !text.trim() || !demoMode, "aria-label": t("Send", "Изпрати"), children: _jsx(Send, { size: 16 }) })] }), pending && (_jsx("p", { role: "status", className: "muted", children: t("Working…", "Обработка…") })), clear && (_jsx(Confirm, { title: ["Clear this conversation?", "Да се изчисти ли разговорът?"], detail: [
                    "This will remove the chat from your history.",
                    "Това ще премахне разговора от историята ти.",
                ], close: () => setClear(false), busy: pending, danger: true, accept: async () => {
                    if (await mutate({ type: "clearChat", id: chat.id }))
                        setClear(false);
                } }))] }));
}
const rarityNames = {
    common: ["Common", "Обикновен"],
    uncommon: ["Uncommon", "Необичаен"],
    rare: ["Rare", "Рядък"],
    epic: ["Epic", "Епичен"],
    legendary: ["Legendary", "Легендарен"],
    mythic: ["Mythic", "Митичен"],
    ascended: ["Ascended", "Възнесен"],
};
export function Store() {
    const { t, data, mutate, pending, lang } = useWorkspace();
    const [selected, setSelected] = useState();
    const [tab, setTab] = useState("all");
    const { items, wishlist, history } = data.store;
    const level = data.me.progress?.level ?? 1;
    const admin = data.me.role === "admin";
    const wished = new Set(wishlist);
    const money = new Intl.NumberFormat(lang);
    const dateFormat = new Intl.DateTimeFormat(lang, { dateStyle: "medium" });
    const nameOf = (id) => {
        const item = items.find((x) => x.id === id);
        return item ? item.title : [id, id];
    };
    const products = items.filter((p) => tab === "all" ||
        (tab === "owned"
            ? data.me.owned.includes(p.id)
            : tab === "wishlist"
                ? wished.has(p.id)
                : p.type === tab));
    return (_jsxs(_Fragment, { children: [_jsx(PageHeading, { icon: Gem, label: ["IDENTITY MARKET", "ПАЗАР ЗА ИДЕНТИЧНОСТ"], title: dictionary.store, detail: [
                    "Make your signal yours with Eclipse and profile collectibles.",
                    "Направи сигнала си свой с Eclipse и колекционерски предмети.",
                ], action: _jsxs("span", { className: "diamond-pill", children: [_jsx(Gem, { size: 19 }), money.format(data.me.diamonds), " ", t("diamonds", "диаманта")] }) }), _jsxs("div", { className: "panel store-hero", children: [_jsxs("span", { className: "eyebrow", children: [_jsx(Sparkles, { size: 15 }), t("SIGNATURE COLLECTION", "ОТЛИЧИТЕЛНА КОЛЕКЦИЯ")] }), _jsx("h2", { children: "AUREON Eclipse" }), _jsx("p", { children: t("A bolder identity. Find your edge.", "По-смела идентичност. Намери своето предимство.") })] }), _jsxs("div", { className: "toolstrip", children: [_jsx(Tabs, { options: [
                            all,
                            ["membership", ["Membership", "Членство"]],
                            ["cosmetic", ["Cosmetics", "Външен вид"]],
                            ["reward", ["Rewards", "Награди"]],
                            ["wishlist", ["Wishlist", "Желани"]],
                            ["owned", ["Owned", "Притежавани"]],
                        ], value: tab, onChange: setTab }), _jsxs("span", { className: "muted", children: [_jsx(LockKeyhole, { size: 14 }), " ", t("Virtual items · no real-money checkout", "Виртуални артикули · без плащане с реални пари")] })] }), _jsx("div", { className: "card-grid", children: products.map((p, i) => {
                    const isCosmetic = p.type === "cosmetic" || /^(frame|palette|textfx)-/.test(p.id);
                    const owned = data.me.owned.includes(p.id) || (admin && isCosmetic);
                    const equipped = p.id.startsWith("frame-") ? (data.me.avatarFrame || data.me.equipped) === p.id.slice(6) : p.id === "prism" || p.id === "nova" ? (data.me.avatarFrame || data.me.equipped) === p.id : p.id.startsWith("palette-") ? (data.me.palette || "aurora") === p.id.slice(8) : p.id.startsWith("textfx-") ? data.me.fx === p.id.slice(7) : data.me.equipped === p.id;
                    const saved = wished.has(p.id);
                    const locked = !owned && level < p.unlockLevel;
                    const reward = p.price === 0;
                    const affordable = reward || data.me.diamonds >= p.price;
                    const [rarityEn, rarityBg] = rarityNames[p.rarity];
                    return (_jsxs("article", { className: `panel padded feature-card tone-${["lime", "purple", "amber"][i % 3]}`, children: [_jsx("span", { className: "activity-icon", children: _jsx(Gem, { size: 23 }) }), _jsx("h2", { children: t(p.title) }), _jsx("p", { children: t(p.description) }), _jsxs("span", { className: "muted", children: [t(rarityEn, rarityBg), " \u00B7", " ", reward ? t("Reward", "Награда") : `${money.format(p.price)} ${t("diamonds", "диаманта")}`, p.unlockLevel > 1 && ` · ${t("Level", "Ниво")} ${p.unlockLevel}`] }), _jsxs("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }, children: [!owned && (_jsxs("button", { className: "button secondary", "aria-pressed": saved, disabled: pending, onClick: () => void mutate({ type: "wish", id: p.id }), children: [_jsx(Heart, { size: 16, fill: saved ? "currentColor" : "none" }), saved ? t("Wishlisted", "В желани") : t("Wishlist", "Желани")] })), owned ? (_jsx("button", { className: "button secondary", disabled: pending, onClick: () => void mutate({ type: "equip", id: p.id }, [
                                            "Profile updated",
                                            "Профилът е обновен",
                                        ]), children: equipped ? t("Unequip", "Премахни") : t("Equip", "Постави") })) : locked ? (_jsxs("button", { className: "button secondary", disabled: true, children: [_jsx(LockKeyhole, { size: 16 }), t("Reaches level", "Достига ниво"), " ", p.unlockLevel] })) : reward ? (_jsxs("button", { className: "button primary", disabled: pending, onClick: () => void mutate({ type: "claim", id: p.id }, [
                                            "Reward claimed",
                                            "Наградата е получена",
                                        ]), children: [_jsx(Gift, { size: 16 }), t("Claim", "Вземи")] })) : (_jsxs("button", { className: "button primary", disabled: pending || !affordable, onClick: () => setSelected(p), children: [_jsx(Gem, { size: 16 }), money.format(p.price), " \u00B7 ", t("Unlock", "Отключи")] }))] })] }, p.id));
                }) }), !products.length && (_jsx(Empty, { title: ["No items in this collection", "Няма предмети в тази колекция"], icon: CircleDot })), _jsxs("section", { className: "panel padded", "aria-labelledby": "store-history-title", children: [_jsx("h2", { id: "store-history-title", children: t("Purchase history", "История на покупките") }), history.length ? (history.slice(0, 12).map((h) => (_jsxs("div", { style: {
                            display: "flex",
                            justifyContent: "space-between",
                            gap: 12,
                            flexWrap: "wrap",
                            padding: "8px 0",
                        }, children: [_jsx("span", { children: t(nameOf(h.sku)) }), _jsxs("span", { className: "muted", children: [h.kind === "reward"
                                        ? t("Reward", "Награда")
                                        : `−${money.format(h.diamonds)} ${t("diamonds", "диаманта")}`, " · ", dateFormat.format(new Date(h.date))] })] }, h.id)))) : (_jsx("p", { className: "muted", children: t("Purchases and rewards appear here.", "Покупките и наградите се показват тук.") }))] }), selected && (_jsx(Confirm, { title: ["Unlock this item?", "Да отключиш ли артикула?"], detail: `${t(selected.title)} · ${money.format(selected.price)} ${t("diamonds", "диаманта")}`, close: () => setSelected(undefined), busy: pending, accept: async () => {
                    if (await mutate({ type: "purchase", id: selected.id }, [
                        "Item unlocked",
                        "Артикулът е отключен",
                    ]))
                        setSelected(undefined);
                } }))] }));
}
