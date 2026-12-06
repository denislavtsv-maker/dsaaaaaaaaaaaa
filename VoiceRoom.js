import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { AudioLines, Headphones, Mic, MicOff, Radio, X } from "lucide-react";
import { workspaceRequest } from "./api.js?v=20261206-v10-cpanel-repair-1";
import { useApp } from "./state.js?v=20261206-v10-cpanel-repair-1";
import { Status, useWorkspaceApi } from "./WorkspaceV8.js?v=20261206-v10-cpanel-repair-1";

function RemoteAudio({stream}) {
    const audio=useRef(null);
    useEffect(()=>{
        const element=audio.current;
        if(!element)return;
        element.srcObject=stream;
        void element.play().catch(()=>{});
        return ()=>{element.srcObject=null;};
    },[stream]);
    return jsx("audio",{ref:audio,controls:true,autoPlay:true});
}

export function VoiceRoom({room}) {
    const {t}=useApp();
    const path=`/live/${room.id}/signal`;
    const api=useWorkspaceApi(path);
    const current=useRef(null);
    const initiating=useRef(false);
    const [mode,setMode]=useState("");
    const [starting,setStarting]=useState(false);
    const [muted,setMuted]=useState(false);
    const [error,setError]=useState("");
    const [streams,setStreams]=useState({});
    const active=api.result?.enabled && room.joined;
    function close(state=current.current) {
        if (!state) return;
        // Cancel both an active and an in-flight start on route/room change.
        state.closed=true;
        clearTimeout(state.timer);
        state.local?.getTracks().forEach(track=>track.stop());
        state.pcs.forEach(({pc})=>pc.close());
        if(state.peer)void workspaceRequest(state.path,{op:"stop",peer:state.peer}).catch(()=>{});
        if(current.current===state)current.current=null;
    }
    useEffect(()=>()=>close(),[path,active]);
    useEffect(()=>{
        if(!active){setStreams({});setMode("");setMuted(false);setStarting(false);}
    },[active]);
    function hangUp() { close();setStreams({});setMode("");setMuted(false); }
    async function start(speaker) {
        if(initiating.current || current.current)return;
        initiating.current=true;setStarting(true);setError("");
        const state={local:null,pcs:new Map(),peer:null,closed:false,path,timer:0};
        current.current=state;
        try {
            if (!globalThis.RTCPeerConnection || (speaker && !navigator.mediaDevices?.getUserMedia)) throw new Error("browser");
            if (speaker) state.local=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
            if (state.closed) {state.local?.getTracks().forEach(track=>track.stop());return;}
            const {peer,iceServers}=await workspaceRequest(path,{op:"start"});
            state.peer=peer;
            if (state.closed){close(state);return;}
            setMode(speaker?"speaker":"listener");
            let cursor="0", failures=0;
            const send=(target,kind,payload)=>workspaceRequest(path,{op:"signal",peer,target,kind,payload});
            function connection(target,offerer) {
                if(state.pcs.has(target)) return state.pcs.get(target);
                const pc=new RTCPeerConnection({iceServers,iceTransportPolicy:"relay"});
                const conn={pc,pending:[]};
                state.pcs.set(target,conn);
                state.local?.getAudioTracks().forEach(track=>pc.addTrack(track,state.local));
                if(!state.local && offerer)pc.addTransceiver("audio",{direction:"recvonly"});
                pc.onicecandidate=e=>{if(!state.closed && e.candidate)void send(target,"candidate",e.candidate.toJSON()).catch(()=>{});};
                pc.ontrack=e=>{if(!state.closed)setStreams(prev=>({...prev,[target]:e.streams[0] ?? new MediaStream([e.track])}));};
                pc.onconnectionstatechange=()=>{
                    if(pc.connectionState==="failed" && !state.closed)setError("connection");
                };
                return conn;
            }
            async function poll() {
                if(state.closed)return;
                try {
                    const snapshot=await workspaceRequest(`${path}?peer=${peer}&cursor=${cursor}`);
                    if(state.closed)return;
                    failures=0;
                    for(const [target,conn] of state.pcs)if(!snapshot.peers.includes(target)){
                        conn.pc.close();state.pcs.delete(target);
                        setStreams(prev=>Object.fromEntries(Object.entries(prev).filter(([key])=>key!==target)));
                    }
                    for(const signal of snapshot.signals) {
                        const target=signal.from_peer;
                        const value=JSON.parse(signal.payload);
                        const conn=connection(target,peer<target);
                        const {pc}=conn;
                        try {
                            if(signal.kind==="candidate"){
                                if(pc.remoteDescription)await pc.addIceCandidate(value);
                                else conn.pending.push(value);
                            } else {
                                await pc.setRemoteDescription(value);
                                for(const ice of conn.pending.splice(0))await pc.addIceCandidate(ice);
                                if(signal.kind==="offer"){
                                    await pc.setLocalDescription(await pc.createAnswer());
                                    await send(target,"answer",pc.localDescription.toJSON());
                                }
                            }
                        } catch { if(!state.closed)setError("connection"); }
                    }
                    for(const target of snapshot.peers){
                        if(peer<target && !state.pcs.has(target)){
                            const {pc}=connection(target,true);
                            await pc.setLocalDescription(await pc.createOffer());
                            await send(target,"offer",pc.localDescription.toJSON());
                        }
                    }
                    cursor=snapshot.cursor;
                } catch(e) {
                    if(++failures>=4 && !state.closed){hangUp();setError(e.message);return;}
                }
                if(!state.closed)state.timer=setTimeout(poll,1600);
            }
            void poll();
        } catch(e) {
            if(!state.closed){close(state);setError(e.name==="NotAllowedError"?"permission":e.message);}
        } finally { initiating.current=false;setStarting(false); }
    }
    function toggleMic() {
        const next=!muted;
        current.current?.local?.getAudioTracks().forEach(track=>{track.enabled=!next;});
        setMuted(next);
    }
    const alerts={
        browser:t("This browser does not support secure voice.","Този браузър не поддържа защитена гласова връзка."),
        permission:t("Microphone permission was denied.","Достъпът до микрофона е отказан."),
        room_full:t("The voice stage has reached capacity.","Гласовата сцена е запълнена."),
        integration_disabled:t("Voice is not configured on this server.","Гласовата връзка не е конфигурирана на този сървър."),
        connection:t("A peer could not connect. Rejoin the voice stage to retry.","Връзката с участник не бе установена. Влез отново в гласовата сцена."),
    };
    return jsxs("section",{className:"obs-module-panel obs-voice",children:[
        jsxs("h2",{className:"obs-eyebrow",children:[jsx(AudioLines,{size:17}),t("VOICE STAGE","ГЛАСОВА СЦЕНА")]}),
        jsx(Status,{api,children:jsxs("div",{children:[
            !api.result?.enabled ? jsx("p",{children:alerts.integration_disabled}) :
                !room.joined ? jsx("p",{children:t("Join the room before opening audio.","Влез в стаята, преди да отвориш аудиовръзката.")}) :
                !mode ? jsxs("div",{className:"obs-actions",children:[
                    jsxs("button",{type:"button",className:"obs-button bright",disabled:starting,onClick:()=>start(false),children:[jsx(Headphones,{size:17}),t("Listen","Слушай")]}),
                    jsxs("button",{type:"button",className:"obs-button",disabled:starting,onClick:()=>start(true),children:[jsx(Mic,{size:17}),t("Speak","Говори")]}),
                ]}) : jsxs("div",{className:"obs-actions",children:[
                    jsx("span",{className:"obs-tag",children:mode==="speaker"?t("Speaker","Говорител"):t("Listener","Слушател")}),
                    mode==="speaker" && jsxs("button",{type:"button",className:"obs-button","aria-pressed":muted,onClick:toggleMic,children:[jsx(muted?MicOff:Mic,{size:17}),muted?t("Unmute","Включи микрофона"):t("Mute","Заглуши")]}),
                    jsxs("button",{type:"button",className:"obs-button",onClick:hangUp,children:[jsx(X,{size:17}),t("Disconnect audio","Прекъсни аудиовръзката")]}),
                    ...Object.entries(streams).map(([target,stream])=>jsx(RemoteAudio,{stream},target)),
                ]}),
            error && jsx("p",{role:"alert",children:alerts[error]??alerts.connection}),
        ]})}),
    ]});
}
