import {Canvas,useFrame,useThree} from '@react-three/fiber';
import {useEffect,useMemo,useRef,useState} from 'react';
import * as THREE from 'three';
import './styles.css';

type Name='Rething Das'|'Arindam'|'Arnab'|'Radhika';
const names:Name[]=['Rething Das','Arindam','Arnab','Radhika'];
const palettes=['#e8e5dc','#a9cbd2','#d8b77f','#c17c9b'];

function Building({x,z,w,d,h,color}:{x:number;z:number;w:number;d:number;h:number;color:string}){
 return <group position={[x,h/2,z]}>
  <mesh castShadow receiveShadow><boxGeometry args={[w,h,d]}/><meshStandardMaterial color={color} roughness={.76}/></mesh>
  {Array.from({length:Math.max(1,Math.floor(h/4))},(_,i)=><mesh key={i} position={[0,-h/2+2+i*4,d/2+.02]}><boxGeometry args={[w*.72,.7,.04]}/><meshStandardMaterial color="#79aeb9" metalness={.2} roughness={.25}/></mesh>)}
  <mesh position={[0,h/2+.12,0]}><boxGeometry args={[w*.35,.24,d*.35]}/><meshStandardMaterial color="#647680"/></mesh>
 </group>
}
function District({cx,cz}:{cx:number;cz:number}){
 const buildings=useMemo(()=>Array.from({length:13},(_,i)=>{
  const seed=(n:number)=>{const v=Math.sin(n*127.1+cx*31+cz*77)*43758.5453;return v-Math.floor(v)};
  const x=(seed(i+1)-.5)*130,z=(seed(i+31)-.5)*130,h=9+seed(i+80)*33;
  return {x,z,h,w:9+seed(i+8)*8,d:9+seed(i+12)*8,c:['#c8c9bd','#c5b2ad','#aabdc5','#d9cbb5'][i%4]};
 }),[cx,cz]);
 return <group position={[cx*160,0,cz*160]}>
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.13,0]} receiveShadow><planeGeometry args={[160,160]}/><meshStandardMaterial color="#55765c"/></mesh>
  <mesh position={[0,.01,0]}><boxGeometry args={[15,.18,160]}/><meshStandardMaterial color="#303840" roughness={.95}/></mesh>
  <mesh position={[0,.02,0]}><boxGeometry args={[160,.18,15]}/><meshStandardMaterial color="#303840" roughness={.95}/></mesh>
  {Array.from({length:7},(_,i)=><group key={i}>
   <mesh position={[-7.5,.12,-65+i*20]}><boxGeometry args={[.16,.025,4]}/><meshBasicMaterial color="#e8d9a5"/></mesh>
   <mesh position={[-65+i*20,.12,7.5]}><boxGeometry args={[4,.025,.16]}/><meshBasicMaterial color="#e8d9a5"/></mesh>
  </group>)}
  {buildings.map((b,i)=><Building key={i} {...b}/>)}
 </group>
}
function World({pos}:{pos:THREE.Vector3}){
 const cx=Math.floor(pos.x/160),cz=Math.floor(pos.z/160);
 const chunks=[];
 for(let x=cx-1;x<=cx+1;x++)for(let z=cz-1;z<=cz+1;z++)chunks.push(<District key={`${x}:${z}`} cx={x} cz={z}/>);
 return <>{chunks}<mesh rotation={[-Math.PI/2,0,0]} position={[0,-.3,900]}><planeGeometry args={[4000,4000]}/><meshStandardMaterial color="#277e96" roughness={.3}/></mesh></>
}
function Character({name,position,yaw,visible}:{name:Name;position:THREE.Vector3;yaw:number;visible:boolean}){
 const ref=useRef<THREE.Group>(null);
 useFrame(()=>{if(ref.current){ref.current.position.copy(position);ref.current.rotation.y=yaw;}});
 return <group ref={ref} visible={visible}>
  <mesh position={[0,1.45,0]} castShadow><capsuleGeometry args={[.34,.82,6,12]}/><meshStandardMaterial color={palettes[names.indexOf(name)]}/></mesh>
  <mesh position={[0,2.15,0]} castShadow><sphereGeometry args={[.28,20,16]}/><meshStandardMaterial color="#b98263" roughness={.8}/></mesh>
  <mesh position={[0,2.34,-.015]}><sphereGeometry args={[.285,16,10,0,Math.PI*2,0,Math.PI*.45]}/><meshStandardMaterial color="#28252a"/></mesh>
  <mesh position={[-.17,.48,0]}><boxGeometry args={[.2,.8,.23]}/><meshStandardMaterial color="#29394b"/></mesh>
  <mesh position={[.17,.48,0]}><boxGeometry args={[.2,.8,.23]}/><meshStandardMaterial color="#29394b"/></mesh>
 </group>
}
function Supercar({pos,yaw}:{pos:THREE.Vector3;yaw:number}){
 const ref=useRef<THREE.Group>(null);
 useFrame(()=>{if(ref.current){ref.current.position.copy(pos);ref.current.rotation.y=yaw;}});
 return <group ref={ref}>
  <mesh position={[0,.65,0]} castShadow><boxGeometry args={[2.15,.62,4.2]}/><meshPhysicalMaterial color="#c83e5c" metalness={.55} roughness={.27} clearcoat={.9}/></mesh>
  <mesh position={[0,1.15,-.15]} castShadow><boxGeometry args={[1.62,.72,2.05]}/><meshPhysicalMaterial color="#8fb8c4" metalness={.3} roughness={.18} transparent opacity={.78}/></mesh>
  {[-1,1].flatMap(x=>[-1.3,1.3].map(z=><group key={`${x}-${z}`} position={[x,.4,z]} rotation={[0,0,Math.PI/2]}><mesh castShadow><cylinderGeometry args={[.39,.39,.25,20]}/><meshStandardMaterial color="#17191d"/></mesh><mesh><cylinderGeometry args={[.2,.2,.27,16]}/><meshStandardMaterial color="#b8c4ca" metalness={.8}/></mesh></group>))}
  <mesh position={[-.72,.72,2.12]}><boxGeometry args={[.34,.14,.04]}/><meshBasicMaterial color="#fff0c6"/></mesh>
  <mesh position={[.72,.72,2.12]}><boxGeometry args={[.34,.14,.04]}/><meshBasicMaterial color="#fff0c6"/></mesh>
 </group>
}
function Scene({name,mode,driving,setSpeed}:{name:Name;mode:'THIRD'|'FIRST';driving:boolean;setSpeed:(n:number)=>void}){
 const {camera}=requireCamera(); const player=useRef(new THREE.Vector3(0,0,0)),car=useRef(new THREE.Vector3(7,0,4)),yaw=useRef(0),cyaw=useRef(0),speed=useRef(0);
 const keys=useRef<Record<string,boolean>>({});
 useEffect(()=>{const d=(e:KeyboardEvent)=>{keys.current[e.key.toLowerCase()]=true;},u=(e:KeyboardEvent)=>{keys.current[e.key.toLowerCase()]=false;};window.addEventListener('keydown',d);window.addEventListener('keyup',u);return()=>{window.removeEventListener('keydown',d);window.removeEventListener('keyup',u)}},[]);
 useFrame((_,dt)=>{
  const k=keys.current,gp=navigator.getGamepads?.()[0],f=(k.w||k.arrowup?1:0)-(k.s||k.arrowdown?1:0)-(gp?.axes[1]||0)+joy.y,t=(k.d||k.arrowright?1:0)-(k.a||k.arrowleft?1:0)+(gp?.axes[0]||0)+joy.x;
  const pos=driving?car.current:player.current;
  if(driving){speed.current=THREE.MathUtils.clamp((speed.current+f*16*dt)*Math.pow(.986,dt*60),-8,28);cyaw.current-=t*dt*(.8+Math.abs(speed.current)*.025);car.current.x+=Math.sin(cyaw.current)*speed.current*dt;car.current.z+=Math.cos(cyaw.current)*speed.current*dt;setSpeed(Math.abs(speed.current*3.6));}
  else{const s=((k.shift||run)?8:4.8)*dt;if(Math.abs(f)+Math.abs(t)>.02){yaw.current-=t*dt*2;player.current.x+=Math.sin(yaw.current)*f*s;player.current.z+=Math.cos(yaw.current)*f*s;}setSpeed(0);}
  const a=driving?cyaw.current:yaw.current,dx=Math.sin(a),dz=Math.cos(a);
  const desired=mode==='THIRD'?new THREE.Vector3(pos.x-dx*8,4.2,pos.z-dz*8):new THREE.Vector3(pos.x,pos.y+2,pos.z);
  camera.position.lerp(desired,1-Math.pow(.001,dt));
  camera.lookAt(pos.x,pos.y+(driving?1.1:1.7),pos.z+(mode==='FIRST'?dz*12:0));
 });
 return <><color attach="background" args={['#a9c7d4']}/><fog attach="fog" args={['#a9c7d4',100,430]}/>
  <hemisphereLight args={['#dcecff','#56614b',1.5]}/><directionalLight position={[-80,120,60]} intensity={2.3} castShadow shadow-mapSize={[2048,2048]}/>
  <World pos={posFor(player.current,car.current,driving)}/>
  <Character name={name} position={player.current} yaw={yaw.current} visible={!driving}/>
  <Supercar pos={car.current} yaw={cyaw.current}/>
 </>;
}
function posFor(p:THREE.Vector3,c:THREE.Vector3,d:boolean){return d?c:p}
function requireCamera(){return {camera:undefined as unknown as THREE.PerspectiveCamera};}

export default function App(){
 const [name,setName]=useState<Name>('Rething Das'),[mode,setMode]=useState<'THIRD'|'FIRST'>('THIRD'),[driving,setDriving]=useState(false),[speed,setSpeed]=useState(0);
 const [joy,setJoy]=useState({x:0,y:0}),[running,setRunning]=useState(false);
 const touchRef=useRef<HTMLDivElement>(null);
 const touchMove=(e:React.PointerEvent<HTMLDivElement>)=>{const r=e.currentTarget.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,m=43,l=Math.hypot(dx,dy),s=l>m?m/l:1;setJoy({x:dx*s/m,y:-dy*s/m});};
 useEffect(()=>{const fn=(e:KeyboardEvent)=>{if(e.key.toLowerCase()==='c')setMode(v=>v==='THIRD'?'FIRST':'THIRD');if(e.key.toLowerCase()==='e')setDriving(v=>!v);if('1234'.includes(e.key))setName(names[Number(e.key)-1]);};window.addEventListener('keydown',fn);return()=>window.removeEventListener('keydown',fn)},[]);
 return <div className="shell">
  <Canvas shadows dpr={[1,1.7]} camera={{position:[0,5,10],fov:65}} gl={{antialias:true,powerPreference:'high-performance'}}>
   <Scene name={name} mode={mode} driving={driving} setSpeed={setSpeed} joy={joy} run={running}/>
  </Canvas>
  <div className="brand"><b>NEON COAST</b><small>OPEN WORLD • STAGE 01</small></div>
  <div className="stats"><b>{driving?`${speed.toFixed(0)} KM/H`:'ON FOOT'}</b><small>{mode} CAMERA</small><small>{name}</small></div>
  <div className="roster">{names.map((n,i)=><button className={name===n?'selected':''} key={n} onClick={()=>setName(n)}>{i+1} · {n}</button>)}</div>
  <div className="help">WASD move/drive · Shift sprint · E enter/exit car · C camera · 1–4 switch character · Gamepad left stick</div>
  <div className="actions"><button onClick={()=>setDriving(v=>!v)}>{driving?'EXIT VEHICLE':'ENTER VEHICLE'}</button><button onClick={()=>setMode(v=>v==='THIRD'?'FIRST':'THIRD')}>CAMERA</button></div>
  <div className="mobile"><div ref={touchRef} className="joy" onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);touchMove(e)}} onPointerMove={e=>{if(e.buttons)touchMove(e)}} onPointerUp={()=>setJoy({x:0,y:0})} onPointerCancel={()=>setJoy({x:0,y:0})}><div className="nub" style={{transform:`translate(${joy.x*34}px,${-joy.y*34}px)`}}/></div><div className="mobileBtns"><button onPointerDown={()=>setRunning(true)} onPointerUp={()=>setRunning(false)}>RUN</button><button onClick={()=>setDriving(v=>!v)}>{driving?'EXIT':'CAR'}</button><button onClick={()=>setMode(v=>v==='THIRD'?'FIRST':'THIRD')}>CAM</button></div></div>
 </div>
}