import { jsx, jsxs } from "react/jsx-runtime";
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, CalendarDays, ChevronRight, CircleDot, Compass, Gamepad2, Globe2, House, MessageSquare, Plus, Radio, Settings, ShieldCheck, Sparkles, UsersRound, Wallet, Waypoints } from "lucide-react";
import { Link, NavLink } from "react-router";
import { useApp } from "./state.js?v=20261206-v10-cpanel-repair-1";
import { Avatar } from "./ui.js?v=20261206-v10-cpanel-repair-1";

export const sections = [
    [["Network","Мрежа"],[
        ["/",["Overview","Начало"],House],
        ["/pulse",["Pulse","Пулс"],Activity],
        ["/messages",["Messages","Съобщения"],MessageSquare],
        ["/circles",["Communities","Общности"],CircleDot],
    ]],
    [["Explore","Изследвай"],[
        ["/events",["Events","Събития"],CalendarDays],
        ["/world",["Worlds","Светове"],Globe2],
        ["/gaming",["Gaming","Гейминг"],Gamepad2],
        ["/live",["Live rooms","Стаи на живо"],Radio],
        ["/intelligence",["AURA AI","AURA AI"],Sparkles],
    ]],
];
export function ObservatoryRail() {
    const {t,data} = useApp();
    const unread = data?.conversations.filter(x=>x.unread).length || 0;
    return jsxs("aside",{className:"obs-rail",children:[
        jsx("nav",{"aria-label":t("Main navigation","Основна навигация"),children:sections.map(([group,links])=>jsxs("div",{className:"obs-rail-group",children:[
            jsx("p",{children:t(group)}),
            links.map(([path,label,Icon])=>jsxs(NavLink,{to:path,end:path==="/",children:[jsx(Icon,{size:17,strokeWidth:1.75}),jsx("span",{children:t(label)}),path==="/messages" && unread>0 && jsx("b",{children:unread})]},path)),
        ]},group[0]))}),
        data ? jsxs(Link,{className:"obs-rail-account",to:"/profile",children:[jsx(Avatar,{person:data.me}),jsxs("span",{children:[jsx("strong",{children:data.me.name}),jsx("small",{children:`@${data.me.handle}`})]}),jsx(ChevronRight,{size:14})]}) :
            jsxs(Link,{className:"obs-rail-account",to:"/login",children:[jsx("span",{className:"obs-rail-avatar",children:jsx(ShieldCheck,{size:17})}),jsxs("span",{children:[jsx("strong",{children:t("Guest access","Гост достъп")}),jsx("small",{children:t("Sign in to continue","Влез, за да продължиш")})]}),jsx(ChevronRight,{size:14})]}),
    ]});
}
export function ObservatoryMobile() {
    const {t} = useApp();
    return jsx("nav",{className:"obs-mobile","aria-label":t("Main navigation","Основна навигация"),children:[
        sections[0][1][0],sections[0][1][2],sections[0][1][3],["/discover",["Explore","Открий"],Compass],
    ].map(([to,label,Icon])=>jsxs(NavLink,{end:to==="/",to,children:[jsx(Icon,{size:20,strokeWidth:1.7}),t(label)]},to))});
}
const entrypoints = [
    ["/messages",["Messages","Съобщения"],["Pick up the conversation","Продължи разговора"],MessageSquare,"violet"],
    ["/circles",["Communities","Общности"],["Find your people","Намери своите хора"],CircleDot,"blue"],
    ["/events",["Events","Събития"],["Make time for what’s next","Планирай следващата среща"],CalendarDays,"pink"],
    ["/gaming",["Gaming","Гейминг"],["Find your next squad","Намери своя отбор"],Gamepad2,"green"],
];

export default function Observatory() {
    const {t,data,lang} = useApp();
    const me = data?.me;
    const friends = data?.people.filter(p=>data.relationships[p.id]==="friend" && p.presence!=="offline") || [];
    const eventsLink = "/events";
    const date = new Intl.DateTimeFormat(lang,{weekday:"long",month:"long",day:"numeric"}).format(new Date());
    return jsxs("div",{className:"obs-dashboard",children:[
        jsxs("div",{className:"obs-page-title",children:[
            jsxs("div",{children:[
                jsxs("p",{className:"obs-eyebrow",children:[jsx(Waypoints,{size:14}),t("WORKSPACE OVERVIEW","ПРЕГЛЕД НА МРЕЖАТА")]}),
                jsx("h1",{children:me ? `${t("Welcome back","Здравей")}, ${me.name.split(" ")[0]}.` : t("Mission control","Команден център")}),
                jsx("p",{children:t("Your people, places, and plans in one orbit.","Твоите хора, пространства и планове в една орбита.")}),
            ]}),
            jsxs("span",{className:"obs-date",children:[jsx(CalendarDays,{size:15}),date]}),
        ]}),
        jsxs("div",{className:"obs-columns",children:[
            jsxs("div",{className:"obs-primary",children:[
                jsxs("section",{className:"obs-hero",children:[
                    jsxs("span",{className:"obs-hero-chip",children:[jsx("i",{}),t("THE AUREON NETWORK","МРЕЖАТА AUREON")]}),
                    jsx("h2",{children:t("Find your orbit.","Намери своята орбита.")}),
                    jsx("p",{children:t("Create a space, meet your next squad, and make the game yours.","Създай свое пространство, намери отбор и играй по твоите правила.")}),
                    jsxs(Link,{className:"obs-button bright",to:me ? "/discover" : "/register",children:[me ? t("Explore the network","Разгледай мрежата") : t("Create an account","Създай профил"),jsx(ArrowUpRight,{size:17})]}),
                    jsx("span",{className:"obs-coordinate","aria-hidden":true,children:"AUR / OBS · 08"}),
                ]}),
                jsxs("section",{className:"obs-section",children:[
                    jsxs("div",{className:"obs-section-heading",children:[jsx("h2",{children:t("Quick access","Бърз достъп")}),jsx("span",{className:"obs-section-code",children:"01 / 04"})]}),
                    jsx("div",{className:"obs-launchers",children:entrypoints.map(([path,title,subtitle,Icon,tone])=>jsxs(Link,{to:path,className:`obs-launcher ${tone}`,children:[
                        jsx("span",{className:"obs-launcher-icon",children:jsx(Icon,{size:19,strokeWidth:1.75})}),
                        jsxs("span",{children:[jsx("strong",{children:t(title)}),jsx("small",{children:t(subtitle)})]}),jsx(ArrowUpRight,{className:"obs-launcher-arrow",size:14}),
                    ]},path))}),
                ]}),
                jsxs("section",{className:"obs-section",children:[
                    jsxs("div",{className:"obs-section-heading",children:[jsx("h2",{children:t("Pulse","Пулс")}),jsxs(Link,{to:"/pulse",children:[t("Open feed","Към потока"),jsx(ArrowRight,{size:14})]})]}),
                    jsx("div",{className:"obs-feed",children:data?.posts.length ? data.posts.slice(0,3).map(post=>{
                        const author=post.user===me.id ? me : data.people.find(p=>p.id===post.user);
                        return jsxs(Link,{to:`/pulse?post=${post.id}`,className:"obs-feed-row",children:[author && jsx(Avatar,{person:author}),jsxs("span",{children:[jsx("strong",{children:author?.name ?? "AUREON"}),jsx("small",{children:post.body ?? post.text})]}),jsx(ArrowUpRight,{size:16})]},post.id);
                    }) : jsxs("div",{className:"obs-empty",children:[jsx(Activity,{size:24,strokeWidth:1.4}),jsxs("div",{children:[jsx("strong",{children:t("Quiet on this frequency","Тихо на тази честота")}),jsx("p",{children:me ? t("Updates from your connections will appear here.","Тук ще виждаш активността на хората, с които си свързан.") : t("Sign in to see the activity from your network.","Влез, за да видиш активността в твоята мрежа.")})]})]})}),
                ]}),
            ]}),
            jsxs("aside",{className:"obs-dashboard-side",children:[
                jsxs("section",{className:"obs-side-panel",children:[
                    jsxs("div",{className:"obs-side-top",children:[jsx("span",{children:t("IDENTITY","ИДЕНТИЧНОСТ")}),jsx(ShieldCheck,{size:16})]}),
                    me ? jsxs("div",{className:"obs-side-person",children:[jsx(Avatar,{person:me}),jsx("h2",{children:me.name}),jsx("p",{children:`@${me.handle}`}),jsxs(Link,{className:"obs-button",to:"/profile",children:[t("View profile","Отвори профила"),jsx(ArrowRight,{size:16})]})]}) :
                        jsxs("div",{className:"obs-side-person",children:[jsx("div",{className:"obs-guest-symbol",children:jsx(Waypoints,{size:26,strokeWidth:1.4})}),jsx("h2",{children:t("Your place in AUREON","Твоето място в AUREON")}),jsx("p",{children:t("Connect with people, communities and shared experiences.","Свържи се с хора, общности и споделени преживявания.")}),jsxs(Link,{className:"obs-button",to:"/login",children:[t("Sign in","Влез"),jsx(ArrowRight,{size:16})]})]}),
                ]}),
                jsxs("section",{className:"obs-side-panel obs-activity",children:[
                    jsxs("div",{className:"obs-section-heading",children:[jsx("h2",{children:t("In orbit","В орбита")}),jsxs(Link,{to:"/friends","aria-label":t("Connections","Връзки"),children:[jsx(ArrowUpRight,{size:16})]})]}),
                    friends.length ? friends.slice(0,5).map(person=>jsxs(Link,{className:"obs-friend",to:`/profile/${person.id}`,children:[jsx(Avatar,{person}),person.name]},person.id)) :
                        jsxs("div",{className:"obs-side-empty",children:[jsx("span",{className:"obs-orbit-mark",children:jsx(UsersRound,{size:18,strokeWidth:1.55})}),jsx("p",{children:me ? t("No friends are online.","Няма приятели онлайн.") : t("Your online friends appear here after sign-in.","Приятелите ти онлайн ще се появят тук след вход.")})]}),
                ]}),
                jsxs(Link,{className:"obs-agenda",to:eventsLink,children:[
                    jsx("span",{className:"obs-launcher-icon",children:jsx(CalendarDays,{size:20})}),jsxs("span",{children:[jsx("strong",{children:t("Event calendar","Календар на събитията")}),jsx("small",{children:t("See what’s on the horizon","Виж какво предстои")})]}),jsx(ArrowDownRight,{size:17}),
                ]}),
            ]}),
        ]}),
    ]});
}

export function GamingHub() {
    const {t}=useApp();
    return jsxs("div",{className:"obs-module obs-gaming",children:[
        jsxs("header",{className:"obs-module-hero",children:[jsx("p",{className:"obs-eyebrow",children:t("THE PLAY DECK","ИГРОВО ПРОСТРАНСТВО")}),jsx("h1",{children:t("Gaming","Гейминг")}),jsx("p",{children:t("Find teammates, challenge yourself and bring your circle into play.","Намери съотборници, предизвикай себе си и включи общността си в играта.")})]}),
        jsx("div",{className:"obs-launchers",children:[
            ["/teams",["Find your team","Намери отбор"],["Match by game and region","Търсене по игра и регион"],UsersRound],
            ["/arcade",["AUREON Play","AUREON Play"],["Games and personal records","Игри и лични рекорди"],Gamepad2],
            ["/events",["Gaming events","Гейминг събития"],["Organize the next meetup","Организирай следващата среща"],CalendarDays],
            ["/store",["Cosmetics","Козметика"],["Discover and equip items","Открий и екипирай предмети"],Wallet],
        ].map(([path,title,description,Icon])=>jsxs(Link,{className:"obs-launcher violet",to:path,children:[jsx("span",{className:"obs-launcher-icon",children:jsx(Icon,{size:21})}),jsxs("span",{children:[jsx("strong",{children:t(title)}),jsx("small",{children:t(description)})]}),jsx(ArrowRight,{size:17})]},path))}),
    ]});
}

export function ContextLinks({links}) {
    const {t}=useApp();
    return jsx("div",{className:"obs-context-links",children:links.map(([url,label,Icon=Plus])=>jsxs(Link,{to:url,className:"obs-button",children:[jsx(Icon,{size:16}),t(label)]},url))});
}
