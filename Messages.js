import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { ConversationGallery } from "./ConversationGallery.js?v=20261206-v10-cpanel-repair-1";
import { MentionText } from "./MessageText.js?v=20261206-v10-cpanel-repair-1";
import { fxClass } from "./progress.js?v=20261206-v10-cpanel-repair-1";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, BarChart3, BellOff, Bookmark, Check, ExternalLink, Forward, MessageCircle, Paperclip, Pencil, Plus, Reply, Send, Trash2, X, Images, } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";
import { useModuleNavigation } from "./navigation.js?v=20261206-v10-cpanel-repair-1";
import { demoMode, sendTyping } from "./api.js?v=20261206-v10-cpanel-repair-1";
import { dictionary, useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";
import { EmojiButton } from "./EmojiPicker.js?v=20261206-v10-cpanel-repair-1";
import { ReactionRow } from "./Reactions.js?v=20261206-v10-cpanel-repair-1";
import { StickerButton } from "./Stickers.js?v=20261206-v10-cpanel-repair-1";
import { StickerImage } from "./StickerImage.js?v=20261206-v10-cpanel-repair-1";
import { ScheduleButton, ScheduledList } from "./ScheduleBar.js?v=20261206-v10-cpanel-repair-1";
import { EditHistory } from "./EditHistory.js?v=20261206-v10-cpanel-repair-1";
import { Avatar, Confirm, Empty, IconButton, includes, Modal, PageHeading, SearchField, } from "./ui.js?v=20261206-v10-cpanel-repair-1";
export function Messages() {
    const { conversationId } = useParams();
    const nav = useNavigate();
    const { data, t } = useWorkspace();
    const [query, setQuery] = useState("");
    const { view, composing: start, setComposing: setStart } = useModuleNavigation();
    const name = (c) => c.name ||
        c.people
            .filter((id) => id !== data.me.id)
            .map((id) => data.people.find((p) => p.id === id)?.name || t("Member", "Член"))
            .join(", ");
    const conv = data.conversations.find((c) => c.id === conversationId);
    const filtered = data.conversations.filter((c) => {
        const group = Boolean(c.name) || c.people.length > 2;
        return (includes(query, name(c), ...c.messages.map((m) => m.text)) &&
            (view === "direct" ? !group : view === "groups" ? group : true));
    });
    return (_jsxs(_Fragment, { children: [_jsx(PageHeading, { icon: MessageCircle, label: ["PRIVATE COMMUNICATION", "ЛИЧНА КОМУНИКАЦИЯ"], title: ["Direct messages", "Директни съобщения"], detail: [
                    "Private conversations, one signal at a time.",
                    "Лични разговори, сигнал по сигнал.",
                ], action: _jsxs("button", { className: "button primary", onClick: () => setStart(true), children: [_jsx(Plus, { size: 17 }), t("New conversation", "Нов разговор")] }) }), _jsxs("div", { className: `panel messenger ${conv ? "has-thread" : ""}`, children: [_jsxs("aside", { className: "thread-list", children: [_jsx(SearchField, { value: query, onChange: setQuery, placeholder: ["Find a conversation…", "Намери разговор…"] }), filtered.map((c) => {
                                const p = data.people.find((p) => c.people.includes(p.id));
                                return (_jsxs(Link, { className: `thread-item ${conv?.id === c.id ? "selected" : ""}`, to: `/messages/${c.id}${view === "all" ? "" : `?view=${encodeURIComponent(view)}`}`, children: [p && _jsx(Avatar, { person: p, status: true }), _jsxs("span", { children: [_jsx("strong", { children: name(c) }), _jsx("small", { children: c.messages.at(-1)?.text || t("No messages yet", "Още няма съобщения") })] }), c.unread && _jsx("i", { className: "unread-dot" })] }, c.id));
                            }), !filtered.length && (_jsx(Empty, { title: ["No conversations found", "Няма намерени разговори"] }))] }), _jsx("section", { className: "thread-content", children: conv ? (_jsx(Thread, { conv: conv, name: name(conv) }, conv.id)) : (_jsx(Empty, { icon: MessageCircle, title: conversationId
                                ? ["Conversation not found", "Разговорът не е намерен"]
                                : ["Select a conversation", "Избери разговор"], detail: [
                                "Or start a private conversation with someone.",
                                "Или започни личен разговор.",
                            ] })) })] }), start && (_jsx(NewConversation, { close: () => setStart(false), onExisting: (id) => nav(`/messages/${id}`) }))] }));
}
function NewConversation({ close, onExisting, }) {
    const { t, data, mutate, pending } = useWorkspace();
    const [people, setPeople] = useState([]);
    const [name, setName] = useState("");
    const [query, setQuery] = useState("");
    const [creatingFrom, setCreatingFrom] = useState(null);
    useEffect(() => {
        if (!creatingFrom)
            return;
        const created = data.conversations.find((c) => !creatingFrom.includes(c.id) && people.every((id) => c.people.includes(id)));
        if (created) {
            close();
            onExisting(created.id);
        }
    }, [creatingFrom, data.conversations, people, close, onExisting]);
    return (_jsx(Modal, { title: ["New conversation", "Нов разговор"], onClose: close, children: _jsxs("form", { className: "stack", onSubmit: async (e) => {
                e.preventDefault();
                const existing = people.length === 1 &&
                    data.conversations.find((c) => c.people.length === 2 && c.people.includes(people[0]));
                if (existing) {
                    close();
                    onExisting(existing.id);
                    return;
                }
                if (people.length && (people.length === 1 || name.trim())) {
                    const ids = data.conversations.map((c) => c.id);
                    if (await mutate({ type: "conversation", users: people, title: name }, [
                        "Conversation created",
                        "Разговорът е създаден",
                    ]))
                        setCreatingFrom(ids);
                }
            }, children: [_jsx(SearchField, { value: query, onChange: setQuery, placeholder: ["Find people…", "Намери хора…"] }), _jsxs("div", { className: "participant-picker", children: [data.people
                            .filter((p) => data.relationships[p.id] !== "blocked" && includes(query, p.name, p.handle))
                            .map((p) => (_jsxs("label", { className: "check", children: [_jsx("input", { type: "checkbox", checked: people.includes(p.id), onChange: (e) => setPeople(e.target.checked ? [...people, p.id] : people.filter((x) => x !== p.id)) }), _jsx(Avatar, { person: p, size: 27 }), p.name] }, p.id))), !data.people.length && _jsx(Empty, { title: ["No people available", "Няма достъпни хора"] })] }), people.length > 1 && (_jsxs("label", { children: [t("Group name", "Име на група"), _jsx("input", { required: true, maxLength: 80, value: name, onChange: (e) => setName(e.target.value) })] })), _jsx("button", { className: "button primary", disabled: pending || !people.length || (people.length > 1 && !name.trim()), children: t("Start conversation", "Започни разговор") })] }) }));
}
function Thread({ conv, name }) {
    const { t, data, mutate, pending, attach } = useWorkspace();
    const [text, setText] = useState(() => {
        try {
            return sessionStorage.getItem(`aureon-draft-${data.me.id}-${conv.id}`) || "";
        }
        catch {
            return "";
        }
    });
    const [query, setQuery] = useState("");
    const [asset, setAsset] = useState();
    const [isUploading, setUploading] = useState(false);
    const [poll, setPoll] = useState([]);
    const [pollOpen, setPollOpen] = useState(false);
    const [reply, setReply] = useState();
    const [edit, setEdit] = useState();
    const [remove, setRemove] = useState();
    const [forward, setForward] = useState();
    const [inspect, setInspect] = useState();
    const [galleryOpen, setGalleryOpen] = useState(false);
    const inputRef = useRef(null);
    const insertEmoji = (emoji) => {
        const el = inputRef.current;
        const a = el?.selectionStart ?? text.length;
        const b = el?.selectionEnd ?? a;
        draft(text.slice(0, a) + emoji + text.slice(b));
        requestAnimationFrame(() => {
            el?.focus();
            el?.setSelectionRange(a + emoji.length, a + emoji.length);
        });
    };
    const bottom = useRef(null);
    const typingAt = useRef(0);
    const marked = useRef(false);
    useEffect(() => {
        if (!conv.unread)
            marked.current = false;
        else if (!pending && !marked.current) {
            marked.current = true;
            void mutate({ type: "readConversation", id: conv.id });
        }
    }, [conv.unread, pending, conv.id]);
    useEffect(() => {
        if (!query && bottom.current) {
            const area = bottom.current.parentElement;
            if (area)
                area.scrollTop = area.scrollHeight;
        }
    }, [conv.messages.length, query]);
    const draft = (value) => {
        setText(value);
        try {
            sessionStorage.setItem(`aureon-draft-${data.me.id}-${conv.id}`, value);
        }
        catch {
        }
        if (!demoMode && value && Date.now() - typingAt.current > 5000) {
            typingAt.current = Date.now();
            void sendTyping(conv.id).catch(() => {
            });
        }
    };
    async function send(e) {
        e.preventDefault();
        if (!text.trim() && (!asset || edit))
            return;
        if (await mutate({
            type: edit ? "editMessage" : "message",
            id: conv.id,
            target: edit?.id || reply?.id,
            text,
            attachment: asset,
            poll: poll.length ? { options: poll } : undefined,
        })) {
            draft("");
            setAsset(undefined);
            setPoll([]);
            setReply(undefined);
            setEdit(undefined);
        }
    }
    const items = conv.messages.filter((m) => includes(query, m.text, m.attachment?.name || ""));
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "thread-head", children: [_jsx(Link, { className: "thread-back icon-button", to: "/messages", "aria-label": t(dictionary.messages), children: _jsx(ArrowLeft, { size: 18 }) }), _jsxs("div", { className: "thread-title-copy", children: [conv.people.length === 2 && conv.people.find((id) => id !== data.me.id) ? _jsx(Link, { className: "thread-title-profile-link", to: `/profile/${encodeURIComponent(conv.people.find((id) => id !== data.me.id))}`, children: _jsx("strong", { children: name }) }) : _jsx("strong", { children: name }), _jsxs("small", { children: [conv.people.length, " ", t("participants", "участници")] })] }), _jsx(IconButton, { icon: Images, label: t("Conversation media", "Медия в разговора"), className: galleryOpen ? "engaged" : "", onClick: () => setGalleryOpen((open) => !open) }), _jsx(IconButton, { icon: BellOff, label: conv.muted ? t("Unmute", "Включи известията") : t("Mute", "Спри известията"), className: conv.muted ? "engaged" : "", disabled: pending, onClick: () => void mutate({ type: "muteConversation", id: conv.id }) })] }), _jsx("div", { className: "thread-search", children: _jsx(SearchField, { value: query, onChange: setQuery, placeholder: ["Search in conversation…", "Търси в разговора…"] }) }), galleryOpen && _jsx(ConversationGallery, { items: conv.gallery || [], onClose: () => setGalleryOpen(false) }), _jsxs("div", { className: "messages-scroll", children: [items.map((m) => {
                        const own = m.author === data.me.id;
                        const author = [data.me, ...data.people].find((p) => p.id === m.author);
                        return (_jsxs("div", { className: `message-row ${own ? "own" : ""}`, children: [author && _jsx(Link, { className: "message-avatar-profile-link", to: author.id === data.me.id ? "/profile" : `/profile/${encodeURIComponent(author.id)}`, title: t("Open profile", "Отвори профила"), "aria-label": t([`Open ${author.name}'s profile`, `Отвори профила на ${author.name}`]), children: _jsx(Avatar, { person: author, size: 31 }) }), _jsxs("div", { className: "message-body", children: [_jsxs("div", { className: "message-meta", children: [author ? _jsx(Link, { className: "message-author-profile-link", to: author.id === data.me.id ? "/profile" : `/profile/${encodeURIComponent(author.id)}`, title: t("Open profile", "Отвори профила"), children: _jsx("b", { className: fxClass(author?.fx), children: author?.name || t("Member", "Член") }) }) : _jsx("b", { children: t("Member", "Член") }), _jsx("time", { children: m.time }), m.edited && _jsx(EditHistory, { t, current: m.text, versions: (data.editHistory || []).filter((e) => e.message === m.id) }), own && m.seenByOthers !== undefined && (_jsx("small", { children: m.seenByOthers > 0 ? t("Read", "Прочетено") : t("Sent", "Изпратено") }))] }), _jsxs("div", { className: `message-bubble ${m.sticker ? "has-sticker" : (m.text && !m.attachment && !m.poll?.options?.length ? "is-text-only" : "")}`, children: [m.reply && (_jsx("blockquote", { children: conv.messages.find((x) => x.id === m.reply)?.text ||
                                                        t("Original message unavailable", "Оригиналното съобщение липсва") })), m.text && _jsx("p", { children: _jsx(MentionText, { text: m.text }) }), m.sticker && _jsx(StickerImage, { className: "sticker-img", url: m.sticker.url, label: m.sticker.label }), m.attachment && _jsx(AttachmentView, { attachment: m.attachment }), " ", m.poll?.options.map((item, i) => (_jsx("button", { className: `button small ${m.poll?.vote === i ? "primary" : "secondary"}`, disabled: pending, onClick: () => void mutate({ type: "voteMessage", id: conv.id, target: m.id, number: i }), children: item }, i)))] }), _jsxs("div", { className: "message-interaction-row", children: [_jsxs("div", { className: "message-tools", role: "toolbar", "aria-label": t("Message actions", "Действия за съобщението"), children: [_jsx(IconButton, { icon: Forward, label: t("Forward", "Препрати"), onClick: () => setForward(m) }), own && _jsx(IconButton, { icon: Pencil, label: t("Edit", "Редактирай"), onClick: () => { setReply(undefined); setEdit(m); draft(m.text); } }), _jsx(IconButton, { icon: ExternalLink, label: t("Open message details", "Отвори подробности"), onClick: () => setInspect({ ...m, authorName: author?.name || t("Member", "Член") }) }), _jsx(IconButton, { icon: Bookmark, label: t("Save to Vault", "Запази в Трезора"), disabled: pending, onClick: () => void mutate({ type: "saveMessage", id: conv.id, target: m.id }, ["Saved to Vault", "Запазено в Трезора"]) }), _jsx(IconButton, { icon: Reply, label: t("Reply", "Отговори"), onClick: () => { setEdit(undefined); setReply(m); } }), own && _jsx(IconButton, { icon: Trash2, label: t("Delete", "Изтрий"), onClick: () => setRemove(m) })] }), _jsx("div", { className: "message-reactions", children: _jsx(ReactionRow, { reactions: m.reactions, disabled: pending, onToggle: (emoji) => void mutate({ type: "reactMessage", id: conv.id, target: m.id, text: emoji }) }) })] })] })] }, m.id));
                    }), !items.length && (_jsx(Empty, { title: query
                            ? ["No matching messages", "Няма съвпадащи съобщения"]
                            : ["Send the first signal", "Изпрати първия сигнал"] })), _jsx("div", { ref: bottom })] }), !!conv.typing?.length && (_jsx("small", { className: "typing", children: t("Someone is typing…", "Някой пише…") })), _jsxs("form", { className: "composer", onSubmit: send, children: [(edit || reply || asset || poll.length > 0) && (_jsxs("div", { className: "composer-detail", children: [_jsx("span", { children: edit
                                    ? t("Editing message", "Редакция")
                                    : reply
                                        ? `${t("Reply to", "Отговор на")} ${reply.text.slice(0, 50)}`
                                        : asset
                                            ? asset.name
                                            : t("Poll attached", "Добавена анкета") }), _jsx(IconButton, { icon: X, label: t("Remove", "Премахни"), onClick: () => {
                                    if (edit)
                                        draft("");
                                    setEdit(undefined);
                                    setReply(undefined);
                                    setAsset(undefined);
                                    setPoll([]);
                                } })] })), _jsx(ScheduledList, { t, items: (data.scheduled || []).filter((s) => s.conversation === conv.id), onCancel: (id) => void mutate({ type: "cancelScheduled", target: id }, ["Scheduled message cancelled", "Насроченото съобщение е отменено"]) }), _jsxs("div", { className: "inline-form", children: [_jsxs("label", { className: "icon-button file-button", title: t("Attach file", "Прикачи файл"), children: [_jsx(Paperclip, { size: 19 }), _jsx("span", { className: "sr-only", children: t("Attach file", "Прикачи файл") }), _jsx("input", { type: "file", disabled: isUploading || !!edit, onChange: async (e) => {
                                            const file = e.target.files?.[0];
                                            e.target.value = "";
                                            if (file) {
                                                setUploading(true);
                                                const result = await attach(file);
                                                if (result)
                                                    setAsset(result);
                                                setUploading(false);
                                            }
                                        } })] }), _jsx(IconButton, { icon: BarChart3, label: t("Add poll", "Добави анкета"), disabled: !!edit, onClick: () => setPollOpen(true) }), _jsx(EmojiButton, { label: t("Emoji", "Емоджи"), onPick: insertEmoji, portal: true }), _jsx(StickerButton, { disabled: pending, portal: true, onPick: (id) => void mutate({ type: "message", id: conv.id, text: "", sticker: id }) }), _jsx("input", { ref: inputRef, value: text, onChange: (e) => draft(e.target.value), maxLength: 4000, placeholder: t("Send a signal…", "Изпрати сигнал…"), "aria-label": t("Message", "Съобщение") }), _jsx(ScheduleButton, { t, disabled: pending || isUploading || !text.trim() || !!edit, onSchedule: async (iso) => { if (await mutate({ type: "scheduleMessage", id: conv.id, text, sendAt: iso }, ["Message scheduled", "Съобщението е насрочено"])) draft(""); } }), _jsx("button", { className: "button primary", "aria-label": t("Send", "Изпрати"), disabled: pending || isUploading || (!text.trim() && !asset), children: edit ? _jsx(Check, { size: 17 }) : _jsx(Send, { size: 17 }) })] })] }), pollOpen && _jsx(PollForm, { close: () => setPollOpen(false), save: setPoll }), " ", remove && (_jsx(Confirm, { danger: true, busy: pending, title: ["Delete message?", "Да изтриеш ли съобщението?"], detail: ["This cannot be undone.", "Действието е необратимо."], close: () => setRemove(undefined), accept: async () => {
                    if (await mutate({ type: "deleteMessage", id: conv.id, target: remove.id }, [
                        "Message deleted",
                        "Съобщението е изтрито",
                    ]))
                        setRemove(undefined);
                } })), forward && (_jsx(Modal, { title: ["Forward message", "Препрати съобщение"], onClose: () => setForward(undefined), children: _jsxs("div", { className: "stack compact", children: [data.conversations
                            .filter((c) => c.id !== conv.id)
                            .map((c) => (_jsxs("button", { className: "topic", disabled: pending, onClick: async () => {
                                if (await mutate({
                                    type: "message",
                                    id: c.id,
                                    text: forward.text,
                                    attachment: forward.attachment,
                                }, ["Message forwarded", "Съобщението е препратено"]))
                                    setForward(undefined);
                            }, children: [c.name ||
                                    c.people
                                        .filter((id) => id !== data.me.id)
                                        .map((id) => data.people.find((p) => p.id === id)?.name)
                                        .join(", "), _jsx(Forward, { size: 16 })] }, c.id))), data.conversations.length < 2 && (_jsx(Empty, { title: ["No other conversations", "Няма други разговори"] }))] }) })), inspect && _jsx(Modal, { title: ["Message details", "Подробности на съобщението"], onClose: () => setInspect(undefined), children: _jsxs("div", { className: "message-inspector", children: [_jsxs("div", { className: "message-inspector-meta", children: [_jsx("strong", { children: inspect.authorName }), _jsx("time", { children: inspect.time }), inspect.edited && _jsx("span", { children: t("Edited", "Редактирано") })] }), inspect.text && _jsx("p", { children: inspect.text }), inspect.attachment && _jsx(AttachmentView, { attachment: inspect.attachment }), inspect.sticker && _jsx("img", { className: "message-inspector-sticker", src: inspect.sticker.url, alt: inspect.sticker.label || t("AUREON sticker", "AUREON стикер") }), inspect.reply && _jsx("blockquote", { children: t("This message is a reply.", "Това съобщение е отговор.") })] }) })] }));
}
function PollForm({ close, save }) {
    const { t } = useWorkspace();
    const [values, setValues] = useState(["", ""]);
    return (_jsx(Modal, { title: ["Attach a poll", "Прикачи анкета"], onClose: close, children: _jsxs("form", { className: "stack", onSubmit: (e) => {
                e.preventDefault();
                const options = values.map((v) => v.trim()).filter(Boolean);
                if (options.length >= 2) {
                    save(options);
                    close();
                }
            }, children: [values.map((v, i) => (_jsxs("label", { children: [t("Option", "Опция"), " ", i + 1, _jsx("input", { required: i < 2, maxLength: 80, value: v, onChange: (e) => setValues(values.map((x, index) => (index === i ? e.target.value : x))) })] }, i))), values.length < 6 && (_jsxs("button", { type: "button", className: "button secondary", onClick: () => setValues([...values, ""]), children: [_jsx(Plus, { size: 15 }), t("Option", "Опция")] })), _jsx("button", { className: "button primary", disabled: values.filter((x) => x.trim()).length < 2, children: t("Attach poll", "Прикачи анкета") })] }) }));
}
export function AttachmentView({ attachment: a }) {
    const { t } = useWorkspace();
    const valid = /^(data:|\/api\/v1\/uploads\/)/.test(a.url);
    return valid ? (_jsxs("a", { className: "attachment", href: a.url, download: a.name, children: [/^image\/(jpeg|png|webp|gif)$/i.test(a.type) && _jsx("img", { src: a.url, alt: a.name }), _jsxs("span", { children: [_jsx(Paperclip, { size: 15 }), a.name] })] })) : (_jsx("span", { children: t("Attachment unavailable", "Файлът е недостъпен") }));
}
