import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, CircleDot, MessageCircle, Send, Users, X } from "lucide-react";
import { Link } from "react-router";
import { useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";
import { Avatar, Empty } from "./ui.js?v=20261206-v10-cpanel-repair-1";
import { MentionText } from "./MessageText.js?v=20261206-v10-cpanel-repair-1";
import { fxClass } from "./progress.js?v=20261206-v10-cpanel-repair-1";

function conversationLabel(conversation, data, t) {
    if (conversation.name) return conversation.name;
    return conversation.people.filter((id) => id !== data.me.id).map((id) => data.people.find((person) => person.id === id)?.name || t("Member", "Член")).join(", ") || t("Conversation", "Разговор");
}

export function QuickChat({ open = false, onClose }) {
    const { data, t, mutate, pending } = useWorkspace();
    const [mode, setMode] = useState("direct");
    const [selected, setSelected] = useState("");
    const [draft, setDraft] = useState("");
    const listRef = useRef(null);
    const directItems = data.conversations || [];
    const circleItems = useMemo(() => (data.circles || []).filter((circle) => circle.joined).flatMap((circle) => (circle.channelDetails || []).filter((channel) => channel.permissions?.view_channel && channel.permissions?.read_message_history).map((channel) => ({ circle, channel }))), [data.circles]);

    useEffect(() => {
        if (!open) return;
        const onKey = (event) => { if (event.key === "Escape") onClose?.(); };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open, onClose]);

    useEffect(() => {
        if (!open) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => { document.body.style.overflow = previousOverflow; };
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const valid = mode === "direct"
            ? directItems.some((item) => selected === `dm:${item.id}`)
            : circleItems.some(({ circle, channel }) => selected === `circle:${circle.id}:${channel.id}`);
        if (valid) return;
        if (mode === "direct") setSelected(directItems[0] ? `dm:${directItems[0].id}` : "");
        else setSelected(circleItems[0] ? `circle:${circleItems[0].circle.id}:${circleItems[0].channel.id}` : "");
        setDraft("");
    }, [open, mode, selected, directItems, circleItems]);

    const activeConversation = mode === "direct" ? directItems.find((item) => selected === `dm:${item.id}`) : null;
    const activeCircleChannel = mode === "circle" ? circleItems.find(({ circle, channel }) => selected === `circle:${circle.id}:${channel.id}`) : null;
    const messages = mode === "direct" ? (activeConversation?.messages || []) : (activeCircleChannel?.circle?.threads?.[activeCircleChannel?.channel?.name] || []);
    const canSend = mode === "direct" || !!activeCircleChannel?.channel?.permissions?.send_messages;
    const activeTitle = mode === "direct"
        ? activeConversation ? conversationLabel(activeConversation, data, t) : t("No conversations", "Няма разговори")
        : activeCircleChannel ? `${activeCircleChannel.circle.name} · #${activeCircleChannel.channel.name}` : t("No available channels", "Няма достъпни канали");

    useEffect(() => {
        if (open && messages.length) requestAnimationFrame(() => listRef.current?.scrollTo({ top: listRef.current.scrollHeight }));
    }, [open, selected, messages.length]);

    async function send(event) {
        event.preventDefault();
        const body = draft.trim();
        if (!body || pending || !canSend) return;
        const action = mode === "direct"
            ? { type: "message", id: activeConversation?.id, text: body }
            : { type: "circleMessage", id: activeCircleChannel?.circle.id, target: activeCircleChannel?.channel.name, text: body };
        if (!action.id) return;
        if (await mutate(action)) {
            setDraft("");
            requestAnimationFrame(() => listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" }));
        }
    }

    if (!open) return null;
    return _jsxs(_Fragment, { children: [
        _jsx("button", { type: "button", className: "aureon-quick-chat-scrim", onClick: onClose, "aria-label": t("Close quick chat", "Затвори бързия чат") }),
        _jsxs("aside", { className: "aureon-quick-chat", role: "dialog", "aria-modal": "false", "aria-label": t("Quick chat", "Бърз чат"), children: [
            _jsxs("header", { className: "aureon-quick-chat-head", children: [
                _jsxs("div", { children: [_jsx("span", { className: "aureon-quick-chat-kicker", children: "AUREON / CHAT" }), _jsx("strong", { children: t("Quick chat", "Бърз чат") })] }),
                _jsxs("div", { className: "aureon-quick-chat-head-actions", children: [
                    _jsx(Link, { to: mode === "direct" ? "/messages" : activeCircleChannel ? `/circles/${activeCircleChannel.circle.id}` : "/circles", onClick: onClose, title: t("Open full workspace", "Отвори пълния чат"), children: _jsx(ArrowUpRight, { size: 17 }) }),
                    _jsx("button", { type: "button", onClick: onClose, "aria-label": t("Close", "Затвори"), children: _jsx(X, { size: 18 }) })
                ] })
            ] }),
            _jsxs("div", { className: "aureon-quick-chat-tabs", children: [
                _jsx("button", { type: "button", className: mode === "direct" ? "selected" : "", onClick: () => { setMode("direct"); setSelected(""); }, children: [_jsx(Users, { size: 15 }), t("Friends", "Приятели")] }),
                _jsx("button", { type: "button", className: mode === "circle" ? "selected" : "", onClick: () => { setMode("circle"); setSelected(""); }, children: [_jsx(CircleDot, { size: 15 }), t("Communities", "Общности")] })
            ] }),
            _jsxs("div", { className: "aureon-quick-chat-workspace", children: [
                _jsx("nav", { className: "aureon-quick-chat-list", children: mode === "direct"
                    ? directItems.map((item) => {
                        const otherId = item.people.find((id) => id !== data.me.id);
                        const person = data.people.find((p) => p.id === otherId);
                        return _jsxs("button", { type: "button", className: selected === `dm:${item.id}` ? "selected" : "", onClick: () => { setSelected(`dm:${item.id}`); setDraft(""); }, children: [person && _jsx(Avatar, { person, size: 30 }), _jsxs("span", { children: [_jsx("b", { children: conversationLabel(item, data, t) }), _jsx("small", { children: item.messages?.at(-1)?.text || t("No messages yet", "Още няма съобщения") })] })] }, item.id);
                    })
                    : circleItems.map(({ circle, channel }) => _jsxs("button", { type: "button", className: selected === `circle:${circle.id}:${channel.id}` ? "selected" : "", onClick: () => { setSelected(`circle:${circle.id}:${channel.id}`); setDraft(""); }, children: [_jsx(CircleDot, { size: 18 }), _jsxs("span", { children: [_jsx("b", { children: circle.name }), _jsx("small", { children: `#${channel.name}` })] })] }, `${circle.id}:${channel.id}`))
                }),
                _jsxs("section", { className: "aureon-quick-chat-thread", children: [
                    _jsxs("div", { className: "aureon-quick-chat-thread-head", children: [_jsx("strong", { children: activeTitle }), _jsx("small", { children: `${messages.length} ${t("messages", "съобщения")}` })] }),
                    _jsx("div", { className: "aureon-quick-chat-messages", ref: listRef, children: messages.length ? messages.slice(-60).map((message) => {
                        const person = [data.me, ...data.people].find((item) => item.id === message.author);
                        return _jsxs("article", { className: `aureon-quick-chat-message ${message.author === data.me.id ? "own" : ""}`, children: [
                            _jsxs("header", { children: [person?.id ? _jsx(Link, { className: "quick-chat-author-profile-link", to: person.id === data.me.id ? "/profile" : `/profile/${encodeURIComponent(person.id)}`, title: t("Open profile", "Отвори профила"), children: _jsx("b", { className: fxClass(person?.fx), children: person?.name || t("Member", "Член") }) }) : _jsx("b", { children: t("Member", "Член") }), _jsx("time", { children: message.time || "" })] }),
                            _jsx("p", { children: _jsx(MentionText, { text: message.text || "" }) }),
                            message.attachment && _jsx("a", { href: message.attachment.url, target: "_blank", rel: "noopener noreferrer", children: message.attachment.name })
                        ] }, message.id);
                    }) : _jsx(Empty, { icon: MessageCircle, title: ["No messages yet", "Още няма съобщения"] }) }),
                    _jsxs("form", { className: "aureon-quick-chat-composer", onSubmit: send, children: [
                        _jsx("input", { value: draft, onChange: (event) => setDraft(event.target.value), maxLength: mode === "direct" ? 4000 : 1500, placeholder: canSend ? t("Write a message…", "Напиши съобщение…") : t("You cannot send in this channel", "Нямаш право да пишеш в този канал"), disabled: !canSend || pending, "aria-label": t("Message", "Съобщение") }),
                        _jsx("button", { type: "submit", disabled: pending || !draft.trim() || !canSend, "aria-label": t("Send", "Изпрати"), children: _jsx(Send, { size: 16 }) })
                    ] })
                ] })
            ] })
        ] })
    ] });
}
