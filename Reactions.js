import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { EmojiButton } from "./EmojiPicker.js?v=20261206-v10-cpanel-repair-1";
import { useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";
export function ReactionRow({ reactions = [], onToggle, disabled, portal = false, }) {
    const { t } = useWorkspace();
    return (_jsxs("div", { className: "reaction-row", role: "group", "aria-label": t("Reactions", "Реакции"), children: [reactions.map((r) => (_jsxs("button", { type: "button", className: "reaction-chip", "aria-pressed": r.mine, disabled: disabled, title: r.by?.length
                    ? r.by.join(", ")
                    : r.mine
                        ? t("Remove your reaction", "Премахни реакцията си")
                        : t("React with this", "Реагирай със същото"), onClick: () => onToggle(r.emoji), children: [_jsx("span", { "aria-hidden": "true", children: r.emoji }), _jsx("span", { children: r.count })] }, r.emoji))), _jsx(EmojiButton, { label: t("Add reaction", "Добави реакция"), disabled: disabled, onPick: onToggle, portal: portal })] }));
}
