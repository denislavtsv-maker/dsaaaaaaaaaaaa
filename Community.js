import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { MentionText } from "./MessageText.js?v=20261206-v10-cpanel-repair-1";
import { fxClass } from "./progress.js?v=20261206-v10-cpanel-repair-1";
import { ImageCropper } from "./ImageCropper.js?v=20261206-v10-cpanel-repair-1";
import { AttachmentView } from "./Messages.js?v=20261206-chatgpt-experience-1";
import { useEffect, useRef, useState } from "react";
import { ReactionRow } from "./Reactions.js?v=20261206-v10-cpanel-repair-1";
import { EmojiButton } from "./EmojiPicker.js?v=20261206-v10-cpanel-repair-1";
import { StickerButton } from "./Stickers.js?v=20261206-v10-cpanel-repair-1";
import { StickerImage } from "./StickerImage.js?v=20261206-v10-cpanel-repair-1";
import { Activity, ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Bookmark, CircleDot, ChevronDown, Flag, Hash, Heart, LockKeyhole, Megaphone, MessageCircle, MoreHorizontal, Plus, Send, Shield, TrendingUp, UserMinus, UserRoundPlus, UsersRound, Pencil, Trash2, MessagesSquare, Gamepad2, Code2, Image as ImageIcon, CalendarDays, ShieldCheck, Headphones, Music2, BookOpen, Trophy, Palette, Sparkles, FolderKanban, Video, Mic2, Star, RadioTower, BarChart3, ImagePlus, Check, Settings2, Crown, Paperclip, X, } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";
import { createPortal } from "react-dom";
import { useModuleNavigation } from "./navigation.js?v=20261206-v10-cpanel-repair-1";
import { dictionary, useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";
import { all, Avatar, Confirm, Empty, IconButton, includes, Modal, PageHeading, SearchField, SectionTitle, Tabs, tags, safeImageUrl, } from "./ui.js?v=20261206-v10-cpanel-repair-1";
const CHANNEL_ICONS = [
    ["hash", "General", Hash], ["messages", "Chat", MessagesSquare], ["megaphone", "News", Megaphone],
    ["gamepad", "Gaming", Gamepad2], ["code", "Code", Code2], ["image", "Media", ImageIcon],
    ["calendar", "Events", CalendarDays], ["shield", "Moderation", ShieldCheck], ["headphones", "Voice", Headphones],
    ["music", "Music", Music2], ["book", "Resources", BookOpen], ["trophy", "Achievements", Trophy],
    ["lock", "Private", LockKeyhole], ["palette", "Design", Palette], ["sparkles", "Ideas", Sparkles],
    ["users", "Community", UsersRound], ["folder", "Collection", FolderKanban], ["video", "Video", Video],
    ["mic", "Stage", Mic2], ["star", "Featured", Star], ["activity", "Activity", Activity], ["radio", "Live", RadioTower],
];
const CHANNEL_ACCENTS = ["cyan", "violet", "amber", "emerald", "rose", "blue"];
function ChannelGlyph({ icon = "hash", accent = "cyan" }) {
    const found = CHANNEL_ICONS.find(([key]) => key === icon);
    const Glyph = found?.[2] || Hash;
    return _jsx("span", { className: `channel-glyph channel-accent-${accent}`, children: _jsx(Glyph, { size: 16, strokeWidth: 2 }) });
}
function ChannelEditor({ channel, busy, close, submit, }) {
    const { t } = useWorkspace();
    const [name, setName] = useState(channel?.name || "");
    const [icon, setIcon] = useState(channel?.icon || "hash");
    const [accent, setAccent] = useState(channel?.accent || "cyan");
    const [section, setSection] = useState(channel?.section || "General");
    const editing = !!channel;
    return (_jsx(Modal, { title: editing ? ["Customize channel", "Настрой канал"] : ["Create channel", "Създай канал"], onClose: close, children: _jsxs("form", { className: "channel-editor stack", onSubmit: async (event) => {
                event.preventDefault();
                if (name.trim().length >= 2 && await submit({ title: name.trim(), icon, accent, section }))
                    close();
            }, children: [_jsxs("label", { children: [t("Channel name", "Име на канала"), _jsx("input", { autoFocus: true, "data-dialog-focus": true, value: name, onChange: (event) => setName(event.target.value), maxLength: 80, minLength: 2, required: true })] }), _jsxs("label", { children: [t("Channel group", "Група на канала"), _jsx("select", { value: section, onChange: (event) => setSection(event.target.value), children: ["General", "Discussions", "Community", "Media", "Gaming", "Events", "Resources", "Voice & Stage"].map((item) => _jsx("option", { value: item, children: t(item) }, item)) })] }), _jsxs("div", { className: "channel-editor-section", children: [_jsx("strong", { children: t("Choose a graphic icon", "Избери графична икона") }), _jsx("div", { className: "channel-icon-grid", children: CHANNEL_ICONS.map(([key, label, Glyph]) => (_jsxs("button", { type: "button", className: icon === key ? "selected" : "", "aria-pressed": icon === key, title: t(label), onClick: () => setIcon(key), children: [_jsx(Glyph, { size: 19 }), _jsx("small", { children: t(label) })] }, key))) })] }), _jsxs("div", { className: "channel-editor-section", children: [_jsx("strong", { children: t("Accent color", "Акцентен цвят") }), _jsx("div", { className: "channel-accent-options", children: CHANNEL_ACCENTS.map((value) => (_jsx("button", { type: "button", className: `channel-accent-swatch channel-accent-${value} ${accent === value ? "selected" : ""}`, "aria-label": t(value), "aria-pressed": accent === value, onClick: () => setAccent(value) }, value))) }), _jsxs("div", { className: "channel-preview", children: [_jsx(ChannelGlyph, { icon: icon, accent: accent }), _jsx("span", { children: name.trim() || t("channel-name", "име-на-канал") }), _jsx("small", { children: t("Preview", "Преглед") })] })] }), _jsxs("div", { className: "modal-actions", children: [_jsx("button", { type: "button", className: "button secondary", onClick: close, children: t("Cancel", "Отказ") }), _jsx("button", { className: "button primary", disabled: busy || name.trim().length < 2, children: editing ? t("Save changes", "Запази промените") : t("Create channel", "Създай канал") })] })] }) }));
}
const CIRCLE_PERMISSIONS = [
    ["view_channel", ["View channel", "Виждане на канал"]], ["read_message_history", ["Read message history", "История на съобщенията"]],
    ["send_messages", ["Send messages", "Изпращане на съобщения"]], ["attach_files", ["Attach files", "Прикачване на файлове"]],
    ["add_reactions", ["Add reactions", "Добавяне на реакции"]], ["use_stickers", ["Use stickers", "Използване на стикери"]],
    ["create_polls", ["Create polls", "Създаване на анкети"]], ["vote_polls", ["Vote in polls", "Гласуване в анкети"]],
    ["manage_messages", ["Manage messages", "Управление на съобщения"]], ["manage_channels", ["Manage channels", "Управление на канали"]],
    ["manage_members", ["Manage members", "Управление на членове"]], ["manage_roles", ["Manage roles", "Управление на роли"]],
    ["manage_community", ["Manage community", "Управление на общността"]], ["send_announcements", ["Publish announcements", "Публикуване на новини"]],
    ["create_invites", ["Create invites", "Създаване на покани"]], ["manage_events", ["Manage events", "Управление на събития"]],
    ["view_audit_log", ["View audit log", "Преглед на дневника"]], ["mention_everyone", ["Mention everyone", "Споменаване на всички"]],
    ["create_threads", ["Create threads", "Създаване на нишки"]], ["manage_threads", ["Manage threads", "Управление на нишки"]],
];
const CIRCLE_MEMBER_DEFAULTS = ["view_channel", "read_message_history", "send_messages", "attach_files", "add_reactions", "use_stickers", "create_polls", "vote_polls", "create_threads"];
function CircleEditor({ circle, busy, close, submit }) {
    const { t, attach } = useWorkspace();
    const [name, setName] = useState(circle?.name || "");
    const [description, setDescription] = useState(circle ? t(circle.description) : "");
    const [category, setCategory] = useState(circle?.tag || "general");
    const [isPrivate, setIsPrivate] = useState(!!circle?.private);
    const [avatar, setAvatar] = useState(circle?.avatar || "");
    const [banner, setBanner] = useState(circle?.banner || "");
    const [previews, setPreviews] = useState({ avatar: "", banner: "" });
    const [uploading, setUploading] = useState("");
    const [error, setError] = useState("");
    const [crop, setCrop] = useState(null);
    const avatarRef = useRef(null); const bannerRef = useRef(null);
    useEffect(() => () => Object.values(previews).forEach((url) => url && URL.revokeObjectURL(url)), [previews]);
    async function chooseImage(key, file) {
        if (!file) return;
        setError("");
        if (!["image/png", "image/jpeg", "image/webp", "image/gif"].includes(file.type)) { setError(t("Use PNG, JPEG, WebP or GIF.", "Използвай PNG, JPEG, WebP или GIF.")); return; }
        if (file.size > 5 * 1024 * 1024) { setError(t("The image must be 5 MB or smaller.", "Изображението трябва да е до 5 MB.")); return; }
        // Keep animated GIF frames intact; canvas crop would flatten animation.
        if (file.type === "image/gif") { void uploadCropped(key, file); return; }
        setCrop({ key, file });
    }
    async function uploadCropped(key, file) {
        setCrop(null);
        setError("");
        setPreviews((old) => ({ ...old, [key]: URL.createObjectURL(file) })); setUploading(key);
        try {
            const uploaded = await attach(file);
            if (!uploaded?.url || !safeImageUrl(uploaded.url)) throw new Error("invalid_upload");
            (key === "avatar" ? setAvatar : setBanner)(uploaded.url);
            setPreviews((old) => ({ ...old, [key]: "" }));
        } catch (uploadFailure) { setPreviews((old) => ({ ...old, [key]: "" })); setError(t("Upload failed. Check the API health page and hosting PHP error log.", "Качването не успя. Провери API health check и PHP error log в хостинга.")); console.error("[AUREON] Community image upload failed:", uploadFailure?.message || uploadFailure); }
        finally { setUploading(""); }
    }
    const imageSrc = (key) => previews[key] || ((key === "avatar" ? avatar : banner) && safeImageUrl(key === "avatar" ? avatar : banner));
    const editing = !!circle;
    return _jsx(Modal, { title: editing ? ["Edit community", "Редактирай общността"] : ["Create community", "Създай общност"], onClose: close, children: _jsxs("form", { className: "stack circle-editor", onSubmit: async (event) => {
        event.preventDefault();
        if (name.trim().length >= 2 && await submit({ title: name.trim(), text: description.trim(), category, value: isPrivate, avatar, banner })) close();
    }, children: [
        crop && _jsx(ImageCropper, {
            file: crop.file,
            aspect: crop.key === "avatar" ? 1 : 16 / 5,
            outputWidth: crop.key === "avatar" ? 512 : 1280,
            name: crop.key,
            t,
            onCancel: () => setCrop(null),
            onConfirm: (cropped) => uploadCropped(crop.key, cropped),
        }),
        _jsxs("section", { className: "circle-image-editor", children: [
            _jsxs("div", { className: "circle-image-cover-preview", children: [imageSrc("banner") ? _jsx("img", { src: imageSrc("banner"), alt: "" }) : _jsx("span", { children: _jsx(ImagePlus, { size: 23 }) }), _jsxs("div", { className: "circle-image-cover-actions", children: [_jsxs("button", { type: "button", className: "button secondary small", onClick: () => bannerRef.current?.click(), disabled: !!uploading, children: [_jsx(ImagePlus, { size: 15 }), t("Change cover", "Смени корицата")] }), banner && _jsx("button", { type: "button", className: "button ghost small", onClick: () => setBanner(""), disabled: !!uploading, children: t("Remove", "Премахни") })] })] }),
            _jsxs("div", { className: "circle-image-avatar-row", children: [_jsx("div", { className: "circle-image-avatar-preview", children: imageSrc("avatar") ? _jsx("img", { src: imageSrc("avatar"), alt: "" }) : _jsx(CircleDot, { size: 27 }) }), _jsxs("div", { className: "stack compact", children: [_jsx("strong", { children: t("Community avatar", "Профилна снимка") }), _jsx("small", { children: t("A square image that represents this community", "Квадратна снимка, която представя общността") }), _jsx("div", { className: "row", children: [_jsx("button", { type: "button", className: "button secondary small", onClick: () => avatarRef.current?.click(), disabled: uploading === "avatar", children: t("Choose image", "Избери снимка") }), avatar && _jsx("button", { type: "button", className: "button ghost small", disabled: !!uploading, onClick: () => setAvatar(""), children: t("Remove", "Премахни") })] })] })] }),
            _jsx("input", { ref: bannerRef, className: "visually-hidden", type: "file", accept: "image/png,image/jpeg,image/webp,image/gif", onChange: (event) => { void chooseImage("banner", event.target.files?.[0]); event.target.value = ""; } }),
            _jsx("input", { ref: avatarRef, className: "visually-hidden", type: "file", accept: "image/png,image/jpeg,image/webp,image/gif", onChange: (event) => { void chooseImage("avatar", event.target.files?.[0]); event.target.value = ""; } }),
        ] }),
        error && _jsx("p", { className: "inline-notice error", role: "alert", children: error }),
        _jsxs("label", { children: [t("Community name", "Име на общността"), _jsx("input", { autoFocus: true, "data-dialog-focus": true, value: name, onChange: (event) => setName(event.target.value), minLength: 2, maxLength: 80, required: true })] }),
        _jsxs("label", { children: [t("Description", "Описание"), _jsx("textarea", { rows: 3, maxLength: 1500, value: description, onChange: (event) => setDescription(event.target.value) })] }),
        _jsxs("div", { className: "form-grid-two", children: [_jsxs("label", { children: [t("Category", "Категория"), _jsx("select", { value: category, onChange: (event) => setCategory(event.target.value), children: tags.map(([key, label]) => _jsx("option", { value: key, children: t(label) }, key)) })] }), _jsxs("label", { className: "check circle-privacy-check", children: [_jsx("input", { type: "checkbox", checked: isPrivate, onChange: (event) => setIsPrivate(event.target.checked) }), t("Private community", "Частна общност")] })] }),
        _jsxs("div", { className: "modal-actions", children: [_jsx("button", { type: "button", className: "button secondary", onClick: close, children: t("Cancel", "Отказ") }), _jsx("button", { className: "button primary", disabled: busy || !!uploading || name.trim().length < 2, children: editing ? t("Save changes", "Запази промените") : t("Create community", "Създай общност") })] })
    ] }) });
}
function RoleEditor({ role, busy, close, submit }) {
    const { t } = useWorkspace();
    const [name, setName] = useState(role?.name === "@everyone" ? "@everyone" : role?.name || "");
    const [color, setColor] = useState(role?.color || "#8B7CFF");
    const [permissions, setPermissions] = useState(role?.permissions || CIRCLE_MEMBER_DEFAULTS);
    const [search, setSearch] = useState("");
    const toggle = (key) => setPermissions((old) => old.includes(key) ? old.filter((x) => x !== key) : [...old, key]);
    return _jsx(Modal, { title: role ? ["Customize role", "Персонализирай роля"] : ["Create role", "Създай роля"], onClose: close, children: _jsxs("form", { className: "stack role-editor", onSubmit: async (event) => { event.preventDefault(); if (name.trim() && await submit({ title: name.trim(), color, permissions })) close(); }, children: [
        _jsxs("div", { className: "role-editor-preview", children: [_jsx("span", { className: "role-color-dot", style: { background: color } }), _jsx("strong", { children: name || t("New role", "Нова роля") }), _jsx("span", { children: `${permissions.length} ${t("permissions", "права")}` })] }),
        _jsxs("div", { className: "role-editor-fields", children: [_jsxs("label", { className: "role-name-field", children: [t("Role name"), _jsx("input", { autoFocus: true, "data-dialog-focus": true, disabled: role?.name === "@everyone", maxLength: 32, minLength: 2, value: name, onChange: (event) => setName(event.target.value), required: true })] }), _jsxs("label", { className: "role-color-field", children: [t("Role color"), _jsx("input", { className: "role-color-input", type: "color", value: color, onChange: (event) => setColor(event.target.value), "aria-label": t("Role color", "Цвят на ролята") })] })] }),
        _jsxs("div", { className: "role-permission-heading", children: [_jsx("strong", { children: t("Permissions", "Права") }), _jsx(SearchField, { value: search, onChange: setSearch, placeholder: ["Filter permissions…", "Филтрирай права…"] })] }),
        _jsx("div", { className: "role-permission-grid", children: CIRCLE_PERMISSIONS.filter(([key, label]) => includes(search, key, ...label)).map(([key, label]) => _jsxs("label", { className: "role-permission-option", children: [_jsx("input", { type: "checkbox", checked: permissions.includes(key), onChange: () => toggle(key) }), _jsxs("span", { children: [_jsx("strong", { children: t(label) }), _jsx("small", { children: key })] })] }, key)) }),
        _jsxs("div", { className: "modal-actions", children: [role?.isSystem && role.name !== "@everyone" && _jsx("span", { className: "muted", children: t("System role", "Системна роля") }), _jsx("button", { type: "button", className: "button secondary", onClick: close, children: t("Cancel", "Отказ") }), _jsx("button", { className: "button primary", disabled: busy || name.trim().length < 2, children: t("Save role", "Запази ролята") })] })
    ] }) });
}
function ChannelPermissionEditor({ circle, channel, role, busy, close, submit }) {
    const { t } = useWorkspace();
    const availableRoles = circle.roles?.length ? circle.roles : [role];
    const [roleId, setRoleId] = useState(role.id);
    const activeRole = availableRoles.find((item) => item.id === roleId) || role;
    const saved = circle.channelOverrides?.[channel.id]?.[activeRole.id] || { allow: [], deny: [] };
    const [values, setValues] = useState(() => Object.fromEntries(CIRCLE_PERMISSIONS.map(([key]) => [key, saved.allow?.includes(key) ? "allow" : saved.deny?.includes(key) ? "deny" : "inherit"])));
    useEffect(() => {
        const next = circle.channelOverrides?.[channel.id]?.[activeRole.id] || { allow: [], deny: [] };
        setValues(Object.fromEntries(CIRCLE_PERMISSIONS.map(([key]) => [key, next.allow?.includes(key) ? "allow" : next.deny?.includes(key) ? "deny" : "inherit"])));
    }, [roleId, channel.id]);
    return _jsx(Modal, { title: ["Channel permissions", "Права за канала"], onClose: close, children: _jsxs("form", { className: "stack channel-permission-editor", onSubmit: async (event) => { event.preventDefault(); const allow = Object.entries(values).filter(([, value]) => value === "allow").map(([key]) => key); const deny = Object.entries(values).filter(([, value]) => value === "deny").map(([key]) => key); if (await submit({ roleId, allow, deny })) close(); }, children: [
        _jsxs("div", { className: "permission-context", children: [_jsx("span", { className: "channel-permission-chip", children: `# ${channel.name}` }), _jsxs("label", { children: [t("Role", "Роля"), _jsx("select", { value: roleId, onChange: (event) => setRoleId(event.target.value), children: availableRoles.map((item) => _jsx("option", { value: item.id, children: item.name }, item.id)) })] })] }),
        _jsx("div", { className: "permission-legend", children: t("Default = inherit role · Allow = permitted · Deny = blocked", "По подразбиране = наследява ролята · Разреши = позволено · Забрани = блокирано") }),
        _jsx("div", { className: "channel-permission-list", children: CIRCLE_PERMISSIONS.map(([key, label]) => _jsxs("label", { className: "channel-permission-row", children: [_jsxs("span", { children: [_jsx("strong", { children: t(label) }), _jsx("small", { children: key })] }), _jsx("select", { value: values[key], onChange: (event) => setValues((old) => ({ ...old, [key]: event.target.value })), children: [_jsx("option", { value: "inherit", children: t("Default", "По подразбиране") }), _jsx("option", { value: "allow", children: t("Allow", "Разреши") }), _jsx("option", { value: "deny", children: t("Deny", "Забрани") })] })] }, key)) }),
        _jsxs("div", { className: "modal-actions", children: [_jsx("button", { type: "button", className: "button secondary", onClick: close, children: t("Cancel", "Отказ") }), _jsx("button", { className: "button primary", disabled: busy, children: t("Save permissions", "Запази правата") })] })
    ] }) });
}
function MemberRoleEditor({ person, roles, assigned, busy, close, submit }) {
    const { t } = useWorkspace();
    const [selected, setSelected] = useState(assigned || []);
    const toggle = (id) => setSelected((old) => old.includes(id) ? old.filter((x) => x !== id) : old.length >= 10 ? old : [...old, id]);
    return _jsx(Modal, { title: ["Manage member roles", "Управление на ролите на член"], onClose: close, children: _jsxs("form", { className: "stack member-role-editor", onSubmit: async (event) => { event.preventDefault(); if (await submit(selected)) close(); }, children: [_jsxs("div", { className: "member-role-heading", children: [_jsx(Avatar, { person, size: 44 }), _jsxs("div", { children: [_jsx("strong", { children: person.name }), _jsx("small", { children: `@${person.handle}` })] })] }), _jsx("div", { className: "member-role-list", children: roles.filter((role) => role.name !== "@everyone").map((role) => _jsxs("label", { className: "member-role-option", children: [_jsx("input", { type: "checkbox", checked: selected.includes(role.id), onChange: () => toggle(role.id), disabled: busy }), _jsx("span", { className: "role-color-dot", style: { background: role.color } }), _jsx("strong", { children: role.name }), role.isSystem && _jsx("small", { children: t("System") })] }, role.id)) }), _jsxs("div", { className: "modal-actions", children: [_jsx("button", { type: "button", className: "button secondary", onClick: close, children: t("Cancel") }), _jsx("button", { className: "button primary", disabled: busy, children: t("Save roles", "Запази ролите") })] })] }) });
}

export function Pulse() {
    const { t, data, mutate, pending } = useWorkspace();
    const [query, setQuery] = useState("");
    const [tab, setTab] = useState("all");
    const { composing: publish, setComposing: setPublish } = useModuleNavigation();
    const posts = data.posts.filter((p) => includes(query, t(p.body), p.tag) &&
        (tab !== "saved" || p.saved) &&
        (tab !== "following" || data.following.includes(p.user) || p.user === data.me.id));
    if (tab === "trending")
        posts.sort((a, b) => b.likes - a.likes);
    return (_jsxs(_Fragment, { children: [_jsx(PageHeading, { label: ["01 / DISCOVER", "01 / ОТКРИВАЙ"], title: dictionary.pulse, detail: [
                    "Find the ideas, people, and conversations shaping your network.",
                    "Открий идеи, хора и разговори, които оформят мрежата ти.",
                ], icon: Activity, action: _jsxs("button", { className: "button primary", onClick: () => setPublish(true), children: [_jsx(Plus, { size: 17 }), t("New post", "Нова публикация")] }) }), _jsxs("div", { className: "two-column", children: [_jsxs("div", { children: [_jsxs("div", { className: "toolstrip", children: [_jsx(Tabs, { options: [
                                            ["all", ["For you", "За теб"]],
                                            ["trending", ["Trending", "Популярни"]],
                                            ["following", ["Following", "Последвани"]],
                                            ["saved", ["Saved", "Запазени"]],
                                        ], value: tab, onChange: setTab }), _jsx(SearchField, { value: query, onChange: setQuery })] }), _jsxs("div", { className: "stack", children: [posts.map((post) => (_jsx(PostCard, { post: post }, post.id))), !posts.length && (_jsx(Empty, { title: ["Nothing on this frequency yet", "Още няма нищо на тази честота"], icon: Activity }))] })] }), _jsxs("aside", { className: "stack", children: [_jsxs("section", { className: "panel padded", children: [_jsx(SectionTitle, { icon: TrendingUp, title: ["Trending topics", "Популярни теми"] }), _jsx("div", { className: "stack compact", children: tags.slice(1).map(([tag, label]) => (_jsxs("button", { onClick: () => {
                                                setTab("all");
                                                setQuery(tag);
                                            }, className: "topic", children: ["#", t(label), _jsx(ArrowRight, { size: 15 })] }, tag))) })] }), _jsxs("section", { className: "panel padded", children: [_jsx(SectionTitle, { icon: UsersRound, title: ["People to follow", "Хора за следване"] }), _jsx("div", { className: "stack compact", children: data.people
                                            .filter((p) => !data.following.includes(p.id) && data.relationships[p.id] !== "blocked")
                                            .slice(0, 3)
                                            .map((p) => (_jsxs("div", { className: "person-row", children: [_jsxs(Link, { to: `/profile/${p.id}`, children: [_jsx(Avatar, { person: p }), _jsx("span", { children: p.name })] }), _jsx(IconButton, { icon: Plus, label: t("Follow", "Последвай"), disabled: pending, onClick: () => void mutate({ type: "follow", id: p.id }, ["Followed", "Последван"]) })] }, p.id))) })] })] })] }), publish && (_jsx(ContentForm, { close: () => setPublish(false), title: ["Publish to Pulse", "Публикувай в Pulse"], submit: (a) => mutate({ type: "post", ...a }, ["Post published", "Публикацията е качена"]), categories: true }))] }));
}
function PostCard({ post }) {
    const { t, data, mutate, pending } = useWorkspace();
    const [comments, setComments] = useState(false);
    const [body, setBody] = useState("");
    const [report, setReport] = useState(false);
    const user = [data.me, ...data.people].find((x) => x.id === post.user);
    async function add(e) {
        e.preventDefault();
        if (body.trim() && (await mutate({ type: "comment", id: post.id, text: body })))
            setBody("");
    }
    return (_jsxs("article", { className: "panel padded post", children: [_jsxs("div", { className: "post-head", children: [user && (_jsxs(Link, { to: user.id === data.me.id ? "/profile" : `/profile/${user.id}`, className: "person-row", children: [_jsx(Avatar, { person: user }), _jsxs("span", { children: [_jsx("strong", { className: fxClass(user.fx), children: user.name }), _jsxs("small", { children: ["@", user.handle] })] })] })), _jsx("time", { children: t(post.time) })] }), _jsx("p", { children: t(post.body) }), _jsxs("span", { className: "chip", children: ["#", t(tags.find((x) => x[0] === post.tag)?.[1] || post.tag)] }), _jsx(ReactionRow, { reactions: post.reactions, disabled: pending, onToggle: (emoji) => void mutate({ type: "reactPost", id: post.id, text: emoji }) }), _jsxs("div", { className: "post-actions", children: [_jsxs("button", { className: post.liked ? "engaged" : "", "aria-pressed": !!post.liked, disabled: pending, onClick: () => void mutate({ type: "like", id: post.id }), children: [_jsx(Heart, { size: 17 }), post.likes, _jsx("span", { className: "sr-only", children: t("Like", "Харесай") })] }), _jsxs("button", { "aria-expanded": comments, onClick: () => setComments(!comments), children: [_jsx(MessageCircle, { size: 17 }), post.comments.length, _jsx("span", { className: "sr-only", children: t("Comments", "Коментари") })] }), _jsxs("button", { className: post.saved ? "engaged" : "", "aria-pressed": !!post.saved, disabled: pending, onClick: () => void mutate({ type: "savePost", id: post.id }, post.saved
                            ? ["Removed from Vault", "Премахнато от Трезора"]
                            : ["Saved to Vault", "Запазено в Трезора"]), children: [_jsx(Bookmark, { size: 17 }), t("Save", "Запази")] }), _jsxs("button", { onClick: () => setReport(true), children: [_jsx(Flag, { size: 16 }), t("Report", "Докладвай")] })] }), comments && (_jsxs("div", { className: "stack compact comments", children: [post.comments.map((c) => (_jsxs("div", { children: [_jsx("strong", { children: [data.me, ...data.people].find((x) => x.id === c.user)?.name ||
                                    t("Member", "Член") }), " ", c.body, _jsx(ReactionRow, { reactions: c.reactions, disabled: pending, onToggle: (emoji) => void mutate({ type: "reactComment", id: c.id, text: emoji }) })] }, c.id))), _jsxs("form", { className: "inline-form", onSubmit: add, children: [_jsx("input", { required: true, maxLength: 600, value: body, placeholder: t("Write a comment…", "Напиши коментар…"), "aria-label": t("Comment", "Коментар"), onChange: (e) => setBody(e.target.value) }), _jsx("button", { className: "button primary", disabled: !body.trim() || pending, "aria-label": t("Send", "Изпрати"), children: _jsx(Send, { size: 16 }) })] })] })), report && (_jsx(ContentForm, { close: () => setReport(false), title: ["Report post", "Докладвай публикация"], textLabel: ["Reason", "Причина"], submit: (a) => mutate({ type: "report", id: post.id, ...a }, [
                    "Report submitted",
                    "Сигналът е изпратен",
                ]) }))] }));
}
export function ContentForm({ close, title, submit, name, textLabel, categories, privacy, text = true, }) {
    const { t, pending } = useWorkspace();
    const [body, setBody] = useState("");
    const [heading, setHeading] = useState("");
    const [category, setCategory] = useState("general");
    const [priv, setPriv] = useState(false);
    return (_jsx(Modal, { title: title, onClose: close, children: _jsxs("form", { className: "stack", onSubmit: async (e) => {
                e.preventDefault();
                if ((!name || heading.trim()) &&
                    (!text || body.trim()) &&
                    (await submit({ text: body.trim(), title: heading.trim(), category, value: priv })))
                    close();
            }, children: [name && (_jsxs("label", { children: [t("Name", "Име"), _jsx("input", { autoFocus: true, required: true, minLength: 2, maxLength: 80, value: heading, onChange: (e) => setHeading(e.target.value) })] })), text && (_jsxs("label", { children: [t(textLabel || ["Description", "Описание"]), _jsx("textarea", { autoFocus: !name, required: true, rows: 4, maxLength: 1500, value: body, onChange: (e) => setBody(e.target.value) })] })), categories && (_jsxs("label", { children: [t("Category", "Категория"), _jsx("select", { value: category, onChange: (e) => setCategory(e.target.value), children: tags.map(([key, label]) => (_jsx("option", { value: key, children: t(label) }, key))) })] })), privacy && (_jsxs("label", { className: "check", children: [_jsx("input", { type: "checkbox", checked: priv, onChange: (e) => setPriv(e.target.checked) }), t("Private circle", "Частен кръг")] })), _jsxs("div", { className: "modal-actions", children: [_jsx("button", { type: "button", className: "button secondary", onClick: close, children: t("Cancel", "Отказ") }), _jsx("button", { className: "button primary", disabled: pending || (name && !heading.trim()) || (text && !body.trim()), children: t("Submit", "Изпрати") })] })] }) }));
}
export function Circles() {
    const { circleId } = useParams();
    const { t, data, mutate, pending } = useWorkspace();
    const [query, setQuery] = useState("");
    const { view: tab, setView: setTab, composing: newCircle, setComposing: setNewCircle, } = useModuleNavigation();
    if (circleId) {
        const circle = data.circles.find((c) => c.id === circleId);
        return circle ? (_jsx(CircleDetails, { circle: circle }, circle.id)) : (_jsx(Empty, { title: ["Circle not found", "Кръгът не е намерен"], icon: CircleDot }));
    }
    const filtered = data.circles.filter((c) => includes(query, c.name, t(c.description)) &&
        (tab === "mine"
            ? c.joined
            : tab === "invites"
                ? c.invited
                : tab === "public"
                    ? !c.private
                    : true));
    return (_jsxs(_Fragment, { children: [_jsx(PageHeading, { label: ["02 / CONNECT", "02 / СВЪРЗВАЙ СЕ"], title: dictionary.circles, detail: [
                    "Find a community on your wavelength, or start your own.",
                    "Намери общност на твоята честота или създай своя.",
                ], icon: CircleDot, action: _jsxs("button", { className: "button primary", onClick: () => setNewCircle(true), children: [_jsx(Plus, { size: 17 }), t("Create circle", "Създай кръг")] }) }), _jsxs("div", { className: "toolstrip", children: [_jsx(Tabs, { options: [
                            all,
                            ["mine", ["My circles", "Моите кръгове"]],
                            ["public", ["Public", "Публични"]],
                            ["invites", ["Invites", "Покани"]],
                        ], value: tab, onChange: setTab }), _jsx(SearchField, { value: query, onChange: setQuery })] }), _jsx("div", { className: "circle-card-grid", children: filtered.map((c) => {
            const cover = c.banner && safeImageUrl(c.banner); const avatar = c.avatar && safeImageUrl(c.avatar);
            return _jsxs(Link, { to: `/circles/${c.id}`, className: "circle-card panel", children: [
                _jsx("div", { className: "circle-card-cover", style: cover ? { backgroundImage: `linear-gradient(180deg,rgba(8,12,22,.03),rgba(8,12,22,.48)),url(${JSON.stringify(cover)})` } : undefined, children: _jsx("span", { className: "circle-card-category", children: t(tags.find((x) => x[0] === c.tag)?.[1] || c.tag || "general") }) }),
                _jsxs("div", { className: "circle-card-body", children: [_jsx("span", { className: "circle-card-avatar", children: avatar ? _jsx("img", { src: avatar, alt: "" }) : _jsx(CircleDot, { size: 25 }) }), _jsxs("div", { className: "circle-card-copy", children: [_jsx("h2", { children: c.name }), _jsx("p", { children: t(c.description) || t("A community for shared ideas and conversations.", "Нова общност за споделени идеи и разговори.") }), _jsxs("span", { className: "circle-card-meta", children: [c.private ? _jsx(LockKeyhole, { size: 14 }) : _jsx(UsersRound, { size: 14 }), `${c.size} ${t("members", "членове")}`, c.joined && _jsx("i", { children: t("Joined", "Членуваш") })] })] }), _jsx(ArrowRight, { size: 17, className: "circle-card-arrow" })] })
            ] }, c.id);
        }) }), !filtered.length && _jsx(Empty, { title: ["No circles found", "Няма намерени кръгове"] }), " ", newCircle && (_jsx(CircleEditor, { circle: null, busy: pending, close: () => setNewCircle(false), submit: async (a) => { const ok = await mutate({ type: "createCircle", ...a }, ["Circle created", "Общността е създадена"]); if (ok) setNewCircle(false); return ok; } }))] }));
}
function CircleDetails({ circle: c }) {
    const { t, data, mutate, pending, attach } = useWorkspace();
    const navigate = useNavigate();
    const [channel, setChannel] = useState(c.channels[0] || "general");
    const [tab, setTab] = useState("chat");
    const [dialog, setDialog] = useState("");
    const [text, setText] = useState("");
    const [remove, setRemove] = useState("");
    const [poll, setPoll] = useState("");
    const [pollOpen, setPollOpen] = useState(false);
    const [asset, setAsset] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [messageQuery, setMessageQuery] = useState("");
    const attachmentInput = useRef(null);
    const [collapsedSections, setCollapsedSections] = useState([]);
    const [channelMenu, setChannelMenu] = useState("");
    const [channelMenuAnchor, setChannelMenuAnchor] = useState(null);
    const [editingChannel, setEditingChannel] = useState();
    const [deletingChannel, setDeletingChannel] = useState();
    const [editingMessage, setEditingMessage] = useState();
    const [messageDraft, setMessageDraft] = useState("");
    const [deletingMessage, setDeletingMessage] = useState();
    const [editingRole, setEditingRole] = useState(null);
    const [roleTarget, setRoleTarget] = useState(null);
    const [permissionTarget, setPermissionTarget] = useState(null);
    const messageInput = useRef(null);
    const messageList = useRef(null);
    const isOwner = c.owner === data.me.id;
    const legacyModerator = c.members?.[data.me.id] === "moderator";
    const myPermissions = c.myPermissions || {};
    const canManageChannels = isOwner || !!myPermissions.manage_channels || legacyModerator;
    const canManageRoles = isOwner || !!myPermissions.manage_roles;
    const canManageMembers = isOwner || !!myPermissions.manage_members || legacyModerator;
    const canManageCommunity = isOwner || !!myPermissions.manage_community;
    const canInvite = isOwner || !!myPermissions.create_invites || canManageMembers;
    const canManageMessages = isOwner || !!myPermissions.manage_messages || legacyModerator;
    const canManage = canManageChannels;
    const circleRoles = c.roles?.length ? c.roles : [
        { id: "legacy-everyone", name: "@everyone", color: "#8792A8", position: 0, permissions: CIRCLE_MEMBER_DEFAULTS, isDefault: true, isSystem: true },
        { id: "legacy-moderator", name: "Moderator", color: "#36B7A8", position: 50, permissions: [...CIRCLE_MEMBER_DEFAULTS, "manage_messages", "manage_members", "send_announcements", "view_audit_log"], isSystem: true },
    ];
    const channelDetails = c.channelDetails?.length ? c.channelDetails : c.channels.map((name, index) => ({
        id: `demo-${c.id}-${name}`,
        name,
        category: name === "general" ? "general" : "text",
        section: "General",
        icon: "hash",
        accent: "cyan",
        sortOrder: index,
        system: name === "general",
    }));
    const activeChannel = channelDetails.find((item) => item.name === channel);
    const activePermissions = activeChannel?.permissions || {};
    const canSend = !!activeChannel && !!activePermissions.send_messages && !!c.joined;
    const channelMessages = c.threads?.[channel] || [];
    const visibleMessages = channelMessages.filter((message) => !messageQuery.trim() || `${message.text || ""} ${message.sticker?.label || ""} ${message.attachment?.name || ""}`.toLocaleLowerCase().includes(messageQuery.trim().toLocaleLowerCase()));
    const openChannelMenu = (id, event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const width = Math.min(292, Math.max(220, window.innerWidth - 24));
        const estimatedHeight = 244;
        const left = Math.max(12, Math.min(rect.right - width, window.innerWidth - width - 12));
        let top = rect.bottom + 8;
        if (top + estimatedHeight > window.innerHeight - 12) top = Math.max(12, rect.top - estimatedHeight - 8);
        setChannelMenuAnchor({ top, left, width });
        setChannelMenu(id);
    };
    useEffect(() => {
        if (!channelMenu) return;
        const closeChannelMenu = (event) => {
            if (event.type === "keydown" && event.key === "Escape") setChannelMenu("");
            if (event.type === "pointerdown" && !event.target.closest?.(".channel-action-wrap") && !event.target.closest?.(".channel-context-menu")) setChannelMenu("");
            if (event.type === "resize" || event.type === "scroll") setChannelMenu("");
        };
        document.addEventListener("pointerdown", closeChannelMenu);
        document.addEventListener("keydown", closeChannelMenu);
        window.addEventListener("resize", closeChannelMenu);
        window.addEventListener("scroll", closeChannelMenu, true);
        return () => {
            document.removeEventListener("pointerdown", closeChannelMenu);
            document.removeEventListener("keydown", closeChannelMenu);
            window.removeEventListener("resize", closeChannelMenu);
            window.removeEventListener("scroll", closeChannelMenu, true);
        };
    }, [channelMenu]);
    useEffect(() => {
        if (!c.channels.includes(channel) && c.channels[0])
            setChannel(c.channels[0]);
    }, [c.channels.join("|")]);
    useEffect(() => setMessageQuery(""), [channel]);
    useEffect(() => {
        if (!messageQuery.trim() && messageList.current) {
            messageList.current.scrollTo({ top: messageList.current.scrollHeight, behavior: "smooth" });
        }
    }, [channel, channelMessages.length]);
    const insertEmoji = (emoji) => {
        const input = messageInput.current;
        const start = input?.selectionStart ?? text.length;
        const end = input?.selectionEnd ?? start;
        const next = text.slice(0, start) + emoji + text.slice(end);
        setText(next);
        requestAnimationFrame(() => {
            input?.focus();
            input?.setSelectionRange(start + emoji.length, start + emoji.length);
        });
    };
    const visible = c.joined || !c.private;
    const communityCover = c.banner && safeImageUrl(c.banner); const communityAvatar = c.avatar && safeImageUrl(c.avatar);
    return (_jsxs(_Fragment, { children: [_jsxs(Link, { className: "back-link", to: "/circles", children: [_jsx(ArrowLeft, { size: 16 }), t(dictionary.circles)] }), _jsxs("section", { className: "circle-profile-hero panel", children: [_jsx("div", { className: "circle-profile-cover", children: communityCover ? _jsx("img", { src: communityCover, alt: "", loading: "eager" }) : null }), _jsxs("div", { className: "circle-profile-identity", children: [_jsx("span", { className: "circle-profile-avatar", children: communityAvatar ? _jsx("img", { src: communityAvatar, alt: "" }) : _jsx(CircleDot, { size: 30 }) }), _jsxs("div", { className: "circle-profile-copy", children: [_jsx("span", { className: "eyebrow", children: t("COMMUNITY PROFILE", "ПРОФИЛ НА ОБЩНОСТ") }), _jsx("h1", { children: c.name }), _jsx("p", { children: c.description }), _jsxs("small", { children: [c.size, " ", t("членове"), " · ", c.private ? t("Private", "Частна") : t("Public", "Публична")] })] }), _jsxs("div", { className: "circle-profile-actions", children: [(canManageCommunity || isOwner) && _jsx(IconButton, { icon: Pencil, label: t("Edit community", "Редактирай общността"), disabled: pending, onClick: () => setDialog("edit-circle") }), isOwner && _jsx(IconButton, { icon: Trash2, label: t("Delete community", "Изтрий общността"), disabled: pending, onClick: () => setDialog("delete-circle") }), !isOwner && _jsx("button", { className: `button ${c.joined ? "secondary" : "primary"} small`, disabled: pending || (c.private && !c.joined && !c.invited), onClick: () => c.joined ? setDialog("leave") : void mutate({ type: "joinCircle", id: c.id }, ["Joined circle", "Влезе в кръга"]), children: c.private && !c.joined && !c.invited ? t("Private", "Частна") : c.joined ? t("Leave", "Напусни") : t("Join", "Присъедини се") })] })] })] }), visible ? (_jsxs("div", { className: "two-column reverse community-workspace", children: [_jsxs("aside", { className: "community-channel-panel", children: [_jsx(SectionTitle, { icon: Hash, title: ["Channels", "Канали"], action: canManage && _jsx(IconButton, { icon: Plus, label: t("Add channel", "Добави канал"), disabled: pending, onClick: () => setDialog("channel") }) }), _jsx("div", { className: "community-channel-list", children: Object.entries(channelDetails.reduce((groups, item) => { (groups[item.section || "General"] ||= []).push(item); return groups; }, {})).map(([groupName, items]) => (_jsxs("section", { className: "community-channel-group", children: [_jsxs("button", { type: "button", className: `community-channel-group-title ${collapsedSections.includes(groupName) ? "collapsed" : ""}`, "aria-expanded": !collapsedSections.includes(groupName), onClick: () => setCollapsedSections((current) => current.includes(groupName) ? current.filter((value) => value !== groupName) : [...current, groupName]), children: [_jsx("span", { children: groupName }), _jsx("small", { children: items.length }), _jsx(ChevronDown, { size: 14 })] }), !collapsedSections.includes(groupName) && items.map((item, index) => (_jsxs("div", { className: `community-channel-row ${channel === item.name ? "selected" : ""}`, onContextMenu: (event) => { if (canManage) { event.preventDefault(); openChannelMenu(item.id, event); } }, children: [_jsxs("button", { type: "button", className: "community-channel-select", "aria-current": channel === item.name ? "page" : undefined, onClick: () => { setChannel(item.name); setTab("chat"); setChannelMenu(""); }, children: [_jsx(ChannelGlyph, { icon: item.icon, accent: item.accent }), _jsx("span", { children: item.name }), item.system && _jsx("small", { children: t("Default", "Основен") })] }), canManage && (_jsxs("div", { className: "channel-action-wrap", children: [_jsx(IconButton, { icon: MoreHorizontal, className: "channel-more-button", label: t("Channel options", "Опции на канала"), disabled: pending, "aria-haspopup": "menu", "aria-expanded": channelMenu === item.id, onClick: (event) => { event.stopPropagation(); if (channelMenu === item.id) setChannelMenu(""); else openChannelMenu(item.id, event); } }), channelMenu === item.id && channelMenuAnchor && createPortal(_jsxs("div", { className: "channel-context-menu channel-context-menu-portal", style: { top: channelMenuAnchor.top, left: channelMenuAnchor.left, width: channelMenuAnchor.width }, role: "menu", "aria-label": t("Channel options", "Опции на канала"), children: [_jsxs("button", { type: "button", role: "menuitem", onClick: () => { setChannelMenu(""); setChannelMenuAnchor(null); setEditingChannel(item); }, children: [_jsx(Pencil, { size: 15 }), t("Rename / change icon", "Преименувай / смени иконата")] }), _jsxs("button", { type: "button", role: "menuitem", onClick: () => { setChannelMenu(""); setChannelMenuAnchor(null); setPermissionTarget(item); }, children: [_jsx(Settings2, { size: 15 }), t("Channel permissions", "Права на канала")] }), _jsxs("button", { type: "button", role: "menuitem", disabled: pending || index === 0, onClick: () => { setChannelMenu(""); setChannelMenuAnchor(null); void mutate({ type: "channelMove", id: c.id, target: item.id, number: -1 }, ["Channel order updated", "Редът на каналите е обновен"]); }, children: [_jsx(ArrowUp, { size: 15 }), t("Move up", "Премести нагоре")] }), _jsxs("button", { type: "button", role: "menuitem", disabled: pending || index === items.length - 1, onClick: () => { setChannelMenu(""); setChannelMenuAnchor(null); void mutate({ type: "channelMove", id: c.id, target: item.id, number: 1 }, ["Channel order updated", "Редът на каналите е обновен"]); }, children: [_jsx(ArrowDown, { size: 15 }), t("Move down", "Премести надолу")] }), !item.system && c.channels.length > 1 && _jsxs("button", { type: "button", role: "menuitem", className: "danger", disabled: pending, onClick: () => { setChannelMenu(""); setChannelMenuAnchor(null); setDeletingChannel(item); }, children: [_jsx(Trash2, { size: 15 }), t("Delete channel", "Изтрий канала")] })] }), document.body)] }))] }, item.id)))] }, groupName))) }), _jsx("div", { className: "community-channel-hint", children: t("Only channels you can access are shown. Select a channel to open its conversation.", "Показани са само каналите, до които имаш достъп. Избери канал, за да отвориш разговора.") })] }), _jsxs("section", { className: "panel padded", children: [_jsx(Tabs, { options: [
                                    ["chat", ["Discussion", "Дискусия"]],
                                    ["announcements", ["Announcements", "Новини"]],
                                    ["members", ["Members", "Членове"]],
                                    ...(canManageRoles ? [["roles", ["Roles & permissions", "Роли и права"]]] : []),
                                ], value: tab, onChange: setTab }), tab === "chat" && (_jsxs("div", { className: "community-chat-shell", children: [_jsxs("header", { className: "community-chat-head", children: [_jsxs("div", { className: "community-chat-title", children: [_jsx(ChannelGlyph, { icon: activeChannel?.icon, accent: activeChannel?.accent }), _jsxs("div", { children: [_jsx("h2", { children: channel }), _jsxs("small", { children: [t("Community discussion", "Общностна дискусия"), " \u00B7 ", c.size, " ", t("members", "членове")] })] })] }), _jsxs("div", { className: "community-chat-controls", children: [_jsx(SearchField, { value: messageQuery, onChange: setMessageQuery }), _jsx("button", { type: "button", className: "community-jump-latest", onClick: () => messageList.current?.scrollTo({ top: messageList.current.scrollHeight, behavior: "smooth" }), title: t("Jump to latest message", "Към последното съобщение"), "aria-label": t("Jump to latest message", "Към последното съобщение"), children: [_jsx(ArrowDown, { size: 14 }), t("Latest", "Последни")] }), _jsxs("span", { className: "community-chat-status", children: [_jsx("span", { className: "status-dot" }), t("Community channel", "Канал на общността")] })] })] }), _jsxs("div", { className: "community-message-list", ref: messageList, children: [visibleMessages.map((m) => {
                                                const author = c.people?.[m.author] || [data.me, ...data.people].find((person) => person.id === m.author);
                                                const own = m.author === data.me.id;
                                                const mayDelete = own || canManageMessages;
                                                return (_jsxs("article", { className: `community-message ${own ? "own" : ""}`, children: [author?.id ? _jsx(Link, { className: "community-message-avatar-link", to: author.id === data.me.id ? "/profile" : `/profile/${encodeURIComponent(author.id)}`, title: t("Open profile", "Отвори профила"), "aria-label": t([`Open ${author.name}'s profile`, `Отвори профила на ${author.name}`]), children: _jsx(Avatar, { person: author, size: 38, status: true }) }) : _jsx("span", { className: "community-message-avatar", children: "?" }), _jsxs("div", { className: "community-message-content", children: [_jsxs("div", { className: "community-message-meta", children: [author?.id ? _jsx(Link, { className: "community-message-author-link", to: author.id === data.me.id ? "/profile" : `/profile/${encodeURIComponent(author.id)}`, title: t("Open profile", "Отвори профила"), children: _jsx("strong", { className: fxClass(author?.fx), children: author?.name || t("Member", "Член") }) }) : _jsx("strong", { children: t("Member", "Член") }), _jsx("time", { dateTime: m.createdAt || undefined, children: m.time }), m.edited && _jsx("small", { children: t("Edited", "Редактирано") }), own && _jsx("span", { className: "community-you-tag", children: t("You", "Ти") })] }), editingMessage?.id === m.id ? (_jsxs("form", { className: "community-edit-form", onSubmit: async (event) => {
                                                                        event.preventDefault();
                                                                        if (messageDraft.trim() && await mutate({ type: "editChannelMessage", id: c.id, target: m.id, text: messageDraft.trim() }, ["Message updated", "Съобщението е обновено"])) {
                                                                            setEditingMessage(undefined);
                                                                            setMessageDraft("");
                                                                        }
                                                                    }, children: [_jsx("textarea", { value: messageDraft, onChange: (event) => setMessageDraft(event.target.value), maxLength: 1500, autoFocus: true }), _jsxs("div", { children: [_jsx("button", { type: "button", className: "button secondary small", onClick: () => { setEditingMessage(undefined); setMessageDraft(""); }, children: t("Cancel", "Отказ") }), _jsx("button", { className: "button primary small", disabled: pending || !messageDraft.trim(), children: t("Save", "Запази") })] })] })) : (_jsxs("div", { className: `community-message-bubble ${m.sticker ? "has-sticker is-sticker-only" : (m.text && !m.attachment && !m.poll?.options?.length ? "is-text-only" : "")}`, children: [m.sticker ? _jsx(StickerImage, { className: "community-sticker-image", url: m.sticker.url, label: m.sticker.label || t("AUREON sticker", "AUREON стикер") }) : m.text ? _jsx("p", { children: _jsx(MentionText, { text: m.text }) }) : null, m.attachment && _jsx(AttachmentView, { attachment: m.attachment }), m.poll?.options.map((item, index) => {
                                                                            const count = m.poll?.counts?.[index] || 0;
                                                                            const total = m.poll?.total || 0;
                                                                            const percent = total ? Math.round((count / total) * 100) : 0;
                                                                            return _jsxs("button", { className: `community-poll-option ${m.poll?.vote === index ? "voted" : ""}`, "aria-pressed": m.poll?.vote === index, disabled: pending || !activePermissions.vote_polls, onClick: () => void mutate({ type: "voteMessage", id: c.id, target: m.id, category: channel, number: index }), children: [_jsx("span", { className: "community-poll-fill", style: { width: `${percent}%` }, "aria-hidden": "true" }), _jsx("span", { className: "community-poll-label", children: item }), _jsxs("span", { className: "community-poll-result", children: [count, m.poll?.vote === index ? " ✓" : ""] })] }, index);
                                                                        })] })), _jsxs("div", { className: "community-message-footer", children: [_jsx(ReactionRow, { reactions: m.reactions, disabled: pending || !activePermissions.add_reactions, portal: true, onToggle: (emoji) => void mutate({ type: "reactChannel", id: m.id, text: emoji }) }), mayDelete && editingMessage?.id !== m.id && (_jsxs("div", { className: "community-message-tools", children: [own && !!activePermissions.send_messages && !m.poll && !m.sticker && !m.attachment && _jsx(IconButton, { icon: Pencil, label: t("Edit message", "Редактирай съобщението"), disabled: pending, onClick: () => { setEditingMessage(m); setMessageDraft(m.text); } }), _jsx(IconButton, { icon: Trash2, label: t("Delete message", "Изтрий съобщението"), disabled: pending, onClick: () => setDeletingMessage(m) })] }))] })] })] }, m.id));
                                            }), !activeChannel ? _jsx(Empty, { title: ["No channels available", "Няма достъпни канали"], detail: ["Ask a community administrator to grant channel access.", "Помоли администратор на общността да ти даде достъп до канал."] , icon: LockKeyhole }) : !visibleMessages.length && (messageQuery.trim() ? _jsx(Empty, { title: ["No matching messages", "Няма намерени съобщения"], detail: ["Try another search term.", "Опитай с друга дума за търсене."], icon: Search }) : _jsx(Empty, { title: ["The conversation starts here", "Разговорът започва тук"], detail: ["Share an idea, ask a question or start a poll.", "Сподели идея, задай въпрос или започни анкета."], icon: MessageCircle }))] }), canSend && (_jsxs("form", { className: "community-composer", onSubmit: async (event) => {
                                            event.preventDefault();
                                            const options = poll.split(",").map((value) => value.trim()).filter(Boolean);
                                            if ((!text.trim() && !pollOpen && !asset) || (pollOpen && options.length < 2) || (pollOpen && asset))
                                                return;
                                            if (await mutate({ type: "circleMessage", id: c.id, target: channel, text: text.trim(), poll: pollOpen ? { options: options.slice(0, 6) } : undefined, attachment: asset || undefined })) {
                                                setText("");
                                                setAsset(null);
                                                setPoll("");
                                                setPollOpen(false);
                                                setMessageQuery("");
                                                if (messageInput.current)
                                                    messageInput.current.style.height = "";
                                            }
                                        }, children: [asset && _jsxs("div", { className: "composer-detail", children: [_jsxs("span", { children: [_jsx(Paperclip, { size: 14 }), asset.name] }), _jsx(IconButton, { icon: X, label: t("Remove attachment", "Премахни прикачения файл"), disabled: uploading, onClick: () => setAsset(null) })] }), pollOpen && activePermissions.create_polls && _jsxs("label", { className: "community-poll-composer", children: [_jsx("span", { children: t("Poll options (separate with commas)", "Опции на анкетата (раздели със запетаи)") }), _jsx("input", { value: poll, onChange: (event) => setPoll(event.target.value), placeholder: t("Option 1, Option 2, Option 3", "Опция 1, Опция 2, Опция 3"), maxLength: 200 })] }), _jsxs("div", { className: "community-composer-bar", children: [activePermissions.attach_files && _jsxs("label", { className: "icon-button file-button", title: t("Attach file", "Прикачи файл"), children: [_jsx(Paperclip, { size: 17 }), _jsx("span", { className: "sr-only", children: t("Attach file", "Прикачи файл") }), _jsx("input", { ref: attachmentInput, type: "file", disabled: pending || uploading || pollOpen || !!asset, accept: "image/png,image/jpeg,image/webp,image/gif,application/pdf,text/plain", onChange: async (event) => { const file = event.target.files?.[0]; event.target.value = ""; if (!file) return; setUploading(true); const uploaded = await attach(file); if (uploaded) setAsset(uploaded); setUploading(false); } })] }), _jsx(EmojiButton, { label: t("Insert emoji", "Добави емоджи"), onPick: insertEmoji, portal: true }), _jsx(StickerButton, { disabled: pending || !activePermissions.use_stickers || !!asset || pollOpen, portal: true, onPick: (id) => void mutate({ type: "circleMessage", id: c.id, target: channel, sticker: id }, ["Sticker sent", "Стикерът е изпратен"]) }), _jsx(IconButton, { icon: BarChart3, label: pollOpen ? t("Remove poll", "Премахни анкетата") : t("Create poll", "Създай анкета"), className: pollOpen ? "engaged" : "", disabled: !activePermissions.create_polls || !!asset, onClick: () => { setPollOpen((value) => !value); if (pollOpen)
                                                            setPoll(""); } }), _jsx("textarea", { ref: messageInput, rows: 1, value: text, onChange: (event) => { setText(event.target.value); event.currentTarget.style.height = "auto"; event.currentTarget.style.height = `${Math.min(event.currentTarget.scrollHeight, 120)}px`; }, onKeyDown: (event) => { if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                                                            event.preventDefault();
                                                            event.currentTarget.form?.requestSubmit();
                                                        } }, placeholder: t(`Message #${channel}`, `Съобщение в #${channel}`), "aria-label": t("Community message", "Съобщение в общността"), maxLength: 1500 }), _jsxs("button", { className: "button primary", disabled: pending || uploading || (!text.trim() && !pollOpen && !asset) || (pollOpen && (poll.split(",").filter((value) => value.trim()).length < 2 || !!asset)), children: [_jsx(Send, { size: 17 }), t("Send", "Изпрати")] })] }), _jsx("small", { className: "community-composer-hint", children: t("Enter to send · Attach files, use emoji or stickers", "Enter за изпращане · Прикачи файл, емоджи или стикер") })] }))] })), tab === "announcements" && (_jsxs("div", { className: "stack", children: [_jsx(SectionTitle, { icon: Megaphone, title: ["Announcements", "Новини"], action: (isOwner || !!myPermissions.send_announcements) && (_jsx(IconButton, { icon: Plus, label: t("New announcement", "Нова новина"), onClick: () => setDialog("announcement") })) }), c.announcements.map((a, i) => (_jsx("p", { className: "panel padded", children: a }, i))), !c.announcements.length && (_jsx(Empty, { title: ["No announcements yet", "Още няма новини"] }))] })), tab === "roles" && canManageRoles && (_jsxs("div", { className: "circle-roles-panel stack", children: [
                                    _jsxs("div", { className: "circle-roles-toolbar", children: [_jsxs("div", { children: [_jsx("h2", { children: t("Role hierarchy", "Йерархия на ролите") }), _jsx("p", { children: t("Set each role’s color, access and actions.", "Настрой цветовете, достъпа и действията на всяка роля.") })] }), _jsx("button", { className: "button primary small", onClick: () => setEditingRole({ create: true }), children: [_jsx(Plus, { size: 15 }), t("New role", "Нова роля")] })] }),
                                    circleRoles.map((roleItem) => { const movable = circleRoles.filter((item) => item.name !== "@everyone"); const index = movable.findIndex((item) => item.id === roleItem.id); return _jsxs("article", { className: "circle-role-card", children: [_jsx("span", { className: "role-color-dot large", style: { background: roleItem.color } }), _jsxs("div", { className: "circle-role-card-copy", children: [_jsxs("div", { className: "circle-role-card-title", children: [_jsx("strong", { children: roleItem.name }), roleItem.isSystem && _jsx("small", { children: t("SYSTEM", "СИСТЕМНА") })] }), _jsx("p", { children: `${roleItem.permissions?.length || 0} ${t("active permissions", "активни права")}` })] }), _jsx("span", { className: "circle-role-rank", children: `#${roleItem.position}` }), _jsxs("div", { className: "circle-role-actions", children: [roleItem.name !== "@everyone" && _jsx(IconButton, { icon: ArrowUp, label: t("Move role up", "Премести ролята нагоре"), disabled: pending || index <= 0 || (roleItem.isSystem && !isOwner), onClick: () => void mutate({ type: "roleMove", id: c.id, target: roleItem.id, number: -1 }, ["Role order updated", "Редът на ролите е обновен"]) }), roleItem.name !== "@everyone" && _jsx(IconButton, { icon: ArrowDown, label: t("Move role down", "Премести ролята надолу"), disabled: pending || index < 0 || index >= movable.length - 1 || (roleItem.isSystem && !isOwner), onClick: () => void mutate({ type: "roleMove", id: c.id, target: roleItem.id, number: 1 }, ["Role order updated", "Редът на ролите е обновен"]) }), _jsx(IconButton, { icon: Pencil, label: t("Edit role", "Редактирай роля"), disabled: pending || (roleItem.isSystem && !isOwner), onClick: () => setEditingRole(roleItem) }), !roleItem.isDefault && !roleItem.isSystem && _jsx(IconButton, { icon: Trash2, label: t("Delete role", "Изтрий роля"), disabled: pending, onClick: () => setEditingRole({ ...roleItem, delete: true }) })] })] }, roleItem.id);}),
                                    _jsx("p", { className: "role-panel-footnote", children: t("@everyone sets the baseline. Channel overrides can allow or deny access beyond a member’s default role.", "@everyone задава основните права. Правата на канал могат да разрешават или забраняват достъп независимо от стандартната роля.") })
                                ] })), tab === "members" && (_jsxs("div", { className: "stack", children: [canInvite && (_jsxs("button", { className: "button secondary", onClick: () => setDialog("invite"), children: [_jsx(UserRoundPlus, { size: 16 }), t("Invite people", "Покани хора")] })), Object.entries(c.members || {}).map(([id, role]) => {
                                        const p = [data.me, ...data.people].find((person) => person.id === id);
                                        return (p && (_jsxs("div", { className: "person-row", children: [_jsxs(Link, { to: id === data.me.id ? "/profile" : `/profile/${id}`, children: [_jsx(Avatar, { person: p }), p.name] }), _jsx("span", { className: "chip", children: role === "owner" ? t("собственик") : (c.memberRoles?.[id] || []).map((rid) => circleRoles.find((r) => r.id === rid)?.name).filter(Boolean).join(" · ") || t(role, { owner: "собственик", moderator: "модератор", member: "член" }[role]) }), id !== data.me.id && role !== "owner" && (canManageRoles || canManageMembers) && (_jsxs(_Fragment, { children: [canManageRoles && _jsx(IconButton, { icon: Shield, label: t("Manage roles", "Управлявай ролите"), disabled: pending, onClick: () => setRoleTarget(id) }), canManageMembers && _jsx(IconButton, { icon: UserMinus, label: t("Remove member", "Премахни член"), onClick: () => setRemove(id) })] }))] }, id)));
                                    })] }))] })] })) : (_jsx(Empty, { title: ["Members only", "Само за членове"], detail: ["This community is private.", "Тази общност е частна."], icon: LockKeyhole })), dialog === "invite" && (_jsx(Modal, { title: ["Invite to circle", "Покани в кръга"], onClose: () => setDialog(""), children: _jsxs("div", { className: "stack compact", children: [data.people
                            .filter((p) => !c.members?.[p.id] && data.relationships[p.id] !== "blocked")
                            .map((p) => (_jsxs("button", { className: "topic", disabled: pending, onClick: async () => {
                                if (await mutate({ type: "circleInvite", id: c.id, target: p.id }, [
                                    "Circle invitation sent",
                                    "Поканата за кръга е изпратена",
                                ]))
                                    setDialog("");
                            }, children: [p.name, _jsx(UserRoundPlus, { size: 16 })] }, p.id))), !data.people.some((p) => !c.members?.[p.id] && data.relationships[p.id] !== "blocked") && _jsx(Empty, { title: ["No people to invite", "Няма хора за покана"] })] }) })), dialog === "leave" && (_jsx(Confirm, { title: ["Leave circle?", "Да напуснеш ли кръга?"], detail: c.name, close: () => setDialog(""), busy: pending, accept: async () => {
                    if (await mutate({ type: "joinCircle", id: c.id }, ["Circle left", "Кръгът е напуснат"]))
                        setDialog("");
                } })), dialog === "channel" && (_jsx(ChannelEditor, { busy: pending, close: () => setDialog(""), submit: async (value) => {
                    const ok = await mutate({ type: "channel", id: c.id, title: value.title, icon: value.icon, accent: value.accent, section: value.section }, ["Channel created", "Каналът е създаден"]);
                    if (ok) {
                        setChannel(value.title);
                        setTab("chat");
                    }
                    return ok;
                } })), editingChannel && _jsx(ChannelEditor, { channel: editingChannel, busy: pending, close: () => setEditingChannel(undefined), submit: async (value) => { const ok = await mutate({ type: "channelEdit", id: c.id, target: editingChannel.id, title: value.title, icon: value.icon, accent: value.accent, section: value.section }, ["Channel updated", "Каналът е обновен"]); if (ok) {
                    if (channel === editingChannel.name)
                        setChannel(value.title);
                    setEditingChannel(undefined);
                } return ok; } }), deletingChannel && _jsx(Confirm, { title: ["Delete channel?", "Да изтриеш ли канала?"], detail: [`#${deletingChannel.name} and its messages will be permanently deleted.`, `#${deletingChannel.name} и съобщенията в него ще бъдат изтрити завинаги.`], close: () => setDeletingChannel(undefined), busy: pending, danger: true, accept: async () => { if (await mutate({ type: "channelDelete", id: c.id, target: deletingChannel.id }, ["Channel deleted", "Каналът е изтрит"])) {
                    if (channel === deletingChannel.name)
                        setChannel(c.channels.find((name) => name !== deletingChannel.name) || "general");
                    setDeletingChannel(undefined);
                } } }), dialog === "edit-circle" && _jsx(CircleEditor, { circle: c, busy: pending, close: () => setDialog(""), submit: async (value) => { const ok = await mutate({ type: "editCircle", id: c.id, ...value }, ["Community updated", "Общността е обновена"]); if (ok)
                    setDialog(""); return ok; } }), editingRole && (editingRole.delete ? _jsx(Confirm, { title: ["Delete role?", "Да изтрия ли ролята?"], detail: editingRole.name, close: () => setEditingRole(null), busy: pending, danger: true, accept: async () => { if (await mutate({ type: "roleDelete", id: c.id, target: editingRole.id }, ["Role deleted", "Ролята е изтрита"])) setEditingRole(null); } }) : _jsx(RoleEditor, { role: editingRole.create ? null : editingRole, busy: pending, close: () => setEditingRole(null), submit: async (value) => mutate({ type: editingRole.create ? "roleCreate" : "roleEdit", id: c.id, target: editingRole.create ? undefined : editingRole.id, ...value }, ["Role saved", "Ролята е запазена"]) })), roleTarget && (() => { const person = [data.me, ...data.people].find((item) => item.id === roleTarget); return person ? _jsx(MemberRoleEditor, { person, roles: circleRoles, assigned: c.memberRoles?.[roleTarget] || [], busy: pending, close: () => setRoleTarget(null), submit: (roles) => mutate({ type: "assignMemberRoles", id: c.id, target: roleTarget, roles }, ["Member roles updated", "Ролите на члена са обновени"]) }) : null; })(), permissionTarget && (() => { const everyone = circleRoles.find((role) => role.name === "@everyone") || circleRoles[0]; return everyone ? _jsx(ChannelPermissionEditor, { circle: c, channel: permissionTarget, role: everyone, busy: pending, close: () => setPermissionTarget(null), submit: (value) => mutate({ type: "channelPermissions", id: c.id, target: permissionTarget.id, roleId: value.roleId, allow: value.allow, deny: value.deny }, ["Channel permissions saved", "Правата на канала са запазени"]) }) : null; })(), dialog === "delete-circle" && _jsx(Confirm, { title: ["Delete community?", "Да изтриеш ли общността?"], detail: ["This permanently removes the community, channels and messages.", "Това ще изтрие общността, каналите и съобщенията завинаги."], close: () => setDialog(""), busy: pending, danger: true, accept: async () => { if (await mutate({ type: "deleteCircle", id: c.id }, ["Community deleted", "Общността е изтрита"]))
                    navigate("/circles", { replace: true }); } }), dialog === "announcement" && _jsx(ContentForm, { text: true, title: ["New announcement", "Нова новина"], close: () => setDialog(""), submit: (a) => mutate({ type: "announcement", id: c.id, ...a }, ["Announcement published", "Новината е публикувана"]) }), deletingMessage && _jsx(Confirm, { title: ["Delete message?", "Да изтриеш ли съобщението?"], detail: ["The message and its reactions will be removed.", "Съобщението и реакциите към него ще бъдат премахнати."], close: () => setDeletingMessage(undefined), busy: pending, danger: true, accept: async () => { if (await mutate({ type: "deleteChannelMessage", id: c.id, target: deletingMessage.id }, ["Message deleted", "Съобщението е изтрито"]))
                    setDeletingMessage(undefined); } }), remove && (_jsx(Confirm, { title: ["Remove member?", "Да се премахне ли членът?"], detail: [
                    "The member will lose access to this circle.",
                    "Членът ще загуби достъп до този кръг.",
                ], close: () => setRemove(""), busy: pending, danger: true, accept: async () => {
                    if (await mutate({ type: "circleRemove", id: c.id, target: remove }))
                        setRemove("");
                } }))] }));
}
