import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router";
import { Bookmark, FileText, MessageCircle } from "lucide-react";
import { PinToggle } from "./Pins.js?v=20261206-v10-cpanel-repair-1";
import { MentionText } from "./MessageText.js?v=20261206-v10-cpanel-repair-1";
import { Empty, PageHeading } from "./ui.js?v=20261206-v10-cpanel-repair-1";
import { useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";

export function Pinboard() {
    const { data, t } = useWorkspace();
    const items = data.pinboard || [];
    return _jsxs("div", { className: "pinboard-page", children: [
        _jsx(PageHeading, { icon: Bookmark, label: ["PERSONAL MESSAGE BOARD", "ЛИЧНО ТАБЛО СЪС СЪОБЩЕНИЯ"], title: ["Pinned messages", "Закачени съобщения"], detail: ["Important messages from all your conversations in one place.", "Важните съобщения от всички разговори на едно място."] }),
        items.length ? _jsx("div", { className: "pinboard-grid", children: items.map((item) => _jsxs("article", { className: "pinboard-card", children: [
            _jsxs("header", { className: "pinboard-card-head", children: [
                _jsxs("div", { className: "pinboard-card-context", children: [_jsx(MessageCircle, { size: 15 }), _jsxs("span", { children: [_jsx("b", { children: item.conversationName || t("Conversation", "Разговор") }), _jsx("small", { children: `${item.authorName || t("Member", "Член")} · ${item.time || ""}` })] })] }),
                _jsx(PinToggle, { kind: "message", id: item.messageId, label: ["Unpin message", "Откачи съобщението"] })
            ] }),
            item.text ? _jsx("p", { className: "pinboard-message-text", children: _jsx(MentionText, { text: item.text }) }) : _jsx("p", { className: "pinboard-message-text muted", children: t("Attachment", "Прикачен файл") }),
            item.attachment && _jsxs("a", { className: "pinboard-attachment", href: item.attachment.url, target: "_blank", rel: "noopener noreferrer", children: [
                /^image\//i.test(item.attachment.type || "") ? _jsx("img", { src: item.attachment.url, alt: item.attachment.name, loading: "lazy" }) : _jsx(FileText, { size: 18 }),
                _jsx("span", { children: item.attachment.name })
            ] }),
            _jsx(Link, { className: "pinboard-open", to: `/messages/${item.conversation}`, children: t("Open conversation", "Отвори разговора") })
        ] }, item.messageId)) }) : _jsx("div", { className: "panel padded", children: _jsx(Empty, { icon: Bookmark, title: ["No pinned messages yet", "Няма закачени съобщения"], detail: ["Use the pin action on a message to keep it here.", "Използвай бутона за закачане върху съобщение, за да го запазиш тук."] }) })
    ] });
}
