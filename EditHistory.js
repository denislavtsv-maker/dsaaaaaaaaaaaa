import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

// Message 3.0: show earlier versions of an edited message.
// Data: snapshot.editHistory = [{ message, text, at }] (newest first), only for
// messages in conversations the viewer participates in.
export function EditHistory({ versions, current, t }) {
    if (!versions || !versions.length) return _jsx("small", { children: t("Edited", "Редактирано") });
    return _jsxs("details", { className: "edit-history", children: [
        _jsxs("summary", { children: [t("Edited", "Редактирано"), " · ", t("history", "история"), " (", versions.length, ")"] }),
        _jsxs("ol", { children: [
            _jsx("li", { children: _jsxs("span", { children: [t("Current", "Текуща"), ": ", current] }) }),
            versions.map((v, i) => _jsx("li", { children: _jsxs("span", { children: [new Date(v.at).toLocaleString(), " — ", v.text] }) }, i))
        ] })
    ] });
}
