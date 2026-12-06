import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { FileText, Image as ImageIcon, X } from "lucide-react";
import { useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";

export function ConversationGallery({ items = [], onClose }) {
    const { t } = useWorkspace();
    const files = Array.isArray(items) ? items : [];
    return _jsxs("section", {
        className: "conversation-gallery",
        "aria-label": t(["Conversation media", "Медия в разговора"]),
        children: [
            _jsxs("header", { className: "conversation-gallery-head", children: [
                _jsxs("div", { children: [_jsx("strong", { children: t(["Media and files", "Медия и файлове"]) }), _jsx("small", { children: `${files.length} ${t(["files", "файла"])}` })] }),
                _jsx("button", { type: "button", className: "icon-button", onClick: onClose, "aria-label": t(["Close gallery", "Затвори галерията"]), children: _jsx(X, { size: 17 }) })
            ] }),
            files.length ? _jsx("div", { className: "conversation-gallery-grid", children: files.map((file) => {
                const image = /^image\/(png|jpeg|webp|gif)$/i.test(file.type || "");
                return _jsxs("a", {
                    className: `conversation-gallery-item ${image ? "is-image" : "is-file"}`,
                    href: file.url,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    title: file.name,
                    children: [
                        image ? _jsx("img", { src: file.url, alt: file.name, loading: "lazy" }) : _jsx("span", { className: "conversation-gallery-file-icon", children: _jsx(FileText, { size: 22 }) }),
                        _jsxs("span", { className: "conversation-gallery-caption", children: [_jsx(image ? ImageIcon : FileText, { size: 13 }), _jsx("span", { children: file.name })] })
                    ]
                }, `${file.messageId}-${file.url}`);
            }) }) : _jsxs("div", { className: "conversation-gallery-empty", children: [_jsx(ImageIcon, { size: 22 }), _jsx("span", { children: t(["There are no attachments in this conversation yet.", "Все още няма прикачени файлове в този разговор."]) })] })
        ]
    });
}
