import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useMemo, useRef, type RefObject } from 'react';
import * as THREE from 'three';
import { FLANGE, filletMidPoint, flangeProfile } from './flangeProfile';

const CAMERA: [number, number, number] = [118, 104, 150];
/** Direction of the camera (unit vector on the ground plane), used to place labels on the near side */
const CAM_DIR = (() => {
  const len = Math.hypot(CAMERA[0], CAMERA[2]);
  return [CAMERA[0] / len, CAMERA[2] / len] as const;
})();

type Props = {
  thickness: number;
  r: 5 | 3;
  /** Light up the fillet in the warning color */
  alert: 'none' | 'warn' | 'ok';
};

/** Project a 3D point to the screen and move a DOM label there (no network assets) */
function ScreenAnchor({ position, target }: { position: [number, number, number]; target: RefObject<HTMLDivElement | null> }) {
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    const el = target.current;
    if (!el) return;
    v.set(position[0], position[1], position[2]).project(camera);
    const x = (v.x * 0.5 + 0.5) * size.width;
    const y = (-v.y * 0.5 + 0.5) * size.height;
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
    el.style.opacity = '1';
  });
  return null;
}

function Flange({ thickness, r, alert, labelRef }: Props & { labelRef: RefObject<HTMLDivElement | null> }) {
  const geometry = useMemo(() => {
    const pts = flangeProfile(thickness, r).map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 96);
  }, [thickness, r]);
  const [mx, my] = filletMidPoint(thickness, r);
  const bolts = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        return [Math.cos(a) * FLANGE.boltCircle, Math.sin(a) * FLANGE.boltCircle] as const;
      }),
    [],
  );
  const ringColor = alert === 'warn' ? '#f5a524' : alert === 'ok' ? '#22c55e' : '#60a5fa';
  const y0 = -(thickness + FLANGE.hubHeight) / 2;
  const labelPos: [number, number, number] = [mx * CAM_DIR[0] + 8, my + y0 + 12, mx * CAM_DIR[1] + 8];
  return (
    <>
      <group position={[0, y0, 0]}>
        <mesh geometry={geometry}>
          <meshStandardMaterial color="#b9c3cf" metalness={0.75} roughness={0.32} side={THREE.DoubleSide} />
        </mesh>
        {bolts.map(([x, z], i) => (
          <mesh key={i} position={[x, thickness / 2, z]}>
            <cylinderGeometry args={[FLANGE.boltHole, FLANGE.boltHole, thickness + 0.4, 24]} />
            <meshStandardMaterial color="#0b1220" roughness={0.9} />
          </mesh>
        ))}
        <mesh position={[0, my, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[mx, 0.9, 12, 96]} />
          <meshStandardMaterial
            color={ringColor}
            emissive={ringColor}
            emissiveIntensity={alert === 'none' ? 0.5 : 1.4}
          />
        </mesh>
      </group>
      <ScreenAnchor position={labelPos} target={labelRef} />
    </>
  );
}

export function CadViewer(props: Props) {
  const labelRef = useRef<HTMLDivElement>(null);
  return (
    <div className="cad-canvas">
      <Canvas camera={{ position: CAMERA, fov: 36 }} dpr={[1, 2]} gl={{ antialias: true }}>
        <color attach="background" args={['#070b14']} />
        <ambientLight intensity={0.55} />
        <directionalLight position={[80, 140, 60]} intensity={2.2} />
        <directionalLight position={[-90, 40, -70]} intensity={0.8} color="#7aa7ff" />
        <hemisphereLight args={['#c7d7ff', '#0a0f1a', 0.45]} />
        <Flange {...props} labelRef={labelRef} />
        <gridHelper args={[260, 26, '#1b2a44', '#121c2f']} position={[0, -24, 0]} />
        <OrbitControls enablePan={false} minDistance={110} maxDistance={260} />
      </Canvas>
      <div ref={labelRef} className={`cad-callout is-${props.alert}`} data-testid="cad-fillet-label">
        R{props.r}
      </div>
    </div>
  );
}
