export const badgeCatalog = [
    { id: "first-word", rarity: "common", metric: "posts", threshold: 1, title: ["First Word", "Първата дума"], description: ["Publish your first post.", "Публикувай първата си публикация."] },
    { id: "conversation-starter", rarity: "uncommon", metric: "comments", threshold: 10, title: ["Conversation Starter", "Начало на разговор"], description: ["Leave 10 comments.", "Остави 10 коментара."] },
    { id: "circle-of-friends", rarity: "uncommon", metric: "friends", threshold: 3, title: ["Circle of Friends", "Кръг от приятели"], description: ["Make 3 friends.", "Сприятели се с 3 души."] },
    { id: "rising-signal", rarity: "rare", metric: "level", threshold: 5, title: ["Rising Signal", "Възходящ сигнал"], description: ["Reach level 5.", "Достигни ниво 5."] },
    { id: "chatterbox", rarity: "rare", metric: "messages", threshold: 100, title: ["Chatterbox", "Говорун"], description: ["Send 100 messages.", "Изпрати 100 съобщения."] },
    { id: "signal-architect", rarity: "epic", metric: "level", threshold: 10, title: ["Signal Architect", "Архитект на сигнала"], description: ["Reach level 10.", "Достигни ниво 10."] },
    { id: "prolific-voice", rarity: "legendary", metric: "posts", threshold: 50, title: ["Prolific Voice", "Плодовит глас"], description: ["Publish 50 posts.", "Публикувай 50 публикации."] },
    { id: "ascended", rarity: "ascended", metric: "level", threshold: 15, title: ["Ascended", "Възнесен"], description: ["Reach level 15.", "Достигни ниво 15."] },
];
export const initialPrefs = {
    theme: "light",
    language: "bg",
    presence: "online",
    notifications: true,
    privateProfile: false,
};
export const emptyWorkspace = (me) => ({
    me,
    people: [],
    posts: [],
    circles: [],
    conversations: [],
    rooms: [],
    vault: [],
    collections: [],
    notices: [],
    chats: [],
    relationships: {},
    following: [],
    gameHistory: [],
    reports: [],
    audit: [],
    restricted: [],
    store: { items: [], wishlist: [], history: [] },
    achievements: { stats: { posts: 0, comments: 0, friends: 0, messages: 0, level: 1 }, badges: [] },
    stickers: [],
});
export const catalog = [
    {
        id: "eclipse",
        title: "AUREON Eclipse",
        description: [
            "Unlock the Eclipse identity, a unique profile halo and the Eclipse collection.",
            "Отключи Eclipse идентичност, уникален ореол и колекцията Eclipse.",
        ],
        price: 800,
        type: "membership",
    },
    {
        id: "prism",
        title: "Prism Halo",
        description: [
            "A refracted violet signal for your profile.",
            "Виолетов пречупен сигнал за твоя профил.",
        ],
        price: 240,
        type: "cosmetic",
    },
    {
        id: "nova",
        title: "Nova Frame",
        description: [
            "A warm starlight frame for your avatar.",
            "Рамка със звездна светлина за твоя аватар.",
        ],
        price: 320,
        type: "cosmetic",
    },
];
export const games = [
    {
        id: "signal",
        name: "Signal Rush",
        category: "Reflex",
        translated: "Рефлекси",
        detail: [
            "Catch the signal before it moves. 15 seconds. Go.",
            "Хвани сигнала преди да се премести. Имаш 15 секунди.",
        ],
        color: "lime",
    },
    {
        id: "sequence",
        name: "Orbital Sequence",
        category: "Memory",
        translated: "Памет",
        detail: [
            "Memorize an orbital pattern and trace it back.",
            "Запомни орбиталния модел и го повтори.",
        ],
        color: "purple",
    },
];
