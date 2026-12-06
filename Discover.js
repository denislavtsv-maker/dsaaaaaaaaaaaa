import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Activity, ArrowRight, ArrowUpRight, CircleDot, Compass, Gamepad2, UsersRound, } from "lucide-react";
import { Link } from "react-router";
import { dictionary, useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";
import { Empty, media, PageHeading, SectionTitle } from "./ui.js?v=20261206-v10-cpanel-repair-1";
const destinations = [
    [
        "pulse",
        Activity,
        "purple",
        [
            "Read the conversations shaping your network.",
            "Прочети разговорите, които оформят мрежата ти.",
        ],
    ],
    [
        "circles",
        CircleDot,
        "cyan",
        [
            "Find communities built around what you love.",
            "Намери общности, посветени на твоите интереси.",
        ],
    ],
    [
        "arcade",
        Gamepad2,
        "pink",
        ["Play a game and improve your personal best.", "Играй и подобри личния си рекорд."],
    ],
];
export default function Discover() {
    const { t, data, lang } = useWorkspace();
    const publicCircles = data.circles.filter((circle) => !circle.private).slice(0, 6);
    const format = new Intl.NumberFormat(lang);
    return (_jsxs("div", { className: "stack discover-workspace", children: [_jsx(PageHeading, { icon: Compass, label: ["EXPLORE THE NETWORK", "ИЗСЛЕДВАЙ МРЕЖАТА"], title: dictionary.discover, detail: [
                    "Find a new conversation, community, or game to make your own.",
                    "Открий нов разговор, общност или игра, които да направиш свои.",
                ] }), _jsx("div", { className: "module-grid", children: destinations.map(([key, Icon, tone, detail]) => (_jsxs(Link, { to: `/${key}`, className: `module-card tone-${tone}`, style: {
                        backgroundImage: `linear-gradient(95deg, #0b1020 4%, #0b102080 72%), url(${media(key)})`,
                    }, children: [_jsxs("span", { className: "module-top", children: [_jsx("span", { className: "module-icon", children: _jsx(Icon, { size: 20 }) }), _jsx(ArrowUpRight, { size: 17 })] }), _jsxs("span", { className: "module-foot", children: [_jsx("strong", { children: t(dictionary[key]) }), _jsx("span", { children: t(detail) })] })] }, key))) }), _jsxs("section", { children: [_jsx(SectionTitle, { icon: CircleDot, title: ["Public circles", "Публични кръгове"], to: "/circles?view=public" }), _jsx("div", { className: "card-grid", children: publicCircles.map((circle) => (_jsxs(Link, { to: `/circles/${circle.id}`, className: `panel padded feature-card tone-${circle.color}`, children: [_jsx("span", { className: "activity-icon", children: _jsx(CircleDot, { size: 22 }) }), _jsx("h2", { children: circle.name }), _jsx("p", { children: t(circle.description) }), _jsxs("span", { className: "feature-meta", children: [_jsx(UsersRound, { size: 15 }), format.format(circle.size), " ", t("members", "членове"), _jsx(ArrowRight, { size: 16 })] })] }, circle.id))) }), !publicCircles.length && (_jsx(Empty, { title: ["No public circles yet", "Още няма публични кръгове"], icon: CircleDot }))] })] }));
}
