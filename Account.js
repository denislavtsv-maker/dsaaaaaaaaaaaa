import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { TwoFactor, DangerZone } from "./AccountSafety.js?v=20261206-v10-cpanel-repair-1";
import { ProfileCover } from "./ProfileCover.js?v=20261206-v10-cpanel-repair-1";
import { ProfileGlowControl } from "./ProfileGlowControl.js?v=20261206-v10-cpanel-repair-1";
import { AdminTools } from "./AdminTools.js?v=20261206-v10-cpanel-repair-1";
import { SecurityCenter } from "./SecurityCenter.js?v=20261206-v10-cpanel-repair-1";
import { StickerStudio } from "./Stickers.js?v=20261206-v10-cpanel-repair-1";
import { ProfileStudio } from "./ProfileStudio.js?v=20261206-v10-cpanel-repair-1";
import { ImageCropper } from "./ImageCropper.js?v=20261206-v10-cpanel-repair-1";
import { fxClass } from "./progress.js?v=20261206-v10-cpanel-repair-1";
import { SELECTABLE_LANGS } from "./locales.js?v=20261206-v10-cpanel-repair-1";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Bell, Check, CircleHelp, Globe2, ImagePlus, LockKeyhole, LogIn, Moon, Share2, Settings as Gear, Shield, Trash2, Upload, UserRound, UserRoundPlus, UsersRound, X, } from "lucide-react";
import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router";
import { demoMode } from "./api.js?v=20261206-v10-cpanel-repair-1";
import { dictionary, statusLabels, useApp, useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";
import { all, Avatar, Confirm, Empty, IconButton, includes, media, Modal, PageHeading, SearchField, safeImageUrl, Tabs, } from "./ui.js?v=20261206-v10-cpanel-repair-1";
export function Friends() {
    const { t, data, mutate, pending } = useWorkspace();
    const [tab, setTab] = useState("all");
    const [query, setQuery] = useState("");
    const [block, setBlock] = useState();
    const filtered = data.people.filter((p) => includes(query, p.name, p.handle) &&
        (tab === "all"
            ? data.relationships[p.id] !== "blocked"
            : tab === "following"
                ? data.following.includes(p.id)
                : data.relationships[p.id] === tab));
    return (_jsxs(_Fragment, { children: [_jsx(PageHeading, { icon: UsersRound, label: ["YOUR PEOPLE", "ТВОИТЕ ХОРА"], title: dictionary.friends, detail: [
                    "Keep the people who matter on your wavelength.",
                    "Дръж важните за теб хора на твоята честота.",
                ] }), _jsxs("div", { className: "toolstrip", children: [_jsx(Tabs, { options: [
                            all,
                            ["friend", ["Friends", "Приятели"]],
                            ["incoming", ["Requests", "Покани"]],
                            ["sent", ["Sent", "Изпратени"]],
                            ["following", ["Following", "Последвани"]],
                            ["blocked", ["Blocked", "Блокирани"]],
                        ], value: tab, onChange: setTab }), _jsx(SearchField, { value: query, onChange: setQuery })] }), _jsx("div", { className: "card-grid", children: filtered.map((p) => {
                    const status = data.relationships[p.id];
                    return (_jsxs("article", { className: "panel padded feature-card", children: [_jsxs(Link, { className: "person-row", to: `/profile/${p.id}`, children: [_jsx(Avatar, { person: p, size: 48, status: true }), _jsxs("span", { children: [_jsx("strong", { children: p.name }), _jsxs("small", { children: ["@", p.handle] })] })] }), _jsx("p", { children: p.bio ? t(p.bio) : t(statusLabels[p.presence]) }), _jsxs("div", { className: "inline-form wrap", children: [status === "incoming" ? (_jsxs(_Fragment, { children: [_jsxs("button", { className: "button primary small", disabled: pending, onClick: () => void mutate({ type: "relationship", id: p.id, target: "friend" }, [
                                                    "Request accepted",
                                                    "Поканата е приета",
                                                ]), children: [_jsx(Check, { size: 16 }), t("Accept", "Приеми")] }), _jsx(IconButton, { icon: X, label: t("Reject", "Откажи"), disabled: pending, onClick: () => void mutate({ type: "relationship", id: p.id }, [
                                                    "Request rejected",
                                                    "Поканата е отхвърлена",
                                                ]) })] })) : status ? (_jsx("button", { className: "button secondary small", disabled: pending, onClick: () => void mutate({ type: "relationship", id: p.id }, [
                                            "Connection updated",
                                            "Връзката е обновена",
                                        ]), children: status === "friend"
                                            ? t("Remove friend", "Премахни приятел")
                                            : status === "blocked"
                                                ? t("Unblock", "Отблокирай")
                                                : t("Cancel request", "Отмени покана") })) : (_jsxs("button", { className: "button primary small", disabled: pending, onClick: () => void mutate({ type: "relationship", id: p.id, target: "sent" }, [
                                            "Request sent",
                                            "Поканата е изпратена",
                                        ]), children: [_jsx(UserRoundPlus, { size: 16 }), t("Add friend", "Добави приятел")] })), status !== "blocked" && (_jsx("button", { className: "button secondary small", disabled: pending, "aria-pressed": !!data.security?.muted?.includes(p.id), onClick: () => void mutate({ type: "muteUser", id: p.id }, data.security?.muted?.includes(p.id)
                                            ? ["Unmuted", "Заглушаването е премахнато"]
                                            : ["Muted", "Заглушен"]), children: data.security?.muted?.includes(p.id) ? t("Unmute", "Включи") : t("Mute", "Заглуши") })), status !== "blocked" && (_jsx("button", { className: "button secondary small", onClick: () => setBlock(p), children: t("Block", "Блокирай") }))] })] }, p.id));
                }) }), !filtered.length && (_jsx(Empty, { title: ["No people in this view", "Няма хора в този изглед"], icon: UsersRound })), " ", block && (_jsx(Confirm, { title: ["Block this user?", "Да блокираш ли този потребител?"], detail: block.name, busy: pending, danger: true, close: () => setBlock(undefined), accept: async () => {
                    if (await mutate({ type: "relationship", id: block.id, target: "blocked" }, [
                        "User blocked",
                        "Потребителят е блокиран",
                    ]))
                        setBlock(undefined);
                } }))] }));
}
export function Profile() {
    const { personId } = useParams();
    const { data, t, mutate, pending } = useWorkspace();
    const nav = useNavigate();
    const [edit, setEdit] = useState(false);
    const own = !personId || personId === data.me.id;
    const p = own ? data.me : data.people.find((person) => person.id === personId);
    if (!p) return _jsx(Empty, { title: ["Profile not available", "Профилът е недостъпен"], icon: UserRound });
    const canMessage = data.relationships[p.id] !== "blocked";
    const earned = own ? (data.achievements?.badges || []).filter((badge) => badge.earned) : [];
    const progress = own ? (data.me.progress || { xp: 0, level: 1, floor: 0, next: 50 }) : null;
    const progressPct = progress ? Math.max(0, Math.min(100, Math.round(((progress.xp - progress.floor) / Math.max(1, progress.next - progress.floor)) * 100))) : 0;
    return _jsxs("div", { className: "profile-view", children: [
        _jsx(PageHeading, { label: own ? ["YOUR PROFILE", "ТВОЯТ ПРОФИЛ"] : ["PUBLIC PROFILE", "ПУБЛИЧЕН ПРОФИЛ"], title: own ? ["Your profile", "Твоят профил"] : ["Public profile", "Публичен профил"], detail: own ? ["Your identity, presence and progress in one place.", "Самоличността, присъствието и напредъкът ти на едно място."] : ["A clear look at this AUREON member.", "Подреден профил с най-важното за този член на AUREON."], icon: UserRound }),
        _jsxs("article", { className: "profile-card panel", style: { "--profile-glow": p.glowColor || "#8b7bff" }, children: [
            _jsx(ProfileCover, { person: p, className: "profile-cover", loading: "eager" }),
            _jsxs("div", { className: "profile-card-body", children: [
                _jsxs("div", { className: "profile-identity-row", children: [
                    _jsx("div", { className: "profile-avatar-wrap", children: _jsx(Avatar, { person: p, size: 88, frame: own ? (data.me.avatarFrame || data.me.equipped) : p.avatarFrame, status: true }) }),
                    _jsxs("div", { className: "profile-identity-copy", children: [
                        _jsx("h2", { className: fxClass(p.fx), children: p.name }),
                        _jsxs("div", { className: "profile-handle-line", children: [_jsx("span", { children: `@${p.handle}` }), _jsx("i", { "aria-hidden": "true" }), _jsx("span", { children: t(statusLabels[p.presence]) })] }),
                        p.status && _jsx("span", { className: "profile-status-pill", children: p.status })
                    ] }),
                    _jsx("div", { className: "profile-actions", children: _jsxs(_Fragment, { children: [own
                        ? _jsx("button", { className: "button primary", onClick: () => setEdit(true), children: t("Edit profile", "Редактирай профила") })
                        : _jsxs(_Fragment, { children: [
                            _jsx("button", { className: "button secondary", disabled: pending || !canMessage, onClick: () => void mutate({ type: "follow", id: p.id }, ["Following updated", "Следването е обновено"]), children: data.following.includes(p.id) ? t("Following", "Следваш") : t("Follow", "Последвай") }),
                            _jsx("button", { className: "button primary", disabled: pending || !canMessage, onClick: async () => {
                                const existing = data.conversations.find((conversation) => conversation.people.length === 2 && conversation.people.includes(p.id));
                                if (existing) nav(`/messages/${existing.id}`);
                                else if (await mutate({ type: "conversation", users: [p.id] })) nav("/messages");
                            }, children: t("Message", "Съобщение") })
                        ] }),
                        _jsx(ProfileShareButton, { person: p, t })
                    ] }) })
                ] }),
                _jsxs("section", { className: "profile-about", children: [
                    _jsxs("div", { className: "profile-section-title", children: [_jsx("span", { className: "profile-section-kicker", children: t("ABOUT", "ЗА МЕН") }), own && _jsx("span", { className: "profile-about-counter", children: `${(p.bio || "").length}/300` })] }),
                    _jsx("p", { children: p.bio ? t(p.bio) : t(own ? "Add a short bio to introduce yourself." : "No biography added yet.", own ? "Добави кратка биография, за да се представиш." : "Няма добавена биография.") }),
                    own && _jsx(Link, { className: "profile-following-link", to: "/friends", children: [_jsx(UsersRound, { size: 15 }), `${data.following.length} ${t("following", "последвани")}`, _jsx(ArrowRight, { size: 14 })] })
                ] })
            ] })
        ] }),
        own && _jsxs("div", { className: "profile-insights-grid", children: [
            _jsxs("section", { className: "profile-insight panel", children: [
                _jsxs("header", { className: "profile-insight-head", children: [_jsxs("div", { children: [_jsx("span", { className: "profile-section-kicker", children: "AUREON / PROGRESS" }), _jsx("h3", { children: t("Your progress", "Твоят напредък") })] }), _jsx("span", { className: "profile-level-pill", children: `${t("Level", "Ниво")} ${progress.level}` })] }),
                _jsxs("div", { className: "profile-xp-line", children: [_jsx("strong", { children: `${progress.xp} XP` }), _jsx("span", { children: `${progress.next} XP` })] }),
                _jsx("div", { className: "profile-progress-track", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": progressPct, children: _jsx("i", { style: { width: `${progressPct}%` } }) }),
                _jsx("p", { className: "profile-insight-note", children: t("Earn progress through real activity across AUREON.", "Натрупвай напредък чрез реална активност в AUREON.") })
            ] }),
            _jsxs("section", { className: "profile-insight panel", children: [
                _jsxs("header", { className: "profile-insight-head", children: [_jsxs("div", { children: [_jsx("span", { className: "profile-section-kicker", children: "AUREON / COLLECTION" }), _jsx("h3", { children: t("Earned badges", "Спечелени значки") })] }), _jsx("span", { className: "profile-badge-count", children: `${earned.length}/${data.achievements.badges.length}` })] }),
                earned.length ? _jsx("div", { className: "profile-earned-badges", children: earned.slice(0, 4).map((badge) => _jsx("span", { className: `profile-earned-badge rarity-${badge.rarity}`, title: t(badge.description), children: t(badge.title) }, badge.id)) }) : _jsx("p", { className: "profile-insight-note", children: t("Your first achievement will appear here when you earn it.", "Първото ти постижение ще се появи тук, когато го спечелиш.") })
            ] })
        ] }),
        edit && _jsx(EditProfile, { close: () => setEdit(false) })
    ] });
}
function ProfileShareButton({ person, t }) {
    const [feedback, setFeedback] = useState("");
    const share = async () => {
        const url = new URL(`/profile/${encodeURIComponent(person.id)}`, window.location.origin).href;
        const payload = {
            title: `${person.name} — AUREON`,
            text: t([`View ${person.name}'s profile on AUREON.`, `Виж профила на ${person.name} в AUREON.`]),
            url,
        };
        if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
            try {
                await navigator.share(payload);
                setFeedback(t(["Profile shared.", "Профилът е споделен."]));
                return;
            } catch (error) {
                if (error?.name === "AbortError") return;
                // Share sheets may be unavailable in desktop/insecure contexts; use copy fallback.
            }
        }
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(url);
            } else {
                const field = document.createElement("textarea");
                field.value = url;
                field.setAttribute("readonly", "");
                field.style.position = "fixed";
                field.style.opacity = "0";
                field.style.pointerEvents = "none";
                document.body.appendChild(field);
                field.select();
                const copied = document.execCommand("copy");
                field.remove();
                if (!copied) throw new Error("clipboard_unavailable");
            }
            setFeedback(t(["Profile link copied.", "Линкът към профила е копиран."]));
        } catch {
            setFeedback(t(["Could not copy the profile link. Open the profile URL from the address bar.", "Линкът не можа да се копира. Използвай адреса на профила от браузъра."]));
        }
    };
    return _jsxs("div", { className: "profile-share-action", children: [
        _jsxs("button", { type: "button", className: "button secondary profile-share-button", onClick: () => void share(), children: [_jsx(Share2, { size: 16 }), t("Share profile", "Сподели профил")] }),
        feedback && _jsx("small", { className: "profile-share-feedback", role: "status", children: feedback })
    ] });
}

function EditProfile({ close }) {
    const { t, data, mutate, pending, attach } = useWorkspace();
    const p = data.me;
    const [fields, setFields] = useState({
        name: p.name,
        bio: p.bio ? t(p.bio) : "",
        status: p.status || "",
        avatar: p.avatar || "",
        banner: p.banner || "",
    });
    const [uploading, setUploading] = useState("");
    const [uploadError, setUploadError] = useState("");
    const [previewUrls, setPreviewUrls] = useState({ avatar: "", banner: "" });
    const [crop, setCrop] = useState(null);
    const avatarInput = useRef(null);
    const bannerInput = useRef(null);
    useEffect(() => () => {
        Object.values(previewUrls).forEach((url) => {
            if (url)
                URL.revokeObjectURL(url);
        });
    }, [previewUrls]);
    const maxBytes = demoMode ? 1024 * 1024 : 5 * 1024 * 1024;
    const acceptedTypes = ["image/png", "image/jpeg", "image/webp", "image/gif"];
    const imageFields = [
        {
            key: "avatar",
            label: ["Profile image", "Снимка на профила"],
            help: ["A square crop works best.", "Квадратното изрязване изглежда най-добре."],
            input: avatarInput,
        },
        {
            key: "banner",
            label: ["Profile banner", "Банер на профила"],
            help: ["A wide image works best.", "Широкото изображение изглежда най-добре."],
            input: bannerInput,
        },
    ];
    function selectImage(key, file) {
        if (!file) return;
        setUploadError("");
        if (!acceptedTypes.includes(file.type)) {
            setUploadError(t("Choose a PNG, JPEG, WebP, or GIF image.", "Избери изображение PNG, JPEG, WebP или GIF."));
            return;
        }
        if (file.size > maxBytes) {
            setUploadError(t(`This image is too large. Choose one under ${demoMode ? "1 MB" : "5 MB"}.`, `Изображението е твърде голямо. Избери файл под ${demoMode ? "1 MB" : "5 MB"}.`));
            return;
        }
        // Preserve animated GIFs as-is; canvas cropping would flatten their animation.
        if (file.type === "image/gif") {
            void uploadCropped(key, file);
            return;
        }
        setCrop({ key, file });
    }
    async function uploadCropped(key, file) {
        setCrop(null);
        setUploadError("");
        setPreviewUrls((current) => ({ ...current, [key]: URL.createObjectURL(file) }));
        setUploading(key);
        try {
            const attachment = await attach(file);
            if (!attachment || !safeImageUrl(attachment.url)) {
                setPreviewUrls((current) => ({ ...current, [key]: "" }));
                setUploadError(t("Upload failed. Check the API health page and hosting PHP error log.", "Качването не успя. Провери API health check и PHP error log в хостинга."));
                return;
            }
            setFields((current) => ({ ...current, [key]: attachment.url }));
            setPreviewUrls((current) => ({ ...current, [key]: "" }));
        } catch (uploadFailure) {
            setPreviewUrls((current) => ({ ...current, [key]: "" }));
            setUploadError(t("Upload failed. Check the API health page and hosting PHP error log.", "Качването не успя. Провери API health check и PHP error log в хостинга."));
            console.error("[AUREON] Profile image upload failed:", uploadFailure?.message || uploadFailure);
        } finally {
            setUploading("");
        }
    }

    return (_jsx(Modal, { title: ["Edit profile", "Редактирай профила"], onClose: close, children: _jsxs("form", { className: "stack", onSubmit: async (e) => {
                e.preventDefault();
                const imageUrlsAreSafe = [fields.avatar, fields.banner].every((url) => !url.trim() || !!safeImageUrl(url.trim()));
                if (!imageUrlsAreSafe) {
                    setUploadError(t("Use a secure HTTPS URL or choose an image file.", "Използвай защитен HTTPS адрес или избери файл."));
                    return;
                }
                const submitted = {
                    ...fields,
                    name: fields.name.trim(),
                    bio: fields.bio.trim(),
                    status: fields.status.trim(),
                    avatar: fields.avatar.trim(),
                    banner: fields.banner.trim(),
                };
                if (submitted.name.length >= 2 &&
                    (await mutate({ type: "profile", fields: submitted }, ["Profile updated", "Профилът е обновен"])))
                    close();
            }, children: [crop && _jsx(ImageCropper, { file: crop.file, aspect: crop.key === "avatar" ? 1 : 16 / 5, outputWidth: crop.key === "avatar" ? 512 : 1600, name: crop.key, t, onCancel: () => setCrop(null), onConfirm: (cropped) => void uploadCropped(crop.key, cropped) }), _jsxs("label", { children: [t("Display name", "Показвано име"), _jsx("input", { required: true, minLength: 2, maxLength: 60, value: fields.name, onChange: (e) => setFields({ ...fields, name: e.target.value }) })] }), _jsxs("label", { children: [t("Biography", "Биография"), _jsx("textarea", { rows: 3, maxLength: 300, value: fields.bio, onChange: (e) => setFields({ ...fields, bio: e.target.value }) })] }), _jsxs("label", { children: [t("Status message", "Статус"), _jsx("input", { maxLength: 100, value: fields.status, onChange: (e) => setFields({ ...fields, status: e.target.value }) })] }), imageFields.map(({ key, label, help, input }) => (_jsxs("section", { className: `profile-image-editor profile-image-${key}`, children: [_jsxs("div", { className: "profile-image-copy", children: [_jsx("strong", { children: t(label) }), _jsx("small", { children: t(help) })] }), _jsx("div", { className: "profile-image-preview", children: (previewUrls[key] || (fields[key] && safeImageUrl(fields[key]))) ? (_jsx("img", { src: previewUrls[key] || fields[key], alt: t(key === "avatar" ? ["Avatar preview", "Преглед на аватар"] : ["Banner preview", "Преглед на банер"]) })) : (_jsxs("span", { className: "profile-image-placeholder", children: [_jsx(ImagePlus, { size: 21 }), t("No image selected", "Няма избрано изображение")] })) }), _jsx("input", { ref: input, className: "visually-hidden", type: "file", accept: acceptedTypes.join(","), "aria-label": t(key === "avatar" ? ["Choose profile image", "Избери снимка на профила"] : ["Choose profile banner", "Избери банер на профила"]), onChange: (e) => {
                                void selectImage(key, e.currentTarget.files?.[0]);
                                e.currentTarget.value = "";
                            } }), _jsxs("div", { className: "profile-image-actions", children: [_jsxs("button", { type: "button", className: "button secondary small", disabled: !!uploading || pending, onClick: () => input.current?.click(), children: [_jsx(Upload, { size: 15 }), t(fields[key] ? ["Replace image", "Замени изображението"] : ["Choose image", "Избери изображение"])] }), fields[key] && (_jsxs("button", { type: "button", className: "button secondary small", disabled: !!uploading || pending, onClick: () => {
                                        setFields((current) => ({ ...current, [key]: "" }));
                                        setPreviewUrls((current) => ({ ...current, [key]: "" }));
                                    }, children: [_jsx(Trash2, { size: 15 }), t("Remove", "Премахни")] })), uploading === key && (_jsxs("span", { className: "profile-upload-state", role: "status", children: [_jsx("span", { className: "spinner" }), t("Uploading image…", "Качване на изображението…")] }))] }), _jsxs("label", { className: "profile-image-url", children: [t("Or use a secure HTTPS image URL", "Или използвай защитен HTTPS адрес"), _jsx("input", { type: "url", maxLength: 1000, pattern: "https://.+", value: fields[key] && !fields[key].startsWith("data:") && !fields[key].startsWith("/api/v1/uploads/") ? fields[key] : "", placeholder: "https://", onChange: (e) => setFields((current) => ({ ...current, [key]: e.target.value })) })] })] }, key))), uploadError && _jsx("p", { className: "profile-upload-error", role: "alert", children: uploadError }), _jsxs("div", { className: "profile-edit-actions", children: [_jsx("button", { type: "button", className: "button secondary", disabled: pending || !!uploading, onClick: close, children: t("Cancel", "Отказ") }), _jsx("button", { className: "button primary", disabled: pending || !!uploading || fields.name.trim().length < 2, children: pending ? t("Saving…", "Запазване…") : t("Save changes", "Запази промените") })] })] }) }));
}
export function Settings() {
    const { t, data, mutate, pending, lang } = useWorkspace();
    const p = data.me.preferences;
    const [category, setCategory] = useState("profile");
    const settingsCategories = [
        ["profile", UserRound, ["Profile", "Профил"], ["Profile appearance and progression", "Външен вид и напредък"]],
        ["appearance", Globe2, ["Appearance & language", "Външен вид и език"], ["Theme and interface language", "Тема и език на интерфейса"]],
        ["notifications", Bell, ["Notifications", "Известия"], ["Choose how AUREON reaches you", "Избери как AUREON да те уведомява"]],
        ["privacy", LockKeyhole, ["Privacy", "Поверителност"], ["Control your visibility", "Управлявай видимостта си"]],
        ["security", Shield, ["Security", "Сигурност"], ["Sessions, password and account safety", "Сесии, парола и защита на акаунта"]],
        ["personalization", ImagePlus, ["Personalization", "Персонализация"], ["Stickers and profile details", "Стикери и профилни детайли"]],
    ];
    const categoryTitle = settingsCategories.find(([key]) => key === category)?.[2] ?? ["Settings", "Настройки"];
    return _jsxs("section", { className: "settings-page", children: [
        _jsx(PageHeading, { label: ["CONTROL CENTER", "КОНТРОЛЕН ЦЕНТЪР"], icon: Gear, title: dictionary.settings, detail: ["A clear place for the settings that shape your AUREON experience.", "Подредено място за настройките, които определят изживяването ти в AUREON."] }),
        _jsxs("div", { className: "settings-layout", children: [
            _jsxs("nav", { className: "settings-category-rail", "aria-label": t("Settings categories", "Категории настройки"), children: settingsCategories.map(([key, Icon, label, detail]) => _jsxs("button", { type: "button", className: `settings-category-button ${category === key ? "active" : ""}`, "aria-current": category === key ? "page" : undefined, onClick: () => setCategory(key), children: [_jsx("span", { className: "settings-category-icon", children: _jsx(Icon, { size: 17 }) }), _jsxs("span", { className: "settings-category-copy", children: [_jsx("strong", { children: t(label) }), _jsx("small", { children: t(detail) })] }), _jsx(ArrowRight, { size: 15, className: "settings-category-arrow" })] }, key)) }),
            _jsxs("div", { className: "settings-category-content", children: [
                _jsxs("header", { className: "settings-content-heading", children: [_jsx("div", { children: [_jsx("span", { className: "eyebrow", children: t(["ACCOUNT CONTROL", "УПРАВЛЕНИЕ НА АКАУНТА"]) }), _jsx("h2", { children: t(categoryTitle) })] }), _jsx("span", { className: "settings-saved-state", children: t(["Changes save to your account", "Промените се запазват в акаунта ти"]) })] }),
                category === "profile" && _jsxs(_Fragment, { children: [
                    _jsxs("section", { className: "settings-identity-preview panel", children: [
                        _jsx(ProfileCover, { person: data.me, className: "profile-cover settings-identity-cover", label: t(["YOUR PROFILE", "ТВОЯТ ПРОФИЛ"]), loading: "eager" }),
                        _jsxs("div", { className: "settings-identity-content", children: [_jsx("span", { className: "settings-avatar-frame", children: _jsx(Avatar, { person: data.me, size: 52, status: true, frame: data.me.avatarFrame || data.me.equipped }) }), _jsxs("div", { className: "settings-identity-copy", children: [_jsx("strong", { className: fxClass(data.me.fx), "data-effect-preview": "profile-name", children: data.me.name }), _jsxs("small", { children: ["@", data.me.handle, " · ", t("Profile visibility and appearance", "Видимост и външен вид на профила")] })] }), _jsx(Link, { className: "button secondary small settings-profile-link", to: "/profile", children: [_jsx(UserRound, { size: 15 }), t("Edit profile", "Редактирай профила")] })] })
                    ] }),
                    _jsx(ProfileGlowControl, {}),
                    _jsx(ProfileStudio, {})
                ] }),
                category === "appearance" && _jsxs("div", { className: "settings-preference-grid", children: [
                    _jsxs("label", { className: "setting settings-preference-card", children: [_jsxs("span", { children: [_jsx(Globe2, { size: 19 }), _jsxs("span", { children: [_jsx("strong", { children: t("Language", "Език") }), _jsx("small", { children: t("Choose the language used across AUREON", "Избери езика на целия AUREON") })] })] }), _jsx("select", { value: lang, disabled: pending, onChange: (e) => void mutate({ type: "preferences", prefs: { language: e.target.value } }, ["Language updated", "Езикът е обновен"]), children: SELECTABLE_LANGS.map(([c, n]) => _jsx("option", { value: c, lang: c, children: n }, c)) })] }),
                    _jsxs("label", { className: "setting settings-preference-card", children: [_jsxs("span", { children: [_jsx(Moon, { size: 19 }), _jsxs("span", { children: [_jsx("strong", { children: t("Appearance", "Тема") }), _jsx("small", { children: t("Light is the default; dark remains available", "Светлата е началната тема; тъмната остава достъпна") })] })] }), _jsx("select", { value: p.theme || "light", disabled: pending, onChange: (e) => void mutate({ type: "preferences", prefs: { theme: e.target.value } }, ["Appearance updated", "Темата е обновена"]), children: [_jsx("option", { value: "light", children: t("Light", "Светла") }), _jsx("option", { value: "dark", children: t("Dark", "Тъмна") })] })] })
                ] }),
                category === "notifications" && _jsxs("div", { className: "settings-preference-grid", children: [
                    _jsxs("label", { className: "setting settings-preference-card", children: [_jsxs("span", { children: [_jsx(Bell, { size: 19 }), _jsxs("span", { children: [_jsx("strong", { children: t("Receive notifications", "Получавай известия") }), _jsx("small", { children: t("Allow activity and message notifications", "Разреши известия за активност и съобщения") })] })] }), _jsx("input", { type: "checkbox", checked: !!p.notifications, disabled: pending, onChange: (e) => void mutate({ type: "preferences", prefs: { notifications: e.target.checked } }) })] })
                ] }),
                category === "privacy" && _jsxs("div", { className: "settings-preference-grid", children: [
                    _jsxs("label", { className: "setting settings-preference-card", children: [_jsxs("span", { children: [_jsx(LockKeyhole, { size: 19 }), _jsxs("span", { children: [_jsx("strong", { children: t("Private profile", "Частен профил") }), _jsx("small", { children: t("Limit profile details to approved connections", "Ограничи профилните данни до одобрени връзки") })] })] }), _jsx("input", { type: "checkbox", checked: !!p.privateProfile, disabled: pending, onChange: (e) => void mutate({ type: "preferences", prefs: { privateProfile: e.target.checked } }) })] })
                ] }),
                category === "security" && _jsxs("div", { className: "settings-security-stack", children: [_jsx(SecurityCenter, {}), _jsx(TwoFactor, {}), _jsx(DangerZone, {})] }),
                category === "personalization" && _jsxs("div", { className: "settings-personalization-stack", children: [_jsx(StickerStudio, {}), _jsx("div", { className: "settings-note panel", children: t(["Your profile avatar and cover are managed from Edit profile.", "Аватарът и корицата се управляват от „Редактирай профила“."]) })] })
            ] })
        ] })
    ] });
}

export function Notifications() {
    const { t, data, mutate, pending } = useWorkspace();
    const nav = useNavigate();
    const [tab, setTab] = useState("all");
    const filtered = data.notices.filter((n) => tab === "all" || !n.read);
    return (_jsxs(_Fragment, { children: [_jsx(PageHeading, { icon: Bell, label: ["SIGNAL CENTER", "ЦЕНТЪР ЗА СИГНАЛИ"], title: dictionary.notifications, detail: [
                    "Messages, invitations, and everything worth catching up on.",
                    "Съобщения, покани и всичко важно за наваксване.",
                ], action: _jsxs("button", { className: "button secondary", disabled: pending || !data.notices.some((n) => !n.read), onClick: () => void mutate({ type: "noticeAll" }, [
                        "Notifications marked as read",
                        "Известията са отбелязани като прочетени",
                    ]), children: [_jsx(Check, { size: 17 }), t("Mark all read", "Прочети всички")] }) }), _jsx(Tabs, { options: [all, ["unread", ["Unread", "Непрочетени"]]], value: tab, onChange: setTab }), _jsxs("div", { className: "panel activity-list", children: [filtered.map((n) => (_jsxs("button", { className: "activity-row", disabled: pending, onClick: async () => {
                            if (n.read || (await mutate({ type: "notice", id: n.id })))
                                nav(n.href);
                        }, children: [_jsx("span", { className: "activity-icon tone-lime", children: _jsx(Bell, { size: 17 }) }), _jsxs("span", { children: [_jsx("strong", { children: t(n.title) }), _jsx("small", { children: t(n.detail) })] }), _jsx("time", { children: t(n.time) }), n.read ? _jsx(ArrowRight, { size: 16 }) : _jsx("i", { className: "unread-dot" })] }, n.id))), !filtered.length && (_jsx(Empty, { title: ["You’re all caught up", "Всичко е прочетено"], icon: Bell }))] })] }));
}
export function AuthPage({ register = false }) {
    const { t, data, auth, pending } = useApp();
    const nav = useNavigate();
    const location = useLocation();
    const [fields, setFields] = useState({ name: "", handle: "", email: "", password: "", code: "" });
    const from = location.state?.from;
    const dest = typeof from === "string" && /^\/(?!\/)/.test(from) ? from : "/";
    if (data && !demoMode)
        return _jsx(Navigate, { to: dest, replace: true });
    return (_jsxs("div", { className: "auth-layout", children: [_jsx("div", { className: "auth-art", style: { backgroundImage: `url(${media("kai")})` } }), _jsxs("section", { className: "panel padded auth-card", children: [_jsx(PageHeading, { label: ["SECURE ACCESS", "СИГУРЕН ДОСТЪП"], title: register ? dictionary.register : dictionary.login, detail: register
                            ? ["Find your place on the network.", "Намери мястото си в мрежата."]
                            : ["Pick up where you left off.", "Продължи оттам, откъдето спря."], icon: LogIn }), demoMode && (_jsxs("div", { className: "inline-notice", children: [t("This is a local demo. Do not enter real account credentials.", "Това е локално демо. Не въвеждай реални данни за вход."), " ", _jsx(Link, { className: "text-link", to: "/", children: t("Return to demo", "Обратно към демото") })] })), _jsxs("form", { className: "stack", onSubmit: async (e) => {
                            e.preventDefault();
                            if (await auth(register ? "register" : "login", fields))
                                nav(dest, { replace: true });
                        }, children: [register && (_jsxs(_Fragment, { children: [_jsxs("label", { children: [t("Display name", "Показвано име"), _jsx("input", { required: true, minLength: 2, maxLength: 60, autoComplete: "name", value: fields.name, onChange: (e) => setFields({ ...fields, name: e.target.value }) })] }), _jsxs("label", { children: [t("Username (letters, digits, underscores)", "Потребителско име (букви, цифри, долни черти)"), _jsx("input", { required: true, pattern: "[A-Za-z0-9_]{3,24}", autoComplete: "username", value: fields.handle, onChange: (e) => setFields({ ...fields, handle: e.target.value }) })] })] })), _jsxs("label", { children: [t("Email", "Имейл"), _jsx("input", { type: "email", required: true, autoComplete: "email", maxLength: 254, value: fields.email, onChange: (e) => setFields({ ...fields, email: e.target.value }) })] }), _jsxs("label", { children: [t("Password", "Парола"), register && (_jsx("small", { children: t("Use at least 12 characters.", "Използвай поне 12 знака.") })), _jsx("input", { type: "password", required: true, minLength: register ? 12 : 1, maxLength: 128, autoComplete: register ? "new-password" : "current-password", value: fields.password, onChange: (e) => setFields({ ...fields, password: e.target.value }) })] }), !register && (_jsxs("label", { children: [t("Authentication code (only if 2FA is on)", "Код за автентикация (само при включена 2FA)"), _jsx("input", { inputMode: "numeric", maxLength: 14, autoComplete: "one-time-code", value: fields.code, onChange: (e) => setFields({ ...fields, code: e.target.value }) })] })), _jsxs("button", { className: "button primary", disabled: pending || demoMode, children: [t(register ? dictionary.register : dictionary.login), _jsx(ArrowRight, { size: 17 })] })] }), !register && (_jsx(Link, { className: "text-link", to: "/recover", children: t("Forgot password?", "Забравена парола?") })), _jsx(Link, { className: "text-link", to: register ? "/login" : "/register", children: t(register ? dictionary.login : dictionary.register) })] })] }));
}
const faq = [
    {
        q: ["What is AUREON Eclipse?", "Какво е AUREON Eclipse?"],
        a: [
            "Eclipse is an identity upgrade with exclusive cosmetics. Diamonds in demo mode have no real value.",
            "Eclipse е надграждане на идентичността с ексклузивен външен вид. Демо диамантите нямат реална стойност.",
        ],
    },
    {
        q: ["Do rooms support voice or video?", "Поддържат ли стаите глас и видео?"],
        a: [
            "Room membership and voice/video are separate. Media is unavailable until WebRTC signaling and media services are connected.",
            "Членството в стаи и гласът/видеото са отделни. Медията не е достъпна, докато не се свържат WebRTC сигнализация и медийни услуги.",
        ],
    },
    {
        q: ["Where is my data stored?", "Къде са данните ми?"],
        a: [
            "Demo data stays in this browser. In API mode, supported features use the hosting server and its database.",
            "Демо данните остават в браузъра. Поддържаните функции в API режим използват хостинг сървъра и базата му данни.",
        ],
    },
    {
        q: ["How can I report content?", "Как да докладвам съдържание?"],
        a: [
            "Use Report on a Pulse post and include a clear reason. Moderators can review reports in Administration.",
            "Използвай „Докладвай“ на публикация в Pulse и посочи ясна причина. Модераторите преглеждат сигналите в „Администрация“.",
        ],
    },
];
export function Help() {
    const { t } = useApp();
    const [query, setQuery] = useState("");
    const matches = faq.filter((f) => includes(query, t(f.q), t(f.a)));
    return (_jsxs(_Fragment, { children: [_jsx(PageHeading, { icon: CircleHelp, label: ["AUREON GUIDE", "РЪКОВОДСТВО НА AUREON"], title: dictionary.help, detail: [
                    "Find answers and learn how your network works.",
                    "Намери отговори и научи как работи твоята мрежа.",
                ] }), _jsxs("div", { className: "settings-panel stack", children: [_jsx(SearchField, { value: query, onChange: setQuery }), matches.map((f) => (_jsxs("details", { className: "panel padded faq", children: [_jsx("summary", { children: t(f.q) }), _jsx("p", { children: t(f.a) })] }, t(f.q)))), !matches.length && _jsx(Empty, { title: ["No matching answers", "Няма съвпадащи отговори"] })] })] }));
}
export function Admin() {
    const { t, data, mutate, pending } = useWorkspace();
    const [tab, setTab] = useState("overview");
    const [confirm, setConfirm] = useState();
    return (_jsxs(_Fragment, { children: [_jsx(PageHeading, { icon: Shield, label: ["RESTRICTED / CONTROL", "ОГРАНИЧЕНО / КОНТРОЛ"], title: dictionary.admin, detail: [
                    "Review reports and manage trust across the network.",
                    "Прегледай сигнали и управлявай доверието в мрежата.",
                ] }), _jsx(Tabs, { options: [
                    ["overview", ["Overview", "Преглед"]],
                    ["users", ["Users", "Потребители"]],
                    ["circles", dictionary.circles],
                    ["reports", ["Reports", "Сигнали"]],
                    ["audit", ["Audit log", "Журнал"]],
                    ["tools", ["Tools", "Инструменти"]],
                    ["config", ["Configuration", "Конфигурация"]],
                ], value: tab, onChange: setTab }), tab === "overview" && (_jsx("div", { className: "card-grid", children: [
                    [data.people.length, ["Visible profiles", "Видими профили"]],
                    [data.circles.length, dictionary.circles],
                    [data.reports.filter((r) => !r.resolved).length, ["Open reports", "Отворени сигнали"]],
                ].map(([n, l]) => (_jsxs("article", { className: "panel padded feature-card", children: [_jsx("h2", { className: "stat", children: String(n) }), _jsx("p", { children: t(l) })] }, String(l)))) })), tab === "users" && (_jsx("div", { className: "panel padded stack", children: data.people.map((p) => (_jsxs("div", { className: "person-row", children: [_jsxs(Link, { to: `/profile/${p.id}`, children: [_jsx(Avatar, { person: p }), p.name] }), _jsx("button", { className: "button secondary small", onClick: () => setConfirm({ id: p.id, type: "restrict", label: p.name }), children: data.restricted.includes(p.id)
                                ? t("Restore access", "Възстанови достъпа")
                                : t("Suspend account", "Спри профила") })] }, p.id))) })), tab === "circles" && (_jsx("div", { className: "panel padded stack", children: data.circles.map((c) => (_jsxs(Link, { to: `/circles/${c.id}`, className: "topic", children: [c.name, _jsx(ArrowRight, { size: 15 })] }, c.id))) })), tab === "reports" && (_jsxs("div", { className: "stack", children: [data.reports.map((r) => (_jsxs("article", { className: "panel padded feature-card", children: [_jsx("h2", { children: r.reason }), _jsxs("p", { children: [t("Reference", "Препратка"), ": ", r.target] }), r.resolved ? (_jsx("span", { className: "chip", children: t("Resolved", "Разрешен") })) : (_jsx("button", { className: "button secondary small", onClick: () => setConfirm({ id: r.id, type: "resolveReport", label: r.reason }), children: t("Resolve", "Разреши") }))] }, r.id))), !data.reports.length && _jsx(Empty, { title: ["No reports", "Няма сигнали"] })] })), tab === "audit" && (_jsxs("div", { className: "panel padded stack", children: [data.audit.map((a) => (_jsxs("div", { className: "topic", children: [a.action === "resolveReport"
                                ? t("Report resolved", "Разрешен сигнал")
                                : t("Account access updated", "Променен достъп"), _jsx("code", { children: a.target })] }, a.id))), !data.audit.length && _jsx(Empty, { title: ["No audit entries", "Няма записи в журнала"] })] })), tab === "tools" && _jsx(AdminTools, {}), tab === "config" && (_jsx("div", { className: "panel padded inline-notice", children: demoMode
                    ? t("Local demo. Provider credentials and system configuration are server-only.", "Локално демо. Ключовете и конфигурацията се управляват само на сървъра.")
                    : t("Configure providers and operational settings in the private PHP configuration file.", "Настрой доставчиците и операционните настройки в частния PHP конфигурационен файл.") })), confirm && (_jsx(Confirm, { title: ["Apply moderation action?", "Да приложиш ли модерацията?"], detail: confirm.label, close: () => setConfirm(undefined), busy: pending, danger: confirm.type === "restrict", accept: async () => {
                    if (await mutate({ type: confirm.type, id: confirm.id }, [
                        "Moderation action saved",
                        "Модерацията е запазена",
                    ]))
                        setConfirm(undefined);
                } }))] }));
}
