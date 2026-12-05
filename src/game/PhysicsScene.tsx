import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { BallCollider, CuboidCollider, Physics, RigidBody, type RapierRigidBody } from '@react-three/rapier';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { COURSE } from './course';

type Props = { color: string; resetKey: number; onStroke: () => void; onHoled: () => void; onBallRest: () => void; onReady: (shoot: (x: number, z: number) => void) => void; };
function Ball({ color, resetKey, onReady, onHoled, onBallRest }: Pick<Props, 'color'|'resetKey'|'onReady'|'onHoled'|'onBallRest'>) {
  const body = useRef<RapierRigidBody>(null);
  const holed = useRef(false);
  const moving = useRef(false);
  const restFrames = useRef(0);
  useEffect(() => {
    holed.current = false;
    moving.current = false;
    restFrames.current = 0;
    const b = body.current;
    if (b) {
      b.setBodyType(0, true);
      b.setTranslation({x:COURSE.start[0],y:COURSE.start[1],z:COURSE.start[2]}, true);
      b.setLinvel({x:0,y:0,z:0}, true);
      b.setAngvel({x:0,y:0,z:0}, true);
    }
  }, [resetKey]);
  useFrame(() => {
    const b = body.current;
    if (!b) return;
    const p = b.translation();
    const v = b.linvel();
    const speed = Math.hypot(v.x, v.z);
    if (!holed.current && Math.hypot(p.x - COURSE.cup[0], p.z - COURSE.cup[2]) < 0.31 && speed < 2.1) {
      holed.current = true;
      moving.current = false;
      b.setLinvel({x:0,y:0,z:0}, true);
      b.setBodyType(1, true);
      onHoled();
      return;
    }
    if (moving.current && speed < 0.12 && Math.abs(v.y) < 0.12) {
      restFrames.current += 1;
      if (restFrames.current > 18) {
        moving.current = false;
        restFrames.current = 0;
        b.setLinvel({x:0,y:0,z:0}, true);
        onBallRest();
      }
    } else if (speed >= 0.12 || Math.abs(v.y) >= 0.12) {
      restFrames.current = 0;
    }
    if (p.y < -1.5) {
      b.setTranslation({x:COURSE.start[0],y:0.28,z:COURSE.start[2]}, true);
      b.setLinvel({x:0,y:0,z:0}, true);
      moving.current = false;
      onBallRest();
    }
  });
  useEffect(() => {
    onReady((x,z) => {
      const b=body.current;
      if (!b || holed.current || moving.current) return;
      moving.current = true;
      restFrames.current = 0;
      b.setBodyType(0, true);
      b.applyImpulse({x,y:0.1,z}, true);
    });
  }, [onReady]);
  return <RigidBody ref={body} colliders={false} position={COURSE.start} restitution={0.38} friction={0.8} linearDamping={0.85} angularDamping={0.9} enabledRotations={[true,false,true]}>
    <BallCollider args={[0.22]} />
    <mesh castShadow><sphereGeometry args={[0.22,32,24]} /><meshStandardMaterial color={color} roughness={0.24} metalness={0.08} /></mesh>
  </RigidBody>;
}
function Flower({ position, color, scale=1 }: {position:[number,number,number];color:string;scale?:number}) {
  return <group position={position} scale={scale}><mesh position={[0,0.12,0]} castShadow><cylinderGeometry args={[0.035,0.05,0.42,8]} /><meshStandardMaterial color="#548b58" /></mesh>{Array.from({length:6},(_,i)=><mesh key={i} position={[Math.cos(i*Math.PI/3)*0.17,0.35,Math.sin(i*Math.PI/3)*0.17]} rotation={[0,0,Math.cos(i*Math.PI/3)*0.3]} castShadow><sphereGeometry args={[0.16,16,12]} /><meshStandardMaterial color={color} roughness={0.48} /></mesh>)}<mesh position={[0,0.36,0]}><sphereGeometry args={[0.12,16,12]} /><meshStandardMaterial color="#f4d36a" /></mesh></group>;
}
function Course() {
 return <group>
  <mesh receiveShadow position={[0,-0.18,0]}><boxGeometry args={[9.5,0.35,6.9]} /><meshStandardMaterial color="#8fbd78" roughness={0.92} /></mesh>
  <mesh receiveShadow position={[0,0.005,0]}><boxGeometry args={[8.95,0.08,6.35]} /><meshStandardMaterial color="#b9d99a" roughness={0.95} /></mesh>
  <RigidBody type="fixed" colliders={false}>
   <CuboidCollider args={[4.5,0.12,3.2]} position={[0,-0.1,0]} />
   <CuboidCollider args={[4.5,0.18,0.12]} position={[0,-0.05,3.18]} />
   <CuboidCollider args={[4.5,0.18,0.12]} position={[0,-0.05,-3.18]} />
   <CuboidCollider args={[0.12,0.18,3.1]} position={[4.48,-0.05,0]} />
   <CuboidCollider args={[0.12,0.18,3.1]} position={[-4.48,-0.05,0]} />
  </RigidBody>
  {COURSE.bumpers.map((b,i)=><RigidBody key={i} type="fixed" colliders={false} position={[b.x,0.18,b.z]}><mesh castShadow><cylinderGeometry args={[b.r,b.r,0.42,24]} /><meshStandardMaterial color={b.color} roughness={0.38} /></mesh><BallCollider args={[b.r+0.12]} /></RigidBody>)}
  <mesh position={[3.65,0.015,-2.35]} rotation={[-Math.PI/2,0,0]}><ringGeometry args={[0.23,0.34,32]} /><meshStandardMaterial color="#355b3d" /></mesh>
  <mesh position={[3.65,-0.02,-2.35]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[0.23,32]} /><meshStandardMaterial color="#23382b" /></mesh>
  <mesh position={[3.65,0.6,-2.35]}><cylinderGeometry args={[0.025,0.025,1.2,8]} /><meshStandardMaterial color="#f7f0d7" /></mesh>
  <mesh position={[3.92,0.92,-2.35]} rotation={[0,0,-0.12]}><planeGeometry args={[0.55,0.32]} /><meshStandardMaterial color="#f4a0aa" side={THREE.DoubleSide} /></mesh>
  <Flower position={[-3.9,0,-2.65]} color="#ef8ca8" scale={1.1}/><Flower position={[3.9,0,2.65]} color="#e9a85d" />
  <Flower position={[-4.0,0,2.7]} color="#b39bd7" scale={0.8}/><Flower position={[0,0,-3.05]} color="#ef8ca8" scale={0.8}/>
  <mesh position={[-2.2,0.15,-1.4]} rotation={[0.15,0.2,0]} castShadow><dodecahedronGeometry args={[0.34,0]} /><meshStandardMaterial color="#d5a77c" roughness={0.9}/></mesh>
  <mesh position={[2.35,0.1,1.8]} castShadow><dodecahedronGeometry args={[0.42,0]} /><meshStandardMaterial color="#9bba80" roughness={0.9}/></mesh>
  <Sparkles count={34} scale={[8,1.5,5.5]} size={2.2} speed={0.25} color="#fff4b1" position={[0,1.1,0]} />
 </group>;
}
export default function PhysicsScene(props: Props) {
 return <Physics gravity={[0,-9.81,0]} timeStep="vary">
  <ambientLight intensity={1.25}/>
  <directionalLight position={[-4,9,5]} intensity={2.1} castShadow shadow-mapSize={[1024,1024]} />
  <hemisphereLight args={['#f5fff0','#8aa879',0.55]} />
  <Course />
  <Ball color={props.color} resetKey={props.resetKey} onReady={props.onReady} onHoled={props.onHoled} onBallRest={props.onBallRest}/>
 </Physics>;
}