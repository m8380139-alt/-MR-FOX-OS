import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity, AppWindow, AudioLines, Battery, CalendarDays, Check, ChevronDown, Chrome,
  Code2, Download, File, FileAudio, FileImage, FileText, Folder, FolderOpen, Globe,
  HardDrive, Info, Laptop, Maximize2, Minus, Monitor, MoreHorizontal, Music2, Power,
  Search, Settings, Shield, Smartphone, Terminal as TerminalIcon, Volume2, Wifi, X,
  Zap, Play, Pause, Upload, ExternalLink, RefreshCw, Cpu, MemoryStick, Clock3
} from 'lucide-react';

const apps = [
  { id:'files', name:'File Explorer', icon:FolderOpen, tint:'orange' },
  { id:'settings', name:'Settings', icon:Settings, tint:'slate' },
  { id:'browser', name:'Web Browser', icon:Globe, tint:'blue' },
  { id:'terminal', name:'Terminal', icon:TerminalIcon, tint:'green' },
  { id:'music', name:'Music Player', icon:Music2, tint:'pink' },
  { id:'monitor', name:'System Monitor', icon:Activity, tint:'cyan' },
  { id:'about', name:'About MR FOX', icon:Info, tint:'purple' }
];

function FoxMark({small=false}) {
  return <svg className={small?'fox-mark small':'fox-mark'} viewBox="0 0 100 100" role="img" aria-label="MR FOX emblem">
    <defs><linearGradient id="foxGrad" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffb347"/><stop offset="1" stopColor="#ff5a1f"/></linearGradient></defs>
    <path d="M12 12 39 27 50 17 61 27 88 12 82 57 68 78 50 89 32 78 18 57Z" fill="url(#foxGrad)"/>
    <path d="M23 27 42 39 50 32 58 39 77 27 70 56 50 76 30 56Z" fill="#111318"/>
    <path d="m35 49 10 4-9 5Zm30 0-10 4 9 5Z" fill="#fff"/>
    <path d="m44 65 6-5 6 5-6 6Z" fill="#ff7a28"/>
    <path d="m48 42 8-12-1 10 9-4-12 20 1-11Z" fill="#ffb347"/>
  </svg>;
}

function App() {
  const [boot,setBoot] = useState(true);
  const [bootPct,setBootPct] = useState(0);
  const [openWindows,setOpenWindows] = useState([]);
  const [active,setActive] = useState('');
  const [startOpen,setStartOpen] = useState(false);
  const [search,setSearch] = useState('');
  const [accent,setAccent] = useState('#ff762b');
  const [wallpaper,setWallpaper] = useState('aurora');
  const [clock,setClock] = useState(new Date());
  const [mobile,setMobile] = useState(window.innerWidth < 700);

  useEffect(()=>{
    const t=setInterval(()=>setClock(new Date()),1000);
    const r=()=>setMobile(window.innerWidth<700);
    window.addEventListener('resize',r);
    return ()=>{clearInterval(t);window.removeEventListener('resize',r)};
  },[]);

  // Restart the boot animation every time the user powers the desktop back on.
  useEffect(()=>{
    if(!boot)return;
    setBootPct(0);
    const bootTimer=setInterval(()=>setBootPct(p=>Math.min(100,p+4)),95);
    const done=setTimeout(()=>setBoot(false),2700);
    return ()=>{clearInterval(bootTimer);clearTimeout(done)};
  },[boot]);

  const launch=(id)=>{
    setOpenWindows(prev=>prev.includes(id)?prev:[...prev,id]);
    setActive(id); setStartOpen(false); setSearch('');
  };
  const close=(id)=>{setOpenWindows(prev=>prev.filter(x=>x!==id));if(active===id)setActive(openWindows.filter(x=>x!==id).at(-1)||'')};
  const minimize=(id)=>{setOpenWindows(prev=>prev.filter(x=>x!==id));setActive('')};
  const title=apps.find(a=>a.id===active)?.name || 'Desktop';

  if(boot) return <div className="boot-screen">
    <div className="boot-center"><FoxMark/><div className="boot-brand">MR <b>FOX</b> OS</div><div className="boot-sub">PERSONAL DESKTOP EXPERIENCE</div>
      <div className="boot-track"><span style={{width:bootPct+'%'}}/></div><div className="boot-status">{bootPct<40?'Initializing system':bootPct<78?'Loading desktop services':'Preparing your workspace'} <b>{bootPct}%</b></div>
    </div><div className="boot-footer">MR FOX SYSTEMS <span>•</span> VERSION 0.1</div>
  </div>;

  return <div className={'os-shell wallpaper-'+wallpaper} style={{'--accent':accent}}>
    <header className="topbar">
      <div className="top-brand"><FoxMark small/><span>MR FOX</span></div>
      <div className="top-current"><span className="top-dot"/>{title}</div>
      <div className="top-right"><span className="top-date">{clock.toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'})}</span><Wifi size={15}/><Volume2 size={15}/><Battery size={16}/><span>{clock.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</span></div>
    </header>

    <main className="desktop" onClick={()=>{if(startOpen)setStartOpen(false)}}>
      <div className="desktop-icons">
        {apps.map(a=><button className="desktop-icon" key={a.id} onClick={e=>{e.stopPropagation();launch(a.id)}}><span className={'app-icon '+a.tint}><a.icon size={25}/></span><span>{a.name}</span></button>)}
      </div>
      {openWindows.map(id=><Window key={id} id={id} active={active===id} onFocus={()=>setActive(id)} onClose={()=>close(id)} onMinimize={()=>minimize(id)} onLaunch={launch} accent={accent} setAccent={setAccent} wallpaper={wallpaper} setWallpaper={setWallpaper}/>)}
      {startOpen&&<div className="start-menu" onClick={e=>e.stopPropagation()}>
        <div className="start-search"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search apps and settings"/></div>
        <div className="start-label">PINNED APPLICATIONS <span>ALL APPS ↗</span></div>
        <div className="start-grid">{apps.filter(a=>a.name.toLowerCase().includes(search.toLowerCase())).map(a=><button key={a.id} onClick={()=>launch(a.id)}><span className={'app-icon '+a.tint}><a.icon size={22}/></span>{a.name}</button>)}</div>
        <div className="start-profile"><div className="profile-avatar"><FoxMark small/></div><div><b>MR FOX USER</b><small>Local workspace</small></div><button title="Power" onClick={()=>{setBoot(true);setBootPct(0)}}><Power size={17}/></button></div>
      </div>}
    </main>

    <footer className="taskbar">
      <button className={'start-button '+(startOpen?'selected':'')} onClick={()=>setStartOpen(!startOpen)}><FoxMark small/><span>MR FOX</span></button>
      <div className="task-apps">{openWindows.map(id=>{const a=apps.find(x=>x.id===id);return <button key={id} className={active===id?'task-active':''} onClick={()=>setActive(id)} title={a.name}><a.icon size={18}/></button>})}</div>
      <div className="task-tray"><Wifi size={16}/><Volume2 size={16}/><Battery size={17}/><span>{clock.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</span></div>
    </footer>
  </div>;
}

function Window({id,active,onFocus,onClose,onMinimize,onLaunch,accent, setAccent,wallpaper,setWallpaper}) {
  const app=apps.find(a=>a.id===id);
  const Icon=app?.icon||AppWindow;
  const [pos,setPos]=useState({x:window.innerWidth<700?8:150+Math.max(0,apps.findIndex(a=>a.id===id)%3)*35,y:window.innerWidth<700?58:85+Math.max(0,apps.findIndex(a=>a.id===id)%3)*28});
  const [size,setSize]=useState({w:window.innerWidth<700?window.innerWidth-16:760,h:window.innerWidth<700?window.innerHeight-145:500});
  const [max,setMax]=useState(false);
  const [drag,setDrag]=useState(null);
  useEffect(()=>{
    if(!drag)return;
    const move=e=>{setPos({x:Math.max(0,drag.x+e.clientX-drag.mx),y:Math.max(35,drag.y+e.clientY-drag.my)})};
    const up=()=>setDrag(null);
    window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);
    return ()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up)};
  },[drag]);
  return <section className={'app-window '+(active?'window-active':'')+(max?' maximized':'')} style={max?{}:{left:pos.x,top:pos.y,width:size.w,height:size.h,zIndex:active?20:10}} onPointerDown={onFocus}>
    <div className="window-titlebar" onDoubleClick={()=>setMax(!max)} onPointerDown={e=>{if(e.target.closest('button'))return;setDrag({x:pos.x,y:pos.y,mx:e.clientX,my:e.clientY})}}>
      <div className="window-caption"><span className={'mini-app '+app?.tint}><Icon size={15}/></span>{app?.name}</div>
      <div className="window-actions"><button onClick={onMinimize}><Minus size={15}/></button><button onClick={()=>setMax(!max)}><Maximize2 size={13}/></button><button className="close-window" onClick={onClose}><X size={15}/></button></div>
    </div>
    <div className="window-content">
      {id==='files'&&<FilesApp/>}
      {id==='settings'&&<SettingsApp accent={accent} setAccent={setAccent} wallpaper={wallpaper} setWallpaper={setWallpaper}/>}
      {id==='browser'&&<BrowserApp/>}
      {id==='terminal'&&<TerminalApp/>}
      {id==='music'&&<MusicApp/>}
      {id==='monitor'&&<MonitorApp/>}
      {id==='about'&&<AboutApp/>}
    </div>
  </section>;
}

function FilesApp(){
  const [files,setFiles]=useState([]);
  const [folder,setFolder]=useState('Home');
  const add=e=>setFiles(p=>[...p,...Array.from(e.target.files||[])]);
  const downloadText=()=>{const blob=new Blob(['Welcome to MR FOX OS.\\nYour personal workspace.'],{type:'text/plain'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='welcome-mr-fox.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)};
  return <div className="files-layout"><aside className="files-side"><b>QUICK ACCESS</b>{['Home','Recent','Documents','Downloads','Pictures','Music'].map(x=><button className={folder===x?'side-selected':''} onClick={()=>setFolder(x)} key={x}><Folder size={15}/>{x}</button>)}</aside><div className="files-main"><div className="files-toolbar"><span>⌂　 /　{folder}</span><label className="small-action"><Upload size={14}/> Add files<input type="file" multiple hidden onChange={add}/></label></div><div className="files-welcome"><FolderOpen size={35}/><h3>{folder}</h3><p>Choose files from your device to add them to this session.</p><div className="file-actions"><label className="primary-action">Browse device<input type="file" multiple hidden onChange={add}/></label><button className="secondary-action" onClick={downloadText}><Download size={15}/> Create sample file</button></div></div>{files.length>0&&<div className="file-list">{files.map((f,i)=><div key={i}><File size={16}/><span>{f.name}</span><small>{(f.size/1024).toFixed(1)} KB</small></div>)}</div>}</div></div>;
}
function SettingsApp({accent,setAccent,wallpaper,setWallpaper}){
  const colors=['#ff762b','#ff4f67','#a78bfa','#38bdf8','#22c55e'];
  return <div className="settings-page"><div className="settings-heading"><h2>Personalization</h2><p>Make MR FOX OS feel like yours.</p></div><div className="setting-card"><div className="setting-symbol"><Zap/></div><div className="setting-copy"><b>Accent color</b><small>Choose the system highlight color.</small><div className="color-row">{colors.map(c=><button key={c} className={accent===c?'color-picked':''} style={{background:c}} onClick={()=>setAccent(c)}/>)}</div></div></div><div className="setting-card"><div className="setting-symbol"><Monitor/></div><div className="setting-copy"><b>Desktop wallpaper</b><small>Select a desktop atmosphere.</small><div className="wallpaper-row">{[['aurora','Aurora'],['ember','Ember'],['midnight','Midnight']].map(([v,n])=><button key={v} className={wallpaper===v?'wall-picked':''} onClick={()=>setWallpaper(v)}>{n}</button>)}</div></div></div><div className="setting-card"><div className="setting-symbol"><Shield/></div><div className="setting-copy"><b>Privacy & permissions</b><small>Files and media are only accessed after you choose them.</small></div><Check className="setting-check"/></div></div>;
}
function BrowserApp(){
 const [url,setUrl]=useState('https://www.google.com');
 const [site,setSite]=useState('');
 const go=()=>{let u=url.trim();if(!/^https?:\/\//i.test(u))u='https://'+u;setUrl(u);setSite(u)};
 return <div className="browser-page"><div className="browser-toolbar"><button onClick={()=>setSite('')}><RefreshCw size={15}/></button><input value={url} onChange={e=>setUrl(e.target.value)} onKeyDown={e=>e.key==='Enter'&&go()}/><button className="go-button" onClick={go}>Go</button><button onClick={()=>window.open(site||url,'_blank','noopener,noreferrer')} title="Open in new tab"><ExternalLink size={15}/></button></div>{site?<div className="browser-external"><Globe size={34}/><h3>Continue to website</h3><p>For security and compatibility, websites open in a separate browser tab.</p><button className="primary-action" onClick={()=>window.open(site,'_blank','noopener,noreferrer')}>Open {new URL(site).hostname} ↗</button></div>:<div className="browser-home"><FoxMark/><h2>What are we exploring?</h2><p>MR FOX Browser launcher</p><div className="quick-links">{[['Search','https://www.google.com'],['YouTube','https://www.youtube.com'],['GitHub','https://github.com'],['Wikipedia','https://www.wikipedia.org']].map(([n,u])=><button key={n} onClick={()=>{setUrl(u);setSite(u)}}>{n}<ExternalLink size={13}/></button>)}</div></div>}</div>;
}
function TerminalApp(){
 const [cmd,setCmd]=useState('');const [lines,setLines]=useState(['MR FOX Terminal [Version 0.1.0]','A safe browser-based command panel.','Type "help" to see available commands.']);
 const run=()=>{const c=cmd.trim().toLowerCase();if(!c)return;let out='Command not found. Type "help".';if(c==='help')out='help   Show commands\\nclear  Clear terminal\\ndate   Show local date\\nabout  About this workspace\\napps   List installed apps';if(c==='clear'){setLines([]);setCmd('');return}if(c==='date')out=new Date().toString();if(c==='about')out='MR FOX OS 0.1 — browser desktop environment.';if(c==='apps')out='File Explorer, Settings, Web Browser, Terminal, Music Player, System Monitor, About';setLines(p=>[...p,'> '+cmd,out]);setCmd('')};
 return <div className="terminal-page"><div className="terminal-top"><span/> <span/> <span/> <small>mrfox@desktop: ~</small></div><div className="terminal-lines">{lines.map((l,i)=><pre key={i}>{l}</pre>)}</div><div className="terminal-input"><b>›</b><input value={cmd} onChange={e=>setCmd(e.target.value)} onKeyDown={e=>e.key==='Enter'&&run()} placeholder="Enter a command..."/><button onClick={run}>Run</button></div></div>;
}
function MusicApp(){
 const [audio,setAudio]=useState(null);const [playing,setPlaying]=useState(false);
 useEffect(()=>()=>{if(audio?.url)URL.revokeObjectURL(audio.url)},[audio?.url]);
 return <div className="music-page"><div className="music-art"><AudioLines size={56}/><span>MR FOX AUDIO</span></div><h2>{audio?.name||'Your music space'}</h2><p>{audio?'Local audio file selected':'Choose an audio file from your device to play it here.'}</p><label className="primary-action"><Upload size={15}/> Choose audio<input type="file" accept="audio/*" hidden onChange={e=>{const f=e.target.files?.[0];if(f){setAudio({name:f.name,url:URL.createObjectURL(f)});setPlaying(false)}}}/></label>{audio&&<><audio src={audio.url} controls autoPlay onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/><small>{playing?'NOW PLAYING':'READY'}</small></>}</div>;
}
function MonitorApp(){
 const [storage,setStorage]=useState(null);
 useEffect(()=>{if(navigator.storage?.estimate)navigator.storage.estimate().then(setStorage).catch(()=>{})},[]);
 const mem=navigator.deviceMemory;const gb=n=>n?((n/1024/1024/1024).toFixed(2)+' GB'):'Unavailable';
 const rows=[
 ['Logical CPU threads',navigator.hardwareConcurrency||'Unavailable',Cpu],
 ['Memory estimate',mem?mem+' GB (browser estimate)':'Not supported',MemoryStick],
 ['Storage used',storage?gb(storage.usage):'Unavailable',HardDrive],
 ['Storage quota',storage?gb(storage.quota):'Unavailable',HardDrive],
 ['WebGPU',navigator.gpu?'Available':'Not available in this browser',Activity],
 ['Device type',window.matchMedia('(pointer: coarse)').matches?'Touch device':'Pointer / mouse',Laptop]
 ];
 return <div className="monitor-page"><div className="monitor-intro"><div><h2>System Monitor</h2><p>Available browser-level device information</p></div><span className="live-pill">● LIVE</span></div><div className="monitor-grid">{rows.map(([n,v,I])=><div className="metric-card" key={n}><I size={19}/><small>{n}</small><b>{v}</b></div>)}</div><div className="notice"><Info size={16}/> Browsers restrict access to exact RAM, GPU model, battery health and system-wide process usage. Values shown here are estimates or browser capabilities, not full hardware telemetry.</div></div>;
}
function AboutApp(){return <div className="about-page"><FoxMark/><div className="about-wordmark">MR <b>FOX</b> OS</div><p>Personal desktop experience</p><span className="version-chip">VERSION 0.1.0 • PREVIEW</span><div className="about-details"><span>Platform <b>Web / PWA</b></span><span>Interface <b>English</b></span><span>Designed for <b>Desktop + Mobile</b></span></div><small>Not a standalone bootable operating system.</small></div>}
export default App;