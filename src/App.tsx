import { useCallback, useEffect, useState, type PointerEvent } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import { Flag, RotateCcw, Trophy, Users, Volume2, VolumeX } from 'lucide-react';
import PhysicsScene from './game/PhysicsScene';
import { PLAYER_COLORS, MAX_STROKES, type Player, type Phase } from './game/types';
import { COURSE } from './game/course';

const STORAGE = 'golfverse-save-v1';
const initialPlayers = (): Player[] => [{id:0,name:'Jugador 1',color:PLAYER_COLORS[0],score:0},{id:1,name:'Jugador 2',color:PLAYER_COLORS[1],score:0}];
export default function App() {
 const [phase,setPhase] = useState<Phase>('setup');
 const [players,setPlayers] = useState<Player[]>(initialPlayers);
 const [active,setActive] = useState(0);
 const [strokes,setStrokes] = useState(0);
 const [resetKey,setResetKey] = useState(0);
 const [aim,setAim] = useState<{x:number,z:number,power:number}|null>(null);\n const [shotLocked,setShotLocked] = useState(false);
 const [shoot,setShoot] = useState<(x:number,z:number)=>void>(()=>()=>{});
 const [muted,setMuted] = useState(true);
 const [best,setBest] = useState<number|null>(null);
 const [notice,setNotice] = useState('Tu turno. Arrastra hacia atrás y suelta.');
 useEffect(()=>{ try { const s=localStorage.getItem(STORAGE); if(s) setBest(JSON.parse(s).best ?? null); } catch {} },[]);
 const player=players[active];
 const updatePlayer=(id:number,patch:Partial<Player>)=>setPlayers(ps=>ps.map(p=>p.id===id?{...p,...patch}:p));
 const start=()=>{setPlayers(ps=>ps.map(p=>({...p,score:0})));setActive(0);setStrokes(0);setShotLocked(false);setResetKey(k=>k+1);setPhase('playing');setNotice('Arrastra desde la bola hacia atrás para apuntar.');};
 const addStroke=()=>setStrokes(s=>s+1);
 const finishHole=useCallback(()=>{
   setPhase('hole-complete'); setShotLocked(true); setNotice('¡Bola embocada!');
   setPlayers(ps=>ps.map((p,i)=>i===active?{...p,score:p.score+Math.min(strokes,MAX_STROKES)}:p));
   setBest(b=>{const n=strokes; const next=b===null?n:Math.min(b,n); try{localStorage.setItem(STORAGE,JSON.stringify({best:next}));}catch{} return next;});
 },[active,strokes]);
 const nextTurn=()=>{if(active<players.length-1){setActive(a=>a+1);setStrokes(0);setShotLocked(false);setResetKey(k=>k+1);setPhase('playing');setNotice('Siguiente jugador. ¡A por el hoyo!');}else{setPhase('round-complete');}};
 const onPointerDown=(e:PointerEvent<HTMLDivElement>)=>{if(phase!=='playing'||shotLocked)return; const el=e.currentTarget; el.setPointerCapture(e.pointerId); setAim({x:e.clientX,z:e.clientY,power:0});};
 const onPointerMove=(e:PointerEvent<HTMLDivElement>)=>{if(!aim)return; const dx=e.clientX-aim.x,dz=e.clientY-aim.z; setAim(a=>a?{...a,power:Math.min(1,Math.hypot(dx,dz)/130)}:null);};
 const onPointerUp=(e:PointerEvent<HTMLDivElement>)=>{if(!aim)return; const dx=aim.x-e.clientX,dz=aim.z-e.clientY; const len=Math.hypot(dx,dz); if(len>12){const power=Math.min(1.0,len/130); const angle=Math.atan2(dx,dz); shoot(Math.sin(angle)*power*7,Math.cos(angle)*power*7); addStroke(); setShotLocked(true); setNotice('¡Buen golpe!');} setAim(null);};
 const setupPlayers=(n:number)=>setPlayers(Array.from({length:n},(_,i)=>({id:i,name:players[i]?.name??`Jugador ${i+1}`,color:PLAYER_COLORS[i],score:0})));
 const total=players.reduce((s,p)=>s+p.score,0);
 return <main className="app-shell">
  <header className="topbar"><div className="brand"><span className="brand-mark">g</span><span>golf<span className="brand-light">verse</span></span></div><div className="top-actions"><span className="kingdom-pill"><i/> FLORALIA</span><button className="icon-btn" onClick={()=>setMuted(m=>!m)} aria-label="Sonido">{muted?<VolumeX size={18}/>:<Volume2 size={18}/>}</button></div></header>
  {phase==='setup'?<section className="setup-screen">
   <div className="setup-copy"><p className="eyebrow">UN UNIVERSO DE PEQUEÑOS CAMPOS</p><h1>Tu próxima aventura<br/><em>empieza aquí.</em></h1><p className="intro">Un hoyo, un mundo diminuto y una competición amistosa. Pasad el móvil y jugad por turnos.</p></div>
   <div className="preview-scene"><div className="preview-sun"/><div className="preview-island"><span className="preview-flower f1">✿</span><span className="preview-flower f2">✿</span><span className="preview-flag">⚑</span><span className="preview-ball"/></div><span className="preview-caption">01 · EL CLARO DE LAS LUCIÉRNAGAS</span></div>
   <div className="setup-panel"><div className="panel-heading"><div><p className="eyebrow">PREPARAD LA PARTIDA</p><h2>¿Quién juega hoy?</h2></div><Users size={22}/></div>
    <div className="player-count">{[1,2,3,4].map(n=><button key={n} className={players.length===n?'selected':''} onClick={()=>setupPlayers(n)}>{n}</button>)}</div>
    <div className="player-list">{players.map((p,i)=><div className="player-row" key={p.id}><span className="player-dot" style={{background:p.color}}/><input value={p.name} maxLength={14} onChange={e=>updatePlayer(p.id,{name:e.target.value})} aria-label={`Nombre jugador ${i+1}`}/><span className="player-tag">JUGADOR {i+1}</span></div>)}</div>
    <button className="primary-btn" onClick={start}>Jugar ahora <span>↗</span></button>
    <p className="setup-foot">1 HOYO DE PRÁCTICA · 3 GOLPES DE PAR</p>
   </div>
  </section>:<section className="game-screen">
   <div className="game-heading"><div><p className="eyebrow">FLORALIA <span>·</span> HOYO 01</p><h1>El claro de las luciérnagas</h1></div><div className="par-badge"><small>PAR</small><b>3</b></div></div>
   <div className="course-frame" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={()=>setAim(null)}>
    <Canvas shadows camera={{position:[8,9,10],fov:36}} dpr={[1,1.7]}>
     <color attach="background" args={['#dcebd0']}/>
     <fog attach="fog" args={['#dcebd0',13,24]}/>
     <PhysicsScene color={player.color} resetKey={resetKey} onStroke={()=>{}} onHoled={finishHole} onBallRest={()=>{setShotLocked(false);if(strokes>=MAX_STROKES){setPlayers(ps=>ps.map((p,i)=>i===active?{...p,score:p.score+MAX_STROKES}:p));setPhase('hole-complete');setNotice('Límite de golpes alcanzado.');}}} onReady={setShoot}/>
     <ContactShadows position={[0,-0.005,0]} opacity={0.3} scale={12} blur={2.5}/>
     <Environment preset="park"/>
     <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={0.65} maxPolarAngle={0.95} target={[0,0,0]}/>
    </Canvas>
    {aim&&<><div className="aim-arrow" style={{transform:`translate(-50%,-50%) rotate(${Math.atan2(aim.x,aim.z)*180/Math.PI}deg)`,opacity:Math.max(.35,aim.power)}}><span/></div><div className="aim-hud"><div className="power-track"><div style={{width:`${aim.power*100}%`}}/></div><span>POTENCIA {Math.round(aim.power*100)}%</span></div></>}
    <div className="scene-label"><span>✦</span> FLORALIA <b>01 / 18</b></div>
   </div>
   <div className="turn-card"><div className="turn-identity"><span className="player-dot large" style={{background:player.color}}/><div><small>TURNO DE</small><strong>{player.name}</strong></div></div><div className="stroke-count"><strong>{strokes}</strong><small>GOLPES</small></div><div className="total-score"><strong>{total}</strong><small>TOTAL</small></div></div>
   <div className="score-strip">{players.map((p,i)=><div className={i===active?'score-chip active':'score-chip'} key={p.id}><span style={{background:p.color}}/>{p.name}<b>{p.score}</b></div>)}</div>
   <p className="game-hint">{phase==='hole-complete'?'¡Hoyo completado!':notice}</p>
   {phase==='hole-complete'&&<button className="primary-btn next-btn" onClick={nextTurn}>{active===players.length-1?'Ver resultados':'Siguiente jugador'} <span>↗</span></button>}
   {phase==='round-complete'&&<div className="result-panel"><Trophy/><h2>¡Partida terminada!</h2><p>{[...players].sort((a,b)=>a.score-b.score)[0]?.name} gana con menos golpes.</p><button className="primary-btn" onClick={()=>setPhase('setup')}>Nueva partida ↗</button></div>}
   <button className="reset-link" onClick={()=>setPhase('setup')}><RotateCcw size={14}/> Salir de la partida</button>
  </section>}
  <footer className="footer"><span>GOLVERSE STUDIO</span><span>UN PEQUEÑO MUNDO, GRANDES GOLPES</span></footer>
 </main>;
}