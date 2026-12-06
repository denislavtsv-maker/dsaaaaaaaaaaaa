import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";

const MENTION_PATTERN = /(^|[^\p{L}\p{N}_])@([\p{L}\p{N}_.-]{1,24})(?![\p{L}\p{N}_.-])/gu;

export function MentionText({ text = "" }) {
    const source = String(text ?? "");
    const parts = [];
    let cursor = 0;
    let match;
    MENTION_PATTERN.lastIndex = 0;
    while ((match = MENTION_PATTERN.exec(source)) !== null) {
        const start = match.index + match[1].length;
        if (start > cursor) parts.push(source.slice(cursor, start));
        parts.push(_jsx("span", { className: "message-mention", children: `@${match[2]}` }, `mention-${start}`));
        cursor = start + match[2].length + 1;
    }
    if (cursor < source.length) parts.push(source.slice(cursor));
    if (!parts.length) return source;
    if (parts.length === 1) return parts[0];
    return _jsxs(_Fragment, { children: parts });
}
