export const emojiRe = /^(?:[\u{00A9}\u{00AE}\u{203C}\u{2049}\u{2122}\u{2139}\u{2194}-\u{2199}\u{21A9}\u{21AA}\u{231A}\u{231B}\u{2328}\u{23CF}\u{23E9}-\u{23F3}\u{23F8}-\u{23FA}\u{24C2}\u{25AA}\u{25AB}\u{25B6}\u{25C0}\u{25FB}-\u{25FE}\u{2600}-\u{27BF}\u{2934}\u{2935}\u{2B05}-\u{2B07}\u{2B1B}\u{2B1C}\u{2B50}\u{2B55}\u{3030}\u{303D}\u{3297}\u{3299}\u{1F000}-\u{1FAFF}]\uFE0F?|[\u{1F1E6}-\u{1F1FF}]{2}|[0-9#*]\uFE0F?\u20E3)(?:\uFE0F|\u20E3|\u200D(?:[\u{00A9}\u{00AE}\u{203C}\u{2049}\u{2122}\u{2139}\u{2194}-\u{2199}\u{21A9}\u{21AA}\u{231A}\u{231B}\u{2328}\u{23CF}\u{23E9}-\u{23F3}\u{23F8}-\u{23FA}\u{24C2}\u{25AA}\u{25AB}\u{25B6}\u{25C0}\u{25FB}-\u{25FE}\u{2600}-\u{27BF}\u{2934}\u{2935}\u{2B05}-\u{2B07}\u{2B1B}\u{2B1C}\u{2B50}\u{2B55}\u{3030}\u{303D}\u{3297}\u{3299}\u{1F000}-\u{1FAFF}]\uFE0F?|[\u{1F1E6}-\u{1F1FF}]{2})|[\u{1F3FB}-\u{1F3FF}]|[\u{E0020}-\u{E007F}])*$/u;
import { FX } from "./progress.js?v=20261206-v10-cpanel-repair-1";
import { catalog, badgeCatalog, emptyWorkspace, initialPrefs, } from "./model.js?v=20261206-v10-cpanel-repair-1";
const people = [
    {
        id: "luna",
        name: "Luna Vega",
        handle: "lunavega",
        initials: "LV",
        color: "purple",
        presence: "online",
        bio: ["Designing imaginary futures.", "Проектирам въображаеми бъдеща."],
    },
    {
        id: "orbit",
        name: "Orbit",
        handle: "orbit",
        initials: "OR",
        color: "cyan",
        presence: "online",
        bio: ["Ambient sounds and midnight ideas.", "Амбиент звуци и среднощни идеи."],
    },
    {
        id: "maya",
        name: "Maya Chen",
        handle: "mayachen",
        initials: "MC",
        color: "pink",
        presence: "idle",
        bio: ["I build weird things on the internet.", "Правя странни неща в интернет."],
    },
    {
        id: "kian",
        name: "Kian Reyes",
        handle: "kian",
        initials: "KR",
        color: "amber",
        presence: "offline",
    },
];
export const demoProfile = {
    id: "me",
    name: "Alex Nova",
    handle: "alexnova",
    initials: "AN",
    color: "lime",
    presence: "online",
    role: "admin",
    diamonds: 1250,
    owned: [],
    bio: ["Explorer of the next signal.", "Изследовател на следващия сигнал."],
    preferences: initialPrefs,
};
const seed = {
    ...emptyWorkspace(demoProfile),
    people,
    posts: [
        {
            id: "p1",
            user: "luna",
            body: [
                "What if our digital spaces felt less like feeds and more like places? I’m putting together a moodboard for the next Design Orbit session.",
                "Ами ако дигиталните ни пространства приличаха повече на истински места? Подготвям табло с идеи за следващата среща на Design Orbit.",
            ],
            tag: "design",
            time: ["24 min ago", "преди 24 мин."],
            likes: 48,
            comments: [{ id: "cm1", user: "maya", body: "I’d love to see that!" }],
        },
        {
            id: "p2",
            user: "orbit",
            body: [
                "Just dropped a 45-minute ambient mix in The Afterhours. Designed for late-night builders.",
                "Току-що качих 45-минутен амбиент микс в The Afterhours. За всички, които работят до късно.",
            ],
            tag: "music",
            time: ["1 hr ago", "преди 1 ч."],
            likes: 26,
            comments: [],
        },
        {
            id: "p3",
            user: "maya",
            body: [
                "Signal Rush is impossible to play just once. What’s your personal best?",
                "Signal Rush е невъзможно да играеш само веднъж. Какъв е личният ти рекорд?",
            ],
            tag: "gaming",
            time: ["2 hr ago", "преди 2 ч."],
            likes: 19,
            comments: [],
        },
    ],
    circles: [
        {
            id: "design",
            name: "Design Orbit",
            description: [
                "A community for the curious makers of tomorrow.",
                "Общност за любопитните творци на утрешния ден.",
            ],
            size: 1280,
            color: "cyan",
            tag: "design",
            private: false,
            joined: true,
            owner: "me",
            channels: ["general", "showcase"],
            announcements: ["Portfolio night · Thursday, 20:00 UTC"],
            members: { me: "owner", luna: "moderator", maya: "member" },
        },
        {
            id: "afterhours",
            name: "The Afterhours",
            description: [
                "Late-night ideas, ambient playlists, and good company.",
                "Среднощни идеи, амбиент плейлисти и добра компания.",
            ],
            size: 864,
            color: "purple",
            tag: "music",
            private: false,
            channels: ["general", "listening-party"],
            announcements: [],
            members: { orbit: "owner" },
        },
        {
            id: "velocity",
            name: "Velocity Club",
            description: [
                "A home for competitors, record breakers and casual players.",
                "Място за състезатели, рекордьори и любители играчи.",
            ],
            size: 540,
            color: "pink",
            tag: "gaming",
            private: true,
            channels: ["general"],
            announcements: [],
            members: { kian: "owner" },
        },
    ],
    conversations: [
        {
            id: "c1",
            people: ["me", "luna"],
            unread: true,
            messages: [
                {
                    id: "m1",
                    author: "luna",
                    text: "Hey! Are you joining the Design Orbit session later?",
                    time: "18:42",
                },
                { id: "m2", author: "me", text: "Definitely. I’ll bring a few sketches.", time: "18:44" },
                { id: "m3", author: "luna", text: "Perfect. See you in the circle!", time: "18:45" },
            ],
        },
        {
            id: "c2",
            name: "Night Shift",
            people: ["me", "orbit", "maya"],
            messages: [
                { id: "m4", author: "orbit", text: "Who’s up for some Signal Rush?", time: "20:10" },
            ],
        },
    ],
    rooms: [
        {
            id: "r1",
            name: "The Afterhours",
            description: [
                "An open hangout for late-night creatives.",
                "Свободно място за среднощни творци.",
            ],
            category: "music",
            host: "orbit",
            count: 8,
        },
        {
            id: "r2",
            name: "Design Relay",
            description: [
                "Share work and get friendly feedback.",
                "Сподели проект и получи приятелска обратна връзка.",
            ],
            category: "design",
            host: "luna",
            count: 12,
        },
    ],
    vault: [
        {
            id: "v1",
            title: ["My first signal", "Първият ми сигнал"],
            value: [
                "Keep the things worth coming back to.",
                "Запази нещата, към които си струва да се върнеш.",
            ],
            kind: "note",
            collection: "Ideas",
        },
    ],
    collections: ["Ideas"],
    notices: [
        {
            id: "n1",
            title: ["Luna invited you to a room", "Луна те покани в стая"],
            detail: ["The Afterhours is open.", "The Afterhours е отворена."],
            time: ["Just now", "Току-що"],
            type: "room",
            href: "/live",
        },
        {
            id: "n2",
            title: ["New friend request", "Нова покана за приятелство"],
            detail: ["Maya Chen wants to connect.", "Мая Чен иска да се свърже с теб."],
            time: ["12 min ago", "преди 12 мин."],
            type: "friend",
            href: "/friends",
        },
        {
            id: "n3",
            title: ["New message from Luna", "Ново съобщение от Луна"],
            detail: ["See you in the circle!", "Ще се видим в кръга!"],
            time: ["24 min ago", "преди 24 мин."],
            type: "message",
            href: "/messages",
        },
    ],
    relationships: { luna: "friend", orbit: "friend", maya: "incoming" },
    following: ["luna"],
    reports: [{ id: "report-demo", target: "p3", reason: "Example moderation ticket" }],
};
const key = "aureon-demo-v3";
const uid = () => crypto.randomUUID();
const clock = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
const demoRarity = { eclipse: "legendary", prism: "rare", nova: "uncommon" };
function demoStore() {
    return {
        items: catalog.map((c) => ({
            id: c.id,
            type: c.type,
            rarity: demoRarity[c.id] ?? "common",
            title: [c.title, c.title],
            description: c.description,
            price: c.price,
            unlockLevel: 1,
        })),
        wishlist: [],
        history: [],
    };
}
export function loadDemo() {
    let state;
    try {
        const saved = localStorage.getItem(key);
        if (saved)
            state = JSON.parse(saved);
    }
    catch {
    }
    state ??= structuredClone(seed);
    const fresh = demoStore();
    const saved = state.store;
    state.store = {
        items: saved?.items?.length ? saved.items : fresh.items,
        wishlist: saved?.wishlist ?? [],
        history: saved?.history ?? [],
    };
    if (!state.stickers?.length)
        state.stickers = demoStickers();
    state.achievements = demoAchievements(state);
    return state;
}
export function writeDemo(state) {
    localStorage.setItem(key, JSON.stringify(state));
}
function demoAchievements(s) {
    const me = s.me;
    const stats = {
        posts: s.posts.filter((p) => p.user === me.id).length,
        comments: s.posts.reduce((n, p) => n + p.comments.filter((c) => c.user === me.id).length, 0),
        friends: Object.values(s.relationships).filter((v) => v === "friend").length,
        messages: s.conversations.reduce((n, c) => n + c.messages.filter((m) => m.author === me.id).length, 0),
        level: me.progress?.level ?? 1,
    };
    const earnedAt = new Map();
    for (const b of s.achievements?.badges ?? [])
        if (b.earnedAt)
            earnedAt.set(b.id, b.earnedAt);
    return {
        stats,
        badges: badgeCatalog.map((b) => {
            const progress = stats[b.metric];
            const earned = progress >= b.threshold;
            return {
                id: b.id,
                rarity: b.rarity,
                title: b.title,
                description: b.description,
                metric: b.metric,
                threshold: b.threshold,
                progress,
                earned,
                earnedAt: earned ? (earnedAt.get(b.id) ?? new Date().toISOString()) : undefined,
            };
        }),
    };
}
function applyProfileFields(me, fields) {
    const { nameFx, ...rest } = fields;
    Object.assign(me, rest);
    if (nameFx === undefined)
        return;
    const min = FX.find(([id]) => id === nameFx)?.[2];
    if (nameFx && min === undefined)
        throw new Error("invalid_input");
    if (min !== undefined && (me.progress?.level ?? 1) < min)
        throw new Error("forbidden");
    me.fx = nameFx || undefined;
}
export function updateDemo(state, a) {
    const next = applyDemo(state, a);
    next.achievements = demoAchievements(next);
    return next;
}
function demoStickers() {
    return [{ id: "a0000000000000000000000000000101", url: "/stickers/aureon-01.svg", emoji: "😀", own: false, builtin: true }, { id: "a0000000000000000000000000000102", url: "/stickers/aureon-02.svg", emoji: "😂", own: false, builtin: true }, { id: "a0000000000000000000000000000103", url: "/stickers/aureon-03.svg", emoji: "😎", own: false, builtin: true }, { id: "a0000000000000000000000000000104", url: "/stickers/aureon-04.svg", emoji: "🥳", own: false, builtin: true }, { id: "a0000000000000000000000000000105", url: "/stickers/aureon-05.svg", emoji: "🤖", own: false, builtin: true }, { id: "a0000000000000000000000000000106", url: "/stickers/aureon-06.svg", emoji: "🚀", own: false, builtin: true }, { id: "a0000000000000000000000000000107", url: "/stickers/aureon-07.svg", emoji: "🌙", own: false, builtin: true }, { id: "a0000000000000000000000000000108", url: "/stickers/aureon-08.svg", emoji: "⭐", own: false, builtin: true }];
}
function stickerRef(s, id) {
    const st = id ? s.stickers.find((x) => x.id === id) : undefined;
    return st ? { id: st.id, url: st.url, label: st.emoji } : undefined;
}
function toggleReaction(list, emoji) {
    if (!emoji || emoji.length > 64 || !emojiRe.test(emoji))
        throw new Error("invalid_input");
    const current = list ?? [];
    const found = current.find((r) => r.emoji === emoji);
    if (found?.mine)
        return current.map((r) => (r === found ? { ...r, count: r.count - 1, mine: false } : r)).filter((r) => r.count > 0);
    if (found)
        return current.map((r) => (r === found ? { ...r, count: r.count + 1, mine: true } : r));
    if (current.filter((r) => r.mine).length >= 10)
        throw new Error("limit_reached");
    return [...current, { emoji, count: 1, mine: true }];
}
function applyDemo(state, a) {
    const s = structuredClone(state);
    const me = s.me;
    const id = a.id || "";
    const text = a.text?.trim() || "";
    const title = a.title?.trim() || "";
    const person = a.target || "";
    const post = s.posts.find((x) => x.id === id);
    const circle = s.circles.find((x) => x.id === id);
    const conv = s.conversations.find((x) => x.id === id);
    const msg = conv?.messages.find((x) => x.id === person);
    const room = s.rooms.find((x) => x.id === id);
    const chat = s.chats.find((x) => x.id === id);
    switch (a.type) {
        case "preferences":
            Object.assign(me.preferences, a.prefs);
            me.presence = me.preferences.presence;
            break;
        case "profile":
            applyProfileFields(me, a.fields ?? {});
            me.initials = me.name
                .split(/\s+/)
                .map((x) => x[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();
            break;
        case "post":
            s.posts.unshift({
                id: uid(),
                user: me.id,
                body: text,
                tag: a.category || "general",
                time: ["Just now", "Току-що"],
                likes: 0,
                comments: [],
            });
            break;
        case "like":
            if (post) {
                post.liked = !post.liked;
                post.likes += post.liked ? 1 : -1;
            }
            break;
        case "comment":
            post?.comments.push({ id: uid(), user: me.id, body: text });
            break;
        case "savePost":
            if (post) {
                post.saved = !post.saved;
                if (post.saved)
                    s.vault.unshift({
                        id: `post-${id}`,
                        title: ["Pulse post", "Публикация в Pulse"],
                        value: post.body,
                        kind: "post",
                    });
                else
                    s.vault = s.vault.filter((x) => x.id !== `post-${id}`);
            }
            break;
        case "report":
            s.reports.unshift({ id: uid(), target: id, reason: text });
            break;
        case "createCircle":
            s.circles.unshift({
                id: uid(),
                name: title,
                description: text,
                color: "cyan",
                size: 1,
                tag: a.category || "general",
                private: !!a.value,
                joined: true,
                owner: me.id,
                channels: ["general"],
                channelDetails: [{ id: uid(), name: "general", category: "general", section: "General", icon: "hash", accent: "cyan", sortOrder: 0, system: true }],
                announcements: [],
                members: { [me.id]: "owner" },
            });
            break;
        case "joinCircle":
            if (circle &&
                (!circle.private || circle.joined || circle.invited) &&
                circle.owner !== me.id) {
                circle.joined = !circle.joined;
                circle.size += circle.joined ? 1 : -1;
                const members = (circle.members ||= {});
                if (circle.joined)
                    members[me.id] = "member";
                else
                    delete members[me.id];
            }
            break;
        case "circleInvite":
            if (circle?.owner === me.id && person !== me.id && !circle.members?.[person]) {
                const members = (circle.members ||= {});
                members[person] = "member";
                circle.size++;
            }
            break;
        case "channel":
            if (circle && (circle.owner === me.id || circle.members?.[me.id] === "moderator") && !circle.channels.includes(title)) {
                circle.channels.push(title);
                const details = circle.channelDetails ||= circle.channels.filter((name) => name !== title).map((name, index) => ({
                    id: `demo-${circle.id}-${name}`, name, category: name === "general" ? "general" : "text",
                    section: "General", icon: "hash", accent: "cyan", sortOrder: index, system: name === "general",
                }));
                details.push({ id: uid(), name: title, category: "text", section: a.section || "General", icon: a.icon || "hash", accent: a.accent || "cyan", sortOrder: details.length, system: false });
            }
            break;
        case "channelEdit":
            if (circle && (circle.owner === me.id || circle.members?.[me.id] === "moderator")) {
                const details = circle.channelDetails ||= circle.channels.map((name, index) => ({
                    id: `demo-${circle.id}-${name}`, name, category: name === "general" ? "general" : "text",
                    section: "General", icon: "hash", accent: "cyan", sortOrder: index, system: name === "general",
                }));
                const item = details.find((x) => x.id === a.target);
                if (item && title.trim() && !circle.channels.some((n) => n.toLowerCase() === title.trim().toLowerCase() && n !== item.name)) {
                    const old = item.name;
                    item.name = title.trim();
                    item.icon = a.icon || item.icon;
                    item.accent = a.accent || item.accent;
                    item.section = a.section || item.section;
                    circle.channels = circle.channels.map((n) => n === old ? item.name : n);
                    if (circle.threads?.[old]) {
                        circle.threads[item.name] = circle.threads[old];
                        delete circle.threads[old];
                    }
                }
            }
            break;
        case "channelDelete":
            if (circle && (circle.owner === me.id || circle.members?.[me.id] === "moderator")) {
                const details = circle.channelDetails ||= circle.channels.map((name, index) => ({
                    id: `demo-${circle.id}-${name}`, name, category: name === "general" ? "general" : "text",
                    section: "General", icon: "hash", accent: "cyan", sortOrder: index, system: name === "general",
                }));
                const item = details.find((x) => x.id === a.target);
                if (item && !item.system && circle.channels.length > 1) {
                    circle.channels = circle.channels.filter((n) => n !== item.name);
                    circle.channelDetails = details.filter((x) => x.id !== item.id);
                    if (circle.threads)
                        delete circle.threads[item.name];
                }
            }
            break;
        case "channelMove":
            if (circle && (circle.owner === me.id || circle.members?.[me.id] === "moderator")) {
                const details = circle.channelDetails ||= circle.channels.map((name, index) => ({
                    id: `demo-${circle.id}-${name}`, name, category: name === "general" ? "general" : "text",
                    section: "General", icon: "hash", accent: "cyan", sortOrder: index, system: name === "general",
                }));
                const moving = details.find((x) => x.id === a.target);
                if (moving) {
                    const group = details.filter((x) => x.section === moving.section).sort((x, y) => x.sortOrder - y.sortOrder || x.name.localeCompare(y.name));
                    const i = group.findIndex((x) => x.id === a.target);
                    const j = i + (a.number || 0);
                    if (i >= 0 && j >= 0 && j < group.length) {
                        [group[i], group[j]] = [group[j], group[i]];
                        group.forEach((x, index) => { x.sortOrder = index; });
                        circle.channelDetails = details.map((x) => group.find((g) => g.id === x.id) || x);
                    }
                }
            }
            break;
        case "editCircle":
            if (circle?.owner === me.id) {
                circle.name = title.trim();
                circle.description = text.trim();
                circle.tag = a.category || circle.tag;
                circle.private = !!a.value;
            }
            break;
        case "deleteCircle":
            if (circle?.owner === me.id)
                s.circles = s.circles.filter((x) => x.id !== id);
            break;
        case "editChannelMessage":
            if (circle?.joined) {
                const msg = Object.values(circle.threads || {}).flat().find((m) => m.id === a.target && m.author === me.id);
                if (msg) {
                    msg.text = text;
                    msg.edited = true;
                }
            }
            break;
        case "deleteChannelMessage":
            if (circle?.joined)
                for (const list of Object.values(circle.threads || {})) {
                    const i = list.findIndex((m) => m.id === a.target && (m.author === me.id || circle.owner === me.id || circle.members?.[me.id] === "moderator"));
                    if (i >= 0)
                        list.splice(i, 1);
                }
            break;
        case "announcement":
            if (circle?.owner === me.id)
                circle.announcements.unshift(text);
            break;
        case "circleMessage":
            if (circle?.joined && circle.channels.includes(person)) {
                const threads = (circle.threads ||= {});
                const selectedSticker = a.sticker ? s.stickers.find((item) => item.id === a.sticker) : undefined;
                if (text.trim() || a.poll || selectedSticker) {
                    (threads[person] ||= []).push({
                        id: uid(), author: me.id, text, time: clock(), poll: a.poll,
                        sticker: selectedSticker ? { id: selectedSticker.id, url: selectedSticker.url, label: selectedSticker.emoji } : undefined,
                    });
                }
            }
            break;
        case "circleRole":
            if (circle?.owner === me.id && person !== me.id && circle.members)
                circle.members[person] = a.value ? "moderator" : "member";
            break;
        case "circleRemove":
            if (circle?.owner === me.id && person !== me.id && circle.members?.[person]) {
                delete circle.members[person];
                circle.size--;
            }
            break;
        case "conversation": {
            const users = a.users || [];
            const existing = users.length === 1 &&
                s.conversations.find((x) => x.people.length === 2 && x.people.includes(users[0]));
            if (!existing)
                s.conversations.unshift({
                    id: uid(),
                    name: title || undefined,
                    people: [me.id, ...users],
                    messages: [],
                });
            break;
        }
        case "message":
            conv?.messages.push({
                id: uid(),
                author: me.id,
                text,
                time: clock(),
                reply: a.target,
                attachment: a.attachment,
                sticker: stickerRef(s, a.sticker),
                poll: a.poll,
            });
            break;
        case "editMessage":
            if (msg?.author === me.id) {
                msg.text = text;
                msg.edited = true;
            }
            break;
        case "deleteMessage":
            if (conv && msg?.author === me.id)
                conv.messages = conv.messages.filter((x) => x.id !== person);
            break;
        case "reactMessage":
            if (msg)
                msg.reactions = toggleReaction(msg.reactions, a.text ?? "");
            break;
        case "addSticker":
            if (a.attachment)
                s.stickers.push({ id: uid(), url: a.attachment.url, emoji: a.text || "⭐", own: !a.value, builtin: false });
            break;
        case "removeSticker":
            s.stickers = s.stickers.filter((x) => !(!x.builtin && x.id === id && (x.own || s.me.role === "admin")));
            break;
        case "muteUser": {
            const muted = new Set(s.security?.muted ?? []);
            if (muted.has(id))
                muted.delete(id);
            else
                muted.add(id);
            s.security = { ...(s.security ?? { current: null, sessions: [] }), muted: [...muted] };
            break;
        }
        case "changePassword":
            if (!a.target || (a.text ?? "").length < 12)
                throw new Error("invalid_input");
            break;
        case "reactPost": {
            const post = s.posts.find((p) => p.id === id);
            if (post)
                post.reactions = toggleReaction(post.reactions, a.text ?? "");
            break;
        }
        case "reactComment": {
            const comment = s.posts.flatMap((p) => p.comments).find((c) => c.id === id);
            if (comment)
                comment.reactions = toggleReaction(comment.reactions, a.text ?? "");
            break;
        }
        case "reactChannel": {
            for (const c of s.circles) {
                if (!c.joined)
                    continue;
                for (const list of Object.values(c.threads ?? {})) {
                    const found = list.find((m) => m.id === id);
                    if (found)
                        found.reactions = toggleReaction(found.reactions, a.text ?? "");
                }
            }
            break;
        }
        case "saveMessage":
            if (msg && !s.vault.some((x) => x.id === `msg-${msg.id}`))
                s.vault.unshift({
                    id: `msg-${msg.id}`,
                    title: ["Saved message", "Запазено съобщение"],
                    value: msg.text || msg.attachment?.name || "",
                    kind: msg.attachment ? "file" : "message",
                    attachment: msg.attachment,
                });
            break;
        case "voteMessage": {
            const poll = msg?.poll || circle?.threads?.[a.category || ""]?.find((x) => x.id === person)?.poll;
            if (poll && a.number !== undefined && a.number >= 0 && a.number < poll.options.length) {
                poll.counts ||= poll.options.map(() => 0);
                poll.counts = poll.options.map((_, index) => Math.max(0, poll.counts?.[index] || 0));
                if (poll.vote === a.number) {
                    poll.counts[a.number] = Math.max(0, poll.counts[a.number] - 1);
                    poll.vote = undefined;
                }
                else {
                    if (poll.vote !== undefined)
                        poll.counts[poll.vote] = Math.max(0, poll.counts[poll.vote] - 1);
                    poll.counts[a.number] = (poll.counts[a.number] || 0) + 1;
                    poll.vote = a.number;
                }
                poll.total = poll.counts.reduce((sum, count) => sum + count, 0);
            }
            break;
        }
        case "readConversation":
            if (conv)
                conv.unread = false;
            break;
        case "muteConversation":
            if (conv)
                conv.muted = !conv.muted;
            break;
        case "typing":
            break;
        case "relationship":
            if (a.target)
                s.relationships[id] = a.target;
            else
                delete s.relationships[id];
            break;
        case "follow":
            s.following = s.following.includes(id)
                ? s.following.filter((x) => x !== id)
                : [...s.following, id];
            break;
        case "createRoom":
            s.rooms.unshift({
                id: uid(),
                name: title,
                description: text,
                category: a.category || "General",
                host: me.id,
                count: 1,
                joined: true,
            });
            break;
        case "joinRoom":
            if (room) {
                room.joined = !room.joined;
                room.count += room.joined ? 1 : -1;
            }
            break;
        case "inviteRoom":
            if (room?.host === me.id && person && !room.invited?.includes(person))
                (room.invited ||= []).push(person);
            break;
        case "roomModerator":
            if (room?.host === me.id && person)
                room.moderators = a.value
                    ? [...new Set([...(room.moderators || []), person])]
                    : (room.moderators || []).filter((x) => x !== person);
            break;
        case "vaultItem": {
            const prev = s.vault.find((x) => x.id === id);
            const item = {
                id: id || uid(),
                title,
                value: text,
                kind: (a.category === "link" ? "link" : a.category === "file" ? "file" : "note"),
                collection: a.target || undefined,
                attachment: a.attachment || prev?.attachment,
            };
            if (prev)
                Object.assign(prev, item);
            else
                s.vault.unshift(item);
            break;
        }
        case "removeVault":
            s.vault = s.vault.filter((x) => x.id !== id);
            if (id.startsWith("post-")) {
                const p = s.posts.find((x) => `post-${x.id}` === id);
                if (p)
                    p.saved = false;
            }
            break;
        case "collection":
            if (title && !s.collections.includes(title))
                s.collections.push(title);
            break;
        case "notice": {
            const notice = s.notices.find((x) => x.id === id);
            if (notice)
                notice.read = true;
            break;
        }
        case "noticeAll":
            s.notices.forEach((x) => {
                x.read = true;
            });
            break;
        case "newChat":
            s.chats.unshift({ id: uid(), title: "", messages: [] });
            break;
        case "ask":
            if (chat) {
                if (!chat.title)
                    chat.title = text.slice(0, 48);
                chat.messages.push({ role: "user", text }, {
                    role: "assistant",
                    text: [
                        "This is a local example, not an AI-generated answer. Once an AI provider is configured, KAI will be able to reply to this prompt.",
                        "Това е локален пример, а не отговор от изкуствен интелект. След свързване на доставчик KAI ще може да отговори на запитването.",
                    ],
                });
            }
            break;
        case "saveChat":
            if (chat)
                chat.saved = !chat.saved;
            break;
        case "clearChat":
            s.chats = s.chats.filter((x) => x.id !== id);
            break;
        case "score":
            s.gameHistory.unshift({
                id: uid(),
                game: id,
                score: a.number || 0,
                date: new Date().toISOString(),
            });
            break;
        case "wish": {
            if (!s.store.items.some((x) => x.id === id))
                break;
            s.store.wishlist = s.store.wishlist.includes(id)
                ? s.store.wishlist.filter((x) => x !== id)
                : [...s.store.wishlist, id];
            break;
        }
        case "purchase":
        case "claim": {
            const item = s.store.items.find((x) => x.id === id);
            if (!item)
                throw new Error("not_found");
            if (me.owned.includes(id))
                throw new Error("already_owned");
            if ((me.progress?.level ?? 1) < item.unlockLevel)
                throw new Error("locked");
            if (a.type === "claim" ? item.price !== 0 : item.price < 1)
                throw new Error("invalid_input");
            if (me.diamonds < item.price)
                throw new Error("insufficient_diamonds");
            me.diamonds -= item.price;
            me.owned.push(id);
            s.store.history.unshift({
                id: `${Date.now()}-${id}`,
                kind: a.type === "claim" ? "reward" : "purchase",
                sku: id,
                diamonds: item.price,
                date: new Date().toISOString(),
            });
            break;
        }
        case "equip":
            if (me.owned.includes(id))
                me.equipped = me.equipped === id ? undefined : id;
            break;
        case "resolveReport":
            if (me.role === "admin") {
                const report = s.reports.find((x) => x.id === id);
                if (report)
                    report.resolved = true;
                s.audit.unshift({ id: uid(), action: "resolveReport", target: id });
            }
            break;
        case "restrict":
            if (me.role === "admin" && id !== me.id) {
                s.restricted = s.restricted.includes(id)
                    ? s.restricted.filter((x) => x !== id)
                    : [...s.restricted, id];
                s.audit.unshift({ id: uid(), action: "restrict", target: id });
            }
            break;
        case "adminRole": {
            if (me.role !== "admin" || id === me.id)
                throw new Error("forbidden");
            const targetPerson = s.people.find((person) => person.id === id);
            if (!targetPerson)
                throw new Error("not_found");
            const nextRole = a.target;
            if (nextRole !== "admin" && nextRole !== "member")
                throw new Error("invalid_input");
            const currentRole = targetPerson.role || "member";
            const adminCount = (me.role === "admin" ? 1 : 0) + s.people.filter((p) => p.role === "admin").length;
            if (currentRole === "admin" && nextRole === "member" && adminCount <= 1) {
                throw new Error("last_admin");
            }
            targetPerson.role = nextRole;
            s.audit.unshift({ id: uid(), action: `role-${nextRole}`, target: id });
            break;
        }
    }
    return s;
}
