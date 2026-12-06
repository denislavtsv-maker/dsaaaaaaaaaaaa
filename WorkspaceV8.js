import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Bell, BellOff, CalendarDays, Check, Compass, Gamepad2, Globe2, Image, Link2, MapPin, Plus, Radio, Send, Sparkles, Trash2, UsersRound, Waypoints } from "lucide-react";
import { Link, Navigate, useNavigate, useParams, useSearchParams } from "react-router";
import { useApp } from "./state.js?v=20261206-v10-cpanel-repair-1";
import { uploadAttachment, workspaceRequest } from "./api.js?v=20261206-v10-cpanel-repair-1";
import { Avatar } from "./ui.js?v=20261206-v10-cpanel-repair-1";

const strings = {
    save:["Save changes","Запази промените"],add:["Add","Добави"],remove:["Remove","Премахни"],
    edit:["Edit","Редактирай"],loading:["Loading…","Зареждане…"],try:["Try again","Опитай отново"],
    empty:["Nothing here yet","Тук още няма съдържание"],
    title:["Title","Заглавие"],description:["Description","Описание"],settings:["Settings","Настройки"],
    calendar:["Calendar","Календар"],event:["Event","Събитие"],events:["Events","Събития"],
    worlds:["Worlds","Светове"],duo:["Duo Space","Duo Space"],team:["Find your team","Намери отбор"],
    notifications:["Notifications","Известия"],aura:["AURA Companion","AURA Companion"],
    error:["The server could not complete this action. Check the API health report and PHP error log.","Сървърът не успя да изпълни действието. Провери API health check и PHP error log."],
    connection_failed:["The AUREON API could not be reached. Check the API route and hosting error log.","API на AUREON не може да бъде достигнато. Провери API маршрута и хостинг error log."],
    api_http_404:["The requested API route was not found. Check the cPanel rewrite rules.","API маршрутът не е намерен. Провери rewrite правилата в cPanel."],
    api_http_500:["The PHP API returned an internal server error. Check the hosting PHP error log.","PHP API върна вътрешна сървърна грешка. Провери PHP error log в хостинга."],
    api_http_503:["The API is unavailable because a server dependency or migration is missing.","API не е достъпно заради липсваща сървърна зависимост или миграция."],
    api_invalid_response:["The API returned a non-JSON response. Check PHP errors and rewrite rules.","API върна невалиден отговор. Провери PHP грешките и rewrite правилата."],
    schema_missing:["The database schema is incomplete. Open the API health check and apply only missing migrations.","Структурата на базата е непълна. Отвори API health check и приложи само липсващите миграции."],
    migration_016_required:["Channel management needs migration 016_channel_management.sql.","Управлението на каналите изисква миграция 016_channel_management.sql."],
    migration_018_required:["Community stickers need migration 018_community_stickers.sql.","Стикерите в общностите изискват миграция 018_community_stickers.sql."],
    last_admin:["A community must keep at least one owner or administrator.","Общността трябва да има поне един собственик или администратор."],
    last_channel:["A community must keep at least one channel.","Общността трябва да запази поне един канал."],
    no_move:["This item cannot be moved any further.","Този елемент не може да бъде преместен повече в тази посока."],
    protected_channel:["The default channel cannot be changed or removed.","Основният канал не може да бъде променян или премахван."],
    protected_role:["This system role is protected.","Тази системна роля е защитена."],
    self_role_change:["You cannot change your own role assignment.","Не можеш да променяш собственото си назначение на роля."],
    invalid_signature:["The payment provider signature could not be verified. No payment state was changed.","Подписът от платежния доставчик не можа да бъде проверен. Състоянието на плащането не е променено."],
    database_operation_failed:["The database operation failed. Check migration status and PHP error log.","Операцията в базата не успя. Провери миграциите и PHP error log."],
    migration_019_required:["Community editing needs migration 019_community_roles_permissions.sql.","Редакцията на общности изисква миграция 019_community_roles_permissions.sql."],
    migration_020_required:["Community attachments need migration 020_community_attachments.sql.","Прикачените файлове в общности изискват миграция 020_community_attachments.sql."],
    migration_023_required:["Events and workspace modules need migration 023_aureon_workspace.sql.","Събитията и модулите на работното пространство изискват миграция 023_aureon_workspace.sql."],
    migration_016_017_required:["Channel management needs migrations 016 and 017.","Управлението на каналите изисква миграции 016 и 017."],
    pins_migration_required:["Orbit pins need migration 015_workspace_pins.sql.","Orbit изисква миграция 015_workspace_pins.sql."],
    pinboard_migration_required:["Message pinning needs migration 022_message_pinboard.sql.","Закачането на съобщения изисква миграция 022_message_pinboard.sql."],
    server_internal_error:["AUREON encountered an internal server error. Check the hosting PHP error log.","AUREON срещна вътрешна сървърна грешка. Провери PHP error log."],
    api_timeout:["The API did not respond within 12 seconds. Check PHP/MySQL availability.","API не отговори до 12 секунди. Провери PHP и MySQL."],
    database_unreachable:["The MySQL server could not be reached. Check the cPanel database host.","MySQL сървърът не е достъпен. Провери DB host в cPanel."],
    database_access_denied:["The database user has no access. Check cPanel database privileges.","Потребителят на базата няма достъп. Провери правата в cPanel."],
    database_not_found:["The configured database was not found. Check the full cPanel database name.","Конфигурираната база не е намерена. Провери пълното име в cPanel."],
    php_extension_missing:["A required PHP extension is disabled. Enable pdo_mysql, mbstring and fileinfo.","Липсва PHP разширение. Активирай pdo_mysql, mbstring и fileinfo."],
    server_config_error:["The private PHP configuration could not be loaded. Check its location and syntax.","Частната PHP конфигурация не може да се зареди. Провери местоположението и синтаксиса ѝ."],
    server_setup_error:["The private PHP backend modules could not be found. Check the cPanel folder structure.","Частните PHP backend модули не са намерени. Провери структурата в cPanel."],
    csrf:["The session expired. Reload the page and try again.","Сесията е изтекла. Презареди страницата и опитай отново."],
    unauthenticated:["Sign in again to continue.","Влез отново, за да продължиш."],
    file_too_large:["The selected file is too large.","Избраният файл е твърде голям."],
    not_available:["This service or storage location is not available.","Тази услуга или хранилище не е достъпно."],
    not_found:["This content is unavailable or you do not have access.","Съдържанието не е достъпно или нямаш достъп до него."],
    forbidden:["You do not have permission for this action.","Нямаш разрешение за това действие."],
    invalid_input:["Check the values you entered.","Провери въведените стойности."],
    conflict:["This action conflicts with the current state.","Действието не е съвместимо с текущото състояние."],
    rate_limited:["Too many requests. Wait a moment and try again.","Твърде много заявки. Изчакай и опитай отново."],
    integration_disabled:["The integration is not configured on this server.","Интеграцията не е конфигурирана на този сървър."],
    provider_error:["The provider did not return a response. Try again later.","Доставчикът не върна резултат. Опитай по-късно."],
    room_full:["This voice room has reached capacity.","Гласовата стая е запълнена."],
};
const eventStatus={going:["Going","Ще присъствам"],interested:["Interested","Интересувам се"],declined:["Not going","Няма да присъствам"]};
const exhibitKinds={collection:["Collection","Колекция"],relic:["Relic","Реликва"],moment:["Moment","Момент"],achievement:["Achievement","Постижение"]};
const duoKinds={goal:["Goal","Цел"],moment:exhibitKinds.moment,collection:exhibitKinds.collection};
const noticeKinds={friend:["Connections","Връзки"],message:["Messages","Съобщения"],mention:["Mentions","Споменавания"],circle:["Communities","Общности"],room:["Live rooms","Стаи на живо"],event:strings.events,system:["System","Система"]};

export function useWorkspaceApi(path) {
    const [result,setResult]=useState(null);
    const [error,setError]=useState("");
    const [busy,setBusy]=useState(false);
    const [refresh,setRefresh]=useState(0);
    const operation=useRef(0);
    const locked=useRef(false);
    useEffect(()=>{
        const n=++operation.current;
        setResult(null); setError(""); setBusy(false); locked.current=false;
        if (path) workspaceRequest(path).then(value=>{if(n===operation.current)setResult(value);},e=>{if(n===operation.current)setError(e.message);});
        return ()=>{operation.current++;};
    },[path,refresh]);
    async function mutate(form,address=path) {
        if (locked.current || !address) return null;
        locked.current=true;
        const n=++operation.current;
        setBusy(true); setError("");
        try {
            const value=await workspaceRequest(address,form);
            if(n===operation.current) setResult(value);
            return value;
        } catch(e) {
            if(n===operation.current)setError(e.message);
            return null;
        } finally {
            if(n===operation.current) { locked.current=false; setBusy(false); }
        }
    }
    return {result,error,busy,mutate,retry:()=>setRefresh(n=>n+1)};
}
export function Module({label,title,detail,icon:Icon=Waypoints,actions,variant="",children}) {
    return jsxs("div",{className:`obs-module ${variant}`,children:[
        jsxs("header",{className:"obs-module-hero",children:[jsxs("p",{className:"obs-eyebrow",children:[jsx(Icon,{size:15}),label]}),jsx("h1",{children:title}),detail && jsx("p",{children:detail}),actions && jsx("div",{className:"obs-module-actions",children:actions})]}),
        children,
    ]});
}
export function Status({api,empty=false,emptyText,children}) {
    const {t}=useApp();
    return jsxs(Fragment,{children:[
        api.error && jsxs("div",{className:"obs-module-status",role:"alert",children:[t(strings[api.error] ?? strings.error),!api.result && jsx("button",{type:"button",className:"obs-button",onClick:api.retry,children:t(strings.try)})]}),
        !api.result && !api.error && jsx("p",{className:"obs-module-status",role:"status",children:t(strings.loading)}),
        api.result && empty && jsx("p",{className:"obs-module-status",children:emptyText ?? t(strings.empty)}),
        api.result && children,
    ]});
}
export function Field({label,name,value,type="text",options,placeholder,max=100,required=false}) {
    const {t}=useApp();
    const input=options ? jsx("select",{name,defaultValue:value,required,children:Object.entries(options).map(([key,label])=>jsx("option",{value:key,children:t(label)},key))}) :
        type==="textarea" ? jsx("textarea",{name,defaultValue:value,maxLength:max,required,placeholder,rows:3}) :
        jsx("input",{name,type,defaultValue:type==="file" ? undefined : value,maxLength:max,required,placeholder,accept:type==="file" ? "image/png,image/jpeg,image/gif,image/webp" : undefined});
    return jsxs("label",{className:"obs-field",children:[t(label),input]});
}
export function Form({api,onSubmit,children,label=strings.save,reset=false}) {
    const {t}=useApp();
    return jsxs("form",{className:"obs-form",onSubmit:async e=>{
        e.preventDefault();
        const form=e.currentTarget;
        const value=await onSubmit(Object.fromEntries(new FormData(form)));
        if(value && reset)form.reset();
    },children:[children,jsx("button",{type:"submit",disabled:api.busy,className:"obs-button bright",children:t(label)})]});
}
function localInput(date) {
    if (!date) return undefined;
    const d=new Date(date);
    return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);
}
const noCircle=["Network event","Събитие в мрежата"];
export function Events() {
    const {t,data,lang}=useApp();
    const nav=useNavigate();
    const [params,setParams]=useSearchParams();
    const {eventId}=useParams();
    const base="/events";
    const api=useWorkspaceApi(eventId ? `${base}/${eventId}` : base);
    const compose=params.get("compose")==="1";
    const mode=params.get("view")==="calendar" ? "calendar" : "list";
    const event=api.result?.event;
    const collection=api.result?.events ?? [];
    const [uploadError,setUploadError]=useState("");
    const [uploading,setUploading]=useState(false);
    const editable=compose && (!eventId || (event?.can_manage && !event.cancelled_at));
    const dateFmt=new Intl.DateTimeFormat(lang,{dateStyle:"medium",timeStyle:"short"});
    const fmt=new Intl.DateTimeFormat(lang,{month:"short",day:"numeric"});
    const createCircle=Object.fromEntries([["",noCircle],...data.circles.filter(c=>c.joined && c.permissions?.send_announcements !== false).map(c=>[c.id,c.name])]);
    const friends=Object.fromEntries(data.people.filter(p=>data.relationships[p.id]==="friend").map(p=>[p.id,p.name]));
    function map(location) { return `https://www.openstreetmap.org/search?query=${encodeURIComponent(location)}`; }
    return jsxs(Module,{label:t("ON THE HORIZON","НА ХОРИЗОНТА"),title:t(strings.events),detail:t("Plan a gathering, RSVP, or see what your communities are hosting.","Планирай среща, потвърди участие или виж събитията на своите общности."),icon:CalendarDays,variant:"obs-events",actions:[
        eventId ? jsxs(Link,{className:"obs-button",to:base,children:[jsx(ArrowLeft,{size:16}),t(strings.events)]},"back") :
            jsx("button",{type:"button",className:"obs-button",onClick:()=>setParams(mode==="list"?{view:"calendar"}:{}),children:t(mode==="list"?strings.calendar:["Event list","Списък със събития"])},"calendar"),
        !compose && jsx(Link,{className:"obs-button bright",to:eventId && event?.can_manage && !event.cancelled_at ? `${base}/${eventId}?compose=1` : `${base}?compose=1`,children:eventId && event?.can_manage && !event.cancelled_at ? t(strings.edit) : t("Create event","Създай събитие")},"edit"),
    ],children:[
        editable && jsxs("section",{className:"obs-module-panel",children:[
            jsx("h2",{children:event ? t(strings.edit) : t("New event","Ново събитие")}),
            (uploading || uploadError) && jsx("p",{role:uploadError?"alert":"status",children:uploadError?t(strings[uploadError]??strings.invalid_input):t(strings.loading)}),
            jsxs(Form,{api:{busy:api.busy||uploading},onSubmit:async fields=>{
                if(uploading || !fields.starts_at) return null;
                setUploading(true);setUploadError("");
                try {
                    const image=fields.image?.size ? await uploadAttachment(fields.image) : null;
                    const result=await api.mutate({
                        op:"save",title:fields.title,description:fields.description,starts_at:new Date(fields.starts_at).toISOString(),
                        circle_id:fields.circle_id,location:fields.location,online_url:fields.online_url,
                        ...(image ? {image_id:image.url.split("/").pop()} : {}),
                    });
                    if(result)nav(`/events/${result.event.id}`);
                    return result;
                } catch(e) { setUploadError(e.message); return null; }
                finally {setUploading(false);}
            },children:[
                jsx(Field,{label:strings.title,name:"title",value:event?.title,required:true}),
                jsx(Field,{label:strings.description,name:"description",type:"textarea",max:1500,value:event?.description}),
                jsx("div",{className:"obs-form-grid",children:jsxs(Fragment,{children:[
                    jsx(Field,{label:["Date and time","Дата и час"],name:"starts_at",type:"datetime-local",value:localInput(event?.starts_at),required:true}),
                    !event && jsx(Field,{label:["Community","Общност"],name:"circle_id",options:createCircle,value:params.get("circle")??""}),
                    jsx(Field,{label:["Location","Място"],name:"location",max:180,value:event?.location}),
                    jsx(Field,{label:["Online link (HTTPS)","Онлайн връзка (HTTPS)"],name:"online_url",type:"url",max:600,value:event?.online_url}),
                    jsx(Field,{label:["Image","Изображение"],name:"image",type:"file"}),
                ]})}),
            ]}),
        ]}),
        jsx(Status,{api,empty:!eventId&&!collection.length&&!compose,emptyText:t("No events on the calendar yet.","Все още няма събития в календара."),children:event ? jsxs("article",{className:"obs-module-panel obs-event-detail",children:[
            event.image && jsx("img",{src:event.image,alt:"",className:"obs-event-image"}),
            jsxs("div",{className:"obs-event-detail-body",children:[
                jsxs("p",{className:"obs-eyebrow",children:[jsx(CalendarDays,{size:15}),dateFmt.format(new Date(event.starts_at))]}),
                jsx("h2",{children:event.title}),jsx("p",{className:"obs-prewrap",children:event.description}),
                jsxs("div",{className:"obs-actions",children:[
                    event.location && jsxs("a",{href:map(event.location),rel:"noreferrer",target:"_blank",className:"obs-button",children:[jsx(MapPin,{size:16}),event.location]}),
                    event.online_url && jsxs("a",{href:event.online_url,rel:"noreferrer",target:"_blank",className:"obs-button",children:[jsx(Link2,{size:16}),t("Online location","Онлайн локация")]}),
                    jsx(Link,{className:"obs-button",to:`/profile/${event.owner_id}`,children:t("Organizer","Организатор")}),
                ]}),
                event.cancelled_at ? jsx("p",{role:"status",children:t("This event was cancelled.","Събитието е отменено.")}) :
                    new Date(event.starts_at).getTime()>Date.now() && jsxs(Fragment,{children:[
                        jsx("div",{className:"obs-actions",role:"group","aria-label":"RSVP",children:Object.entries(eventStatus).map(([code,label])=>jsx("button",{type:"button",className:`obs-button${event.rsvp===code?" bright":""}`,"aria-pressed":event.rsvp===code,disabled:api.busy,onClick:()=>api.mutate({op:"rsvp",response:code}),children:t(label)},code))}),
                        event.can_manage && jsxs("div",{className:"obs-actions",children:[
                            Object.keys(friends).length>0 && jsx(Form,{api,label:["Invite","Покани"],onSubmit:f=>api.mutate({op:"invite",target:f.target}),children:jsx(Field,{label:["Friend","Приятел"],name:"target",options:friends,required:true})}),
                            jsx("button",{type:"button",className:"obs-button danger",disabled:api.busy,onClick:()=>window.confirm(t("Cancel this event?","Да се отмени ли събитието?")) && api.mutate({op:"cancel"}),children:t("Cancel event","Отмени събитието")}),
                        ]}),
                    ]}),
                jsx("h3",{children:t("Participants","Участници")}),
                jsx("p",{children:event.participants?.length ? event.participants.map(person=>jsx(Link,{to:`/profile/${person.id}`,className:"obs-tag",children:person.name},person.id)) : t(strings.empty)}),
            ]}),
        ]}) : jsx("div",{className:mode==="calendar"?"obs-calendar":"obs-list",children:collection.map(e=>jsxs(Link,{className:"obs-list-row",to:`${base}/${e.id}`,children:[
            jsx("span",{className:"obs-calendar-day",children:fmt.format(new Date(e.starts_at))}),
            jsxs("span",{children:[jsx("strong",{children:e.title}),jsx("small",{children:e.cancelled_at?t("Cancelled","Отменено"):dateFmt.format(new Date(e.starts_at))})]}),
            jsxs("span",{className:"obs-tag",children:[jsx(UsersRound,{size:14}),e.going]}),jsx(ArrowRight,{size:17}),
        ]},e.id))})}),
    ]});
}

const worldThemes={eclipse:["Eclipse","Затъмнение"],nebula:["Nebula","Мъглявина"],aurora:["Aurora","Аврора"]};
const visibility={private:["Only me","Само аз"],friends:["Friends","Приятели"],public:["All AUREON members","Всички потребители на AUREON"]};
export function World() {
    const {handle}=useParams();
    const {t,data}=useApp();
    const owner=handle ?? data.me.handle;
    const api=useWorkspaceApi(`/worlds/${encodeURIComponent(owner)}`);
    const world=api.result?.world, person=api.result?.owner;
    const [editing,setEditing]=useState(false);
    const [share,setShare]=useState("");
    return jsxs(Module,{label:t("PERSONAL SPACE","ЛИЧНО ПРОСТРАНСТВО"),title:world?.title || t(strings.worlds),detail:world?.introduction || t("A place for the things that feel like you.","Място за нещата, които те описват."),icon:Globe2,variant:`obs-world world-${world?.theme??"eclipse"}`,actions:[
        api.result?.mine && jsx("button",{type:"button",className:"obs-button bright",onClick:()=>setEditing(!editing),children:t(editing?["Close editor","Затвори редактора"]:world?strings.edit:["Create your world","Създай свой свят"])},"edit"),
        world && world.visibility!=="private" && jsx("button",{type:"button",className:"obs-button",onClick:async()=>{
            const url=new URL(`/worlds/${encodeURIComponent(owner)}`,window.location.origin).href;
            try { await navigator.clipboard.writeText(url);setShare(t("Link copied.","Връзката е копирана.")); }
            catch { setShare(url); }
        },children:t("Copy link","Копирай връзка")},"share"),
    ],children:jsx(Status,{api,children:jsxs(Fragment,{children:[
        share && jsx("p",{className:"obs-module-status",role:"status",children:share}),
        person && jsxs("div",{className:"obs-world-id",children:[
            jsx(Avatar,{person}),jsxs("span",{children:[jsx("small",{children:t("PROFILE","ПРОФИЛ")}),jsx("strong",{children:person.name}),jsx("span",{children:`@${person.handle}`})]}),
            jsx(Link,{to:`/profile/${person.id}`,className:"obs-button",children:t("Profile","Профил")}),
        ]}),
        editing && jsxs("section",{className:"obs-module-panel",children:[
            jsx("h2",{children:t("World builder","Редактор на света")}),
            jsxs(Form,{api,onSubmit:async f=>{const r=await api.mutate({op:"save",...f});if(r)setEditing(false);return r;},children:[
                jsx(Field,{label:strings.title,name:"title",value:world?.title,required:true,max:80}),
                jsx(Field,{label:["Introduction","Представяне"],name:"introduction",type:"textarea",value:world?.introduction,max:400}),
                jsxs("div",{className:"obs-form-grid",children:[
                    jsx(Field,{label:["Theme","Тема"],name:"theme",options:worldThemes,value:world?.theme}),
                    jsx(Field,{label:["Access","Достъп"],name:"visibility",options:visibility,value:world?.visibility}),
                    jsx(Field,{label:["Favorite games","Любими игри"],name:"games",value:world?.games,max:200}),
                    jsx(Field,{label:["Music","Музика"],name:"music",value:world?.music,max:200}),
                ]}),
            ]}),
        ]}),
        world && jsxs("section",{className:"obs-world-exhibits",children:[
            (world.games||world.music) && jsxs("div",{className:"obs-tags",children:[world.games&&jsx("span",{className:"obs-tag",children:world.games}),world.music&&jsx("span",{className:"obs-tag",children:world.music})]}),
            jsx("h2",{children:t("Exhibits","Експонати")}),
            jsx("div",{className:"obs-exhibit-grid",children:api.result.exhibits.map(item=>jsxs("article",{className:"obs-exhibit",children:[
                jsx("small",{children:t(exhibitKinds[item.kind])}),jsx("h3",{children:item.title}),jsx("p",{children:item.description}),
                api.result.mine && jsx("button",{type:"button",className:"obs-plain",disabled:api.busy,"aria-label":t(strings.remove),onClick:()=>api.mutate({op:"remove",id:item.id}),children:jsx(Trash2,{size:16})}),
            ]},item.id))}),
            api.result.mine && jsx("details",{className:"obs-module-panel",children:jsxs(Fragment,{children:[
                jsx("summary",{children:t("Add an exhibit","Добави експонат")}),
                jsxs(Form,{api,onSubmit:f=>api.mutate({op:"exhibit",...f}),label:strings.add,reset:true,children:[
                    jsx(Field,{label:strings.title,name:"title",required:true,max:80}),
                    jsx(Field,{label:strings.description,name:"description",max:300}),
                    jsx(Field,{label:["Type","Вид"],name:"kind",options:exhibitKinds}),
                ]}),
            ]})}),
        ]}),
    ]})}),
    });
}

export function Duo() {
    const {friendId}=useParams();
    const {data,t}=useApp();
    const api=useWorkspaceApi(friendId?`/duo/${friendId}`:null);
    const friends=data.people.filter(p=>data.relationships[p.id]==="friend");
    return jsx(Module,{label:t("TWO PERSON SPACE","ПРОСТРАНСТВО ЗА ДВАМА"),title:api.result?.friend?.name ? `${t(strings.duo)} · ${api.result.friend.name}` : t(strings.duo),detail:t("Keep the moments, goals and collections you share with a friend.","Запазете общите си моменти, цели и колекции."),icon:UsersRound,variant:"obs-duo",actions:friendId && jsx(Link,{className:"obs-button",to:"/duo",children:t("Choose another friend","Избери друг приятел")}),children:friendId ?
        jsx(Status,{api,children:jsxs(Fragment,{children:[
            jsx("div",{className:"obs-list",children:api.result?.entries.map(item=>jsxs("article",{className:"obs-list-row",children:[
                jsx("span",{className:"obs-tag",children:t(duoKinds[item.kind])}),
                jsxs("span",{children:[jsx("strong",{children:item.title}),jsx("small",{children:item.description})]}),
                item.kind==="goal" && jsx("button",{type:"button",className:"obs-button","aria-pressed":!!Number(item.completed),disabled:api.busy,onClick:()=>api.mutate({op:"toggle",id:item.id}),children:Number(item.completed)?t("Completed","Завършена"):t("Complete","Завърши")}),
                item.author_id===data.me.id && jsx("button",{type:"button",className:"obs-plain","aria-label":t(strings.remove),disabled:api.busy,onClick:()=>api.mutate({op:"remove",id:item.id}),children:jsx(Trash2,{size:16})}),
            ]},item.id))}),
            jsxs("section",{className:"obs-module-panel",children:[
                jsx("h2",{children:t("Add to Duo Space","Добави в Duo Space")}),
                jsxs(Form,{api,onSubmit:f=>api.mutate({op:"add",...f}),label:strings.add,reset:true,children:[
                    jsx(Field,{label:strings.title,name:"title",required:true}),
                    jsx(Field,{label:strings.description,name:"description",max:400}),
                    jsx(Field,{label:["Type","Вид"],name:"kind",options:duoKinds}),
                ]}),
            ]}),
        ]})}) : jsx("div",{className:"obs-list",children:friends.length?friends.map(p=>jsxs(Link,{to:`/duo/${p.id}`,className:"obs-list-row",children:[jsx(Avatar,{person:p}),jsx("strong",{children:p.name}),jsx(ArrowRight,{size:17})]},p.id)):jsx(Link,{to:"/friends",className:"obs-button",children:t("Find friends","Намери приятели")})})});
}

const teamFields={game:[["Game","Игра"],100],skill:[["Skill level","Ниво"],60],region:[["Region","Регион"],60],game_mode:[["Game mode","Режим"],60],availability:[["Availability","Свободно време"],160],interests:[["Interests","Интереси"],180]};
export function Teams() {
    const {t}=useApp();
    const [params,setParams]=useSearchParams();
    const query=params.toString();
    const api=useWorkspaceApi(`/teams${query?`?${query}`:""}`);
    return jsxs(Module,{label:t("MATCHMAKING","ТЪРСЕНЕ НА ОТБОР"),title:t(strings.team),detail:t("Find people who play the way you play.","Намери хора, които играят като теб."),icon:Gamepad2,variant:"obs-gaming",actions:jsx(Link,{to:"/gaming",className:"obs-button",children:t("Gaming hub","Гейминг център")}),children:[
        jsxs(Form,{api:{busy:false},label:["Search","Търси"],onSubmit:f=>setParams(Object.fromEntries(Object.entries(f).filter(([,v])=>v))),children:[
            jsx(Field,{label:teamFields.game[0],name:"game",value:params.get("game")??""}),
            jsx(Field,{label:teamFields.region[0],name:"region",value:params.get("region")??"",max:60}),
        ]}),
        jsx(Status,{api,empty:!api.result?.cards?.length,emptyText:t("No players match these filters.","Няма играчи, които съвпадат с филтрите."),children:jsxs(Fragment,{children:[
            jsx("div",{className:"obs-list",children:api.result?.cards.map(card=>jsxs(Link,{className:"obs-list-row",to:`/profile/${card.owner_id}`,children:[
                jsx(Gamepad2,{size:20}),jsxs("span",{children:[jsx("strong",{children:card.name}),jsx("small",{children:[card.game,card.game_mode,card.skill,card.interests].filter(Boolean).join(" · ")}),jsx("small",{children:card.availability})]}),jsx("span",{className:"obs-tag",children:card.region}),
            ]},card.owner_id))}),
            jsxs("details",{className:"obs-module-panel",open:!api.result?.mine,children:[
                jsx("summary",{children:t("Your matchmaking card","Твоята карта за търсене на отбор")}),
                jsx(Form,{api,onSubmit:f=>api.mutate({op:"save",...f}),children:jsx("div",{className:"obs-form-grid",children:Object.entries(teamFields).map(([name,[label,max]])=>jsx(Field,{label,name,max,value:api.result?.mine?.[name],required:name!=="interests"},name))})}),
                api.result?.mine && jsx("button",{type:"button",className:"obs-button danger",disabled:api.busy,onClick:()=>api.mutate({op:"remove"}),children:t(strings.remove)}),
            ]}),
        ]})}),
    ]});
}

export function NoticeCenter() {
    const {t,lang}=useApp();
    const api=useWorkspaceApi("/notification-center");
    const [kind,setKind]=useState("");
    const [unread,setUnread]=useState(false);
    const rows=api.result?.items.filter(n=>(!kind||n.kind===kind)&&(!unread||!Number(n.is_read)))??[];
    const fmt=new Intl.DateTimeFormat(lang,{dateStyle:"medium",timeStyle:"short"});
    return jsxs(Module,{label:t("INCOMING SIGNALS","ВХОДЯЩИ СИГНАЛИ"),title:t(strings.notifications),detail:t("See what needs your attention and choose which signals reach you.","Виж какво изисква внимание и избери кои сигнали да достигат до теб."),icon:Bell,actions:api.result&&jsx("button",{type:"button",className:"obs-button",disabled:api.busy,onClick:()=>api.mutate({op:"all"}),children:t("Mark all as read","Маркирай всички като прочетени")}),children:[
        jsx(Status,{api,empty:!rows.length,children:jsxs(Fragment,{children:[
            jsx("div",{className:"obs-actions",children:jsxs(Fragment,{children:[
                jsx("select",{"aria-label":t("Category","Категория"),value:kind,onChange:e=>setKind(e.target.value),children:[jsx("option",{value:"",children:t("All categories","Всички категории")},"all"),...Object.entries(noticeKinds).map(([key,label])=>jsx("option",{value:key,children:t(label)},key))]}),
                jsx("button",{type:"button",className:`obs-button${unread?" bright":""}`,"aria-pressed":unread,onClick:()=>setUnread(!unread),children:t("Unread","Непрочетени")}),
            ]})}),
            jsx("div",{className:"obs-list",children:rows.map(n=>jsxs("article",{className:`obs-list-row${Number(n.is_read)?"":" unread"}`,children:[
                jsx(Bell,{size:18}),jsxs(Link,{to:/^\/(?!\/)/.test(n.href)?n.href:"/notifications",onClick:()=>{if(!Number(n.is_read))void api.mutate({op:"read",id:n.id});},children:[
                    jsx("strong",{children:t(n.title_en,n.title_bg)}),jsx("small",{children:n.detail}),jsx("small",{children:fmt.format(new Date(n.created_at.replace(" ","T")+"Z"))}),
                ]}),
                !Number(n.is_read)&&jsx("button",{type:"button",className:"obs-plain","aria-label":t("Mark as read","Маркирай като прочетено"),onClick:()=>api.mutate({op:"read",id:n.id}),children:jsx(Check,{size:17})}),
            ]},n.id))}),
            api.result&&jsxs("details",{className:"obs-module-panel",children:[
                jsx("summary",{children:t("Notification preferences","Настройки на известията")}),
                jsxs("div",{className:"obs-actions",children:[
                    jsxs("button",{type:"button",className:"obs-button","aria-pressed":api.result.dnd,disabled:api.busy,onClick:()=>api.mutate({op:"preferences",dnd:!api.result.dnd,muted:api.result.muted}),children:[jsx(BellOff,{size:17}),t("Do not disturb","Не безпокой")] }),
                    jsx("small",{children:t("Do not disturb hides unread alerts in the navigation. Muted categories stop generating new notifications.","Режимът „Не безпокой“ скрива броячите в навигацията. Заглушените категории не създават нови известия.")}),
                ]}),
                jsx("div",{className:"obs-actions",children:Object.entries(noticeKinds).map(([key,label])=>jsx("button",{type:"button",className:`obs-button${api.result.muted.includes(key)?" bright":""}`,"aria-pressed":api.result.muted.includes(key),disabled:api.busy,onClick:()=>api.mutate({op:"preferences",dnd:api.result.dnd,muted:api.result.muted.includes(key)?api.result.muted.filter(x=>x!==key):[...api.result.muted,key]}),children:t(label)},key))}),
            ]}),
        ]})}),
    ]});
}

const aiModes={chat:["Chat","Разговор"],translate:["Translate","Превод"],summarize:["Summarize","Обобщи"],write:["Help me write","Помощ при писане"],ideas:["Ideas","Идеи"],events:["Plan an event","Планирай събитие"],community:["Community help","Помощ за общност"]};
export function Aura() {
    const {t,data,lang}=useApp();
    const {chatId}=useParams();
    const nav=useNavigate();
    const [turns,setTurns]=useState({});
    const api=useWorkspaceApi("/aura");
    const history=turns[chatId] ?? data.chats.find(c=>c.id===chatId)?.messages ?? [];
    const enabled=api.result?.enabled ?? !!api.result?.chat;
    return jsx(Module,{label:t("INTELLIGENCE","ИНТЕЛИГЕНТНОСТ"),title:t(strings.aura),detail:t("An assistant for conversations, writing, translations and planning.","Помощник за разговори, писане, превод и планиране."),icon:Sparkles,variant:"obs-aura",children:
        jsx(Status,{api,children:jsxs("div",{className:"obs-aura-grid",children:[
            jsxs("aside",{className:"obs-module-panel",children:[
                jsx(Link,{className:"obs-button",to:"/intelligence",children:t("New chat","Нов разговор")}),
                ...data.chats.map(chat=>jsx(Link,{className:"obs-chat-link",to:`/intelligence/${chat.id}`,children:chat.title || t("Chat","Разговор")},chat.id)),
                (api.result?.usage??[]).slice(0,7).map(day=>jsxs("p",{className:"obs-chat-usage",children:[day.day," · ",day.calls," ",t("requests","заявки")," · ",Number(day.input_tokens)+Number(day.output_tokens)," ",t("tokens","токена")]},day.day)),
            ]}),
            jsxs("section",{className:"obs-module-panel",children:[
                !enabled && jsx("p",{role:"status",children:t(strings.integration_disabled)}),
                jsx("div",{className:"obs-turns","aria-live":"polite",children:history.map((turn,index)=>jsxs("article",{className:`obs-turn ${turn.role}`,children:[jsx("strong",{children:turn.role==="assistant"?"AURA":t("You","Ти")}),jsx("p",{className:"obs-prewrap",children:turn.text})]},index))}),
                enabled && jsxs(Form,{api,label:["Send","Изпрати"],reset:true,onSubmit:async f=>{
                    const result=await api.mutate({...f,chat:chatId,language:lang});
                    if(result) {
                        setTurns(current=>({...current,[result.chat]:[...history,{role:"user",text:f.text},{role:"assistant",text:result.answer}]}));
                        if(chatId!==result.chat)nav(`/intelligence/${result.chat}`);
                    }
                    return result;
                },children:[
                    jsx(Field,{label:["Mode","Режим"],name:"mode",options:aiModes}),
                    jsx(Field,{label:["Your message","Твоето съобщение"],name:"text",type:"textarea",max:6000,required:true}),
                ]}),
            ]}),
        ]})}),
    });
}
