import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { Bookmark, FileText, FolderPlus, Link2, LockKeyhole, Pencil, Plus, Trash2, Vault as VaultIcon, } from "lucide-react";
import { ContentForm } from "./Community.js?v=20261206-v10-cpanel-repair-1";
import { AttachmentView } from "./Messages.js?v=20261206-chatgpt-experience-1";
import { useModuleNavigation } from "./navigation.js?v=20261206-v10-cpanel-repair-1";
import { dictionary, useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";
import { all, Confirm, Empty, IconButton, includes, Modal, PageHeading, safeLink, SearchField, Tabs, } from "./ui.js?v=20261206-v10-cpanel-repair-1";
const kinds = [
    ["note", ["Notes", "Бележки"]],
    ["link", ["Links", "Връзки"]],
    ["message", ["Messages", "Съобщения"]],
    ["file", ["Files", "Файлове"]],
    ["post", ["Posts", "Публикации"]],
];
export function Vault() {
    const { t, data, mutate, pending } = useWorkspace();
    const [query, setQuery] = useState("");
    const { view, setView: setTab } = useModuleNavigation();
    const tab = kinds.some(([kind]) => kind === view) ? view : "all";
    const [collection, setCollection] = useState("");
    const [edit, setEdit] = useState();
    const [addGroup, setAddGroup] = useState(false);
    const [remove, setRemove] = useState();
    const items = data.vault.filter((v) => includes(query, t(v.title), t(v.value)) &&
        (tab === "all" || tab === v.kind) &&
        (!collection || v.collection === collection));
    return (_jsxs(_Fragment, { children: [_jsx(PageHeading, { icon: VaultIcon, label: ["PRIVATE STORAGE", "ЛИЧНО ХРАНИЛИЩЕ"], title: dictionary.vault, detail: [
                    "Keep the signals, files, and ideas worth coming back to.",
                    "Запази сигналите, файловете и идеите, към които си струва да се върнеш.",
                ], action: _jsxs("div", { className: "inline-form wrap", children: [_jsxs("button", { className: "button secondary", onClick: () => setAddGroup(true), children: [_jsx(FolderPlus, { size: 17 }), t("Collection", "Колекция")] }), _jsxs("button", { className: "button primary", onClick: () => setEdit(null), children: [_jsx(Plus, { size: 17 }), t("Add item", "Добави запис")] })] }) }), _jsxs("div", { className: "toolstrip", children: [_jsx(Tabs, { options: [all, ...kinds], value: tab, onChange: setTab }), _jsx(SearchField, { value: query, onChange: setQuery })] }), _jsxs("div", { className: "toolstrip vault-tools", children: [_jsxs("span", { className: "chip", children: [_jsx(LockKeyhole, { size: 14 }), t("Visible only to you", "Видимо само за теб")] }), _jsxs("select", { value: collection, "aria-label": t("Collection", "Колекция"), onChange: (e) => setCollection(e.target.value), children: [_jsx("option", { value: "", children: t("All collections", "Всички колекции") }), data.collections.map((c) => (_jsx("option", { children: c }, c)))] })] }), _jsx("div", { className: "card-grid", children: items.map((v) => {
                    const href = v.kind === "link" ? safeLink(t(v.value)) : undefined;
                    return (_jsxs("article", { className: "panel padded feature-card", children: [_jsxs("div", { className: "item-top", children: [_jsx("span", { className: "activity-icon tone-lime", children: v.kind === "link" ? (_jsx(Link2, { size: 22 })) : v.kind === "note" ? (_jsx(FileText, { size: 22 })) : (_jsx(Bookmark, { size: 22 })) }), _jsxs("div", { className: "inline-form", children: [["note", "link", "file"].includes(v.kind) && (_jsx(IconButton, { icon: Pencil, label: t("Edit", "Редактирай"), onClick: () => setEdit(v) })), _jsx(IconButton, { icon: Trash2, label: t("Delete", "Изтрий"), onClick: () => setRemove(v) })] })] }), _jsx("h2", { children: t(v.title) }), href ? (_jsx("a", { className: "text-link", href: href, rel: "noopener noreferrer", target: "_blank", children: t(v.value) })) : (_jsx("p", { children: t(v.value) })), v.attachment && _jsx(AttachmentView, { attachment: v.attachment }), _jsxs("span", { className: "feature-meta", children: [t(kinds.find((k) => k[0] === v.kind)?.[1] || v.kind), v.collection && _jsx("span", { className: "chip", children: v.collection })] })] }, v.id));
                }) }), !items.length && (_jsx(Empty, { title: ["Nothing in this view", "Няма записи в този изглед"], icon: VaultIcon })), " ", edit !== undefined && _jsx(VaultForm, { item: edit, close: () => setEdit(undefined) }), " ", addGroup && (_jsx(ContentForm, { name: true, text: false, close: () => setAddGroup(false), title: ["New collection", "Нова колекция"], submit: (a) => mutate({ type: "collection", ...a }, ["Collection created", "Колекцията е създадена"]) })), " ", remove && (_jsx(Confirm, { title: ["Delete saved item?", "Да се изтрие ли записът?"], detail: remove.title, close: () => setRemove(undefined), busy: pending, danger: true, accept: async () => {
                    if (await mutate({ type: "removeVault", id: remove.id }, [
                        "Item deleted",
                        "Записът е изтрит",
                    ]))
                        setRemove(undefined);
                } }))] }));
}
function VaultForm({ item, close }) {
    const { t, data, mutate, attach, pending } = useWorkspace();
    const [title, setTitle] = useState(item ? t(item.title) : "");
    const [text, setText] = useState(item ? t(item.value) : "");
    const [category, setCategory] = useState(item?.kind || "note");
    const [collection, setCollection] = useState(item?.collection || "");
    const [asset, setAsset] = useState(item?.attachment);
    const [upload, setUpload] = useState(false);
    return (_jsx(Modal, { title: item ? ["Edit item", "Редактирай запис"] : ["New Vault item", "Нов запис в Трезора"], onClose: close, children: _jsxs("form", { className: "stack", onSubmit: async (e) => {
                e.preventDefault();
                if (title.trim() &&
                    (category === "link" ? safeLink(text) : category === "file" ? asset : text.trim()) &&
                    (await mutate({
                        type: "vaultItem",
                        id: item?.id,
                        title,
                        text: category === "file" ? asset?.name : text,
                        category,
                        target: collection,
                        attachment: category === "file" ? asset : undefined,
                    }, ["Saved to Vault", "Запазено в Трезора"])))
                    close();
            }, children: [_jsxs("label", { children: [t("Title", "Заглавие"), _jsx("input", { required: true, maxLength: 80, value: title, onChange: (e) => setTitle(e.target.value) })] }), _jsxs("label", { children: [t("Type", "Тип"), _jsx("select", { value: category, onChange: (e) => setCategory(e.target.value), children: kinds
                                .filter((k) => ["note", "link", "file"].includes(k[0]))
                                .map(([k, l]) => (_jsx("option", { value: k, children: t(l) }, k))) })] }), category === "file" ? (_jsxs("label", { children: [t("Choose file", "Избери файл"), _jsx("input", { type: "file", onChange: async (e) => {
                                const f = e.target.files?.[0];
                                if (f) {
                                    setUpload(true);
                                    const next = await attach(f);
                                    if (next)
                                        setAsset(next);
                                    setUpload(false);
                                }
                            } }), asset?.name] })) : (_jsxs("label", { children: [category === "link" ? t("Web address", "Уеб адрес") : t("Content", "Съдържание"), category === "link" ? (_jsx("input", { type: "url", required: true, pattern: "https?://.+", value: text, onChange: (e) => setText(e.target.value) })) : (_jsx("textarea", { required: true, maxLength: 4000, rows: 4, value: text, onChange: (e) => setText(e.target.value) }))] })), _jsxs("label", { children: [t("Collection", "Колекция"), _jsxs("select", { value: collection, onChange: (e) => setCollection(e.target.value), children: [_jsx("option", { value: "", children: t("None", "Няма") }), data.collections.map((c) => (_jsx("option", { children: c }, c)))] })] }), _jsx("button", { className: "button primary", disabled: pending ||
                        upload ||
                        !title.trim() ||
                        !(category === "link" ? safeLink(text) : category === "file" ? asset : text.trim()), children: t("Save", "Запази") })] }) }));
}
