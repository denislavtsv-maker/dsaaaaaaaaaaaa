import { STRINGS } from "./i18n/strings.js?v=20261206-v10-cpanel-repair-1";
export const LANGS = [
    ["en", "English"], ["bg", "Български"], ["de", "Deutsch"], ["fr", "Français"],
    ["es", "Español"], ["it", "Italiano"], ["pt", "Português"], ["ru", "Русский"],
    ["uk", "Українська"], ["pl", "Polski"], ["cs", "Čeština"], ["sk", "Slovenčina"],
    ["hu", "Magyar"], ["ro", "Română"], ["el", "Ελληνικά"], ["tr", "Türkçe"],
    ["ar", "العربية"], ["he", "עברית"], ["hi", "हिन्दी"], ["bn", "বাংলা"],
    ["id", "Bahasa Indonesia"], ["ms", "Bahasa Melayu"], ["th", "ไทย"], ["vi", "Tiếng Việt"],
    ["zh-CN", "简体中文"], ["zh-TW", "繁體中文"], ["ja", "日本語"], ["ko", "한국어"],
    ["nl", "Nederlands"], ["sv", "Svenska"],
];
export const isLang = (v) => LANGS.some(([c]) => c === v);
export const isRtl = (l) => l === "ar" || l === "he";
export const COMPLETE_LANGS = ["en", "bg"];
export const SELECTABLE_LANGS = LANGS.filter(([code]) => COMPLETE_LANGS.includes(code));
const KEYS = ["Home", "Circles", "Messages", "Live Rooms", "Vault", "Discover", "Store", "Friends", "Notifications", "Profile", "Settings", "Language"];
const T = {
    de: "Start|Kreise|Nachrichten|Live-Räume|Tresor|Entdecken|Shop|Freunde|Mitteilungen|Profil|Einstellungen|Sprache",
    fr: "Accueil|Cercles|Messages|Salons live|Coffre|Découvrir|Boutique|Amis|Notifications|Profil|Paramètres|Langue",
    es: "Inicio|Círculos|Mensajes|Salas en vivo|Bóveda|Descubrir|Tienda|Amigos|Notificaciones|Perfil|Ajustes|Idioma",
    it: "Home|Cerchie|Messaggi|Stanze live|Cassaforte|Scopri|Negozio|Amici|Notifiche|Profilo|Impostazioni|Lingua",
    pt: "Início|Círculos|Mensagens|Salas ao vivo|Cofre|Descobrir|Loja|Amigos|Notificações|Perfil|Definições|Idioma",
    ru: "Главная|Круги|Сообщения|Эфиры|Сейф|Обзор|Магазин|Друзья|Уведомления|Профиль|Настройки|Язык",
    uk: "Головна|Кола|Повідомлення|Ефіри|Сейф|Огляд|Магазин|Друзі|Сповіщення|Профіль|Налаштування|Мова",
    pl: "Start|Kręgi|Wiadomości|Pokoje na żywo|Skarbiec|Odkrywaj|Sklep|Znajomi|Powiadomienia|Profil|Ustawienia|Język",
    cs: "Domů|Kruhy|Zprávy|Živé místnosti|Trezor|Objevit|Obchod|Přátelé|Oznámení|Profil|Nastavení|Jazyk",
    sk: "Domov|Kruhy|Správy|Živé miestnosti|Trezor|Objaviť|Obchod|Priatelia|Oznámenia|Profil|Nastavenia|Jazyk",
    hu: "Kezdőlap|Körök|Üzenetek|Élő szobák|Széf|Felfedezés|Bolt|Barátok|Értesítések|Profil|Beállítások|Nyelv",
    ro: "Acasă|Cercuri|Mesaje|Camere live|Seif|Descoperă|Magazin|Prieteni|Notificări|Profil|Setări|Limbă",
    el: "Αρχική|Κύκλοι|Μηνύματα|Ζωντανά δωμάτια|Θησαυροφυλάκιο|Ανακάλυψη|Κατάστημα|Φίλοι|Ειδοποιήσεις|Προφίλ|Ρυθμίσεις|Γλώσσα",
    tr: "Ana sayfa|Çemberler|Mesajlar|Canlı odalar|Kasa|Keşfet|Mağaza|Arkadaşlar|Bildirimler|Profil|Ayarlar|Dil",
    ar: "الرئيسية|الدوائر|الرسائل|الغرف المباشرة|الخزنة|اكتشف|المتجر|الأصدقاء|الإشعارات|الملف الشخصي|الإعدادات|اللغة",
    he: "בית|מעגלים|הודעות|חדרים חיים|כספת|גלה|חנות|חברים|התראות|פרופיל|הגדרות|שפה",
    hi: "होम|सर्कल|संदेश|लाइव रूम|वॉल्ट|खोजें|स्टोर|दोस्त|सूचनाएँ|प्रोफ़ाइल|सेटिंग्स|भाषा",
    bn: "হোম|সার্কেল|বার্তা|লাইভ রুম|ভল্ট|আবিষ্কার|স্টোর|বন্ধু|বিজ্ঞপ্তি|প্রোফাইল|সেটিংস|ভাষা",
    id: "Beranda|Lingkaran|Pesan|Ruang langsung|Brankas|Jelajahi|Toko|Teman|Notifikasi|Profil|Pengaturan|Bahasa",
    ms: "Laman utama|Bulatan|Mesej|Bilik langsung|Peti besi|Teroka|Kedai|Rakan|Pemberitahuan|Profil|Tetapan|Bahasa",
    th: "หน้าแรก|วงกลม|ข้อความ|ห้องสด|ห้องนิรภัย|ค้นพบ|ร้านค้า|เพื่อน|การแจ้งเตือน|โปรไฟล์|การตั้งค่า|ภาษา",
    vi: "Trang chủ|Vòng tròn|Tin nhắn|Phòng trực tiếp|Kho|Khám phá|Cửa hàng|Bạn bè|Thông báo|Hồ sơ|Cài đặt|Ngôn ngữ",
    "zh-CN": "首页|圈子|消息|直播间|保险库|发现|商店|好友|通知|个人资料|设置|语言",
    "zh-TW": "首頁|圈子|訊息|直播間|保險庫|探索|商店|好友|通知|個人檔案|設定|語言",
    ja: "ホーム|サークル|メッセージ|ライブルーム|ヴォルト|発見|ストア|フレンド|通知|プロフィール|設定|言語",
    ko: "홈|서클|메시지|라이브 룸|보관함|탐색|스토어|친구|알림|프로필|설정|언어",
    nl: "Home|Kringen|Berichten|Live-kamers|Kluis|Ontdekken|Winkel|Vrienden|Meldingen|Profiel|Instellingen|Taal",
    sv: "Hem|Cirklar|Meddelanden|Live-rum|Kassaskåp|Upptäck|Butik|Vänner|Aviseringar|Profil|Inställningar|Språk",
};
const parsed = Object.fromEntries(Object.entries(T).map(([k, v]) => [k, v.split("|")]));
export function translate(lang, en) {
    const filled = STRINGS[lang]?.[en];
    if (filled)
        return filled;
    const i = KEYS.indexOf(en);
    return i < 0 ? undefined : parsed[lang]?.[i];
}
