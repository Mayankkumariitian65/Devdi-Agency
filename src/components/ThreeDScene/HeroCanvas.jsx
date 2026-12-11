import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Sparkles, Torus } from '@react-three/drei';
import * as THREE from 'three';
import { useMotionPreference } from '../../hooks/useMotionPreference';

class ThreeErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function checkWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

// Abstract Futuristic Digital-Technology 3D Sculpture (separate from DEVdi logo)
// Represents creative web development, software engineering, 3D interaction, and digital growth.
function TechNexusSculpture({ reducedMotion, isMobile }) {
  const rootRef = useRef(null);
  const coreRef = useRef(null);
  const innerLatticeRef = useRef(null);
  const outerCageRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);
  const ringCRef = useRef(null);
  const satellitesRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const floatingNodes = useMemo(
    () => [
      { pos: [1.55, 0.95, 0.45], scale: 0.22, color: '#35B8FF', shape: 'oct' },
      { pos: [-1.5, -0.85, 0.55], scale: 0.24, color: '#8B19FF', shape: 'box' },
      { pos: [1.35, -1.05, -0.45], scale: 0.2, color: '#A020F0', shape: 'tet' },
      { pos: [-1.35, 1.05, -0.5], scale: 0.19, color: '#35B8FF', shape: 'box' },
      { pos: [0.15, 1.65, 0.2], scale: 0.16, color: '#A020F0', shape: 'oct' },
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      const baseScale = isMobile ? 0.74 : 0.92;
      const targetScale = baseScale * (hovered ? 1.06 : 1);
      rootRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);

      if (!reducedMotion) {
        const targetRotY = Math.sin(t * 0.28) * 0.22 + state.pointer.x * 0.34;
        const targetRotX = Math.cos(t * 0.22) * 0.1 - state.pointer.y * 0.2;
        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          targetRotY,
          0.055
        );
        rootRef.current.rotation.x = THREE.MathUtils.lerp(
          rootRef.current.rotation.x,
          targetRotX,
          0.055
        );
      }
    }

    if (!reducedMotion) {
      if (coreRef.current) {
        coreRef.current.rotation.y = t * 0.32;
        coreRef.current.rotation.z = t * 0.14;
      }
      if (innerLatticeRef.current) {
        innerLatticeRef.current.rotation.y = -t * 0.42;
        innerLatticeRef.current.rotation.x = t * 0.2;
      }
      if (outerCageRef.current) {
        outerCageRef.current.rotation.y = -t * 0.1;
        outerCageRef.current.rotation.x = t * 0.07;
      }
      if (ringARef.current) ringARef.current.rotation.z = t * 0.22;
      if (ringBRef.current) ringBRef.current.rotation.z = -t * 0.17;
      if (ringCRef.current) ringCRef.current.rotation.y = t * 0.15;
      if (satellitesRef.current) {
        satellitesRef.current.rotation.y = t * 0.18;
      }
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.2} rotationIntensity={0.12} floatIntensity={0.28}>
      <group
        ref={rootRef}
        position={[0, 0, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Outer Translucent Refractive Glass Polyhedral Shell */}
        <mesh ref={coreRef} castShadow receiveShadow>
          <icosahedronGeometry args={[1.05, 0]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.75}
            chromaticAberration={0.05}
            anisotropy={0.25}
            distortion={0.1}
            distortionScale={0.2}
            temporalDistortion={reducedMotion ? 0 : 0.08}
            ior={1.48}
            color="#8B19FF"
            roughness={0.08}
            metalness={0.12}
          />
        </mesh>

        {/* Inner Metallic Octahedral Energy Core */}
        <mesh ref={innerLatticeRef}>
          <octahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial
            color="#35B8FF"
            emissive="#A020F0"
            emissiveIntensity={hovered ? 0.95 : 0.55}
            metalness={0.92}
            roughness={0.14}
          />
        </mesh>

        {/* Luminous Heart Sphere */}
        <mesh>
          <sphereGeometry args={[0.24, 24, 24]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#35B8FF"
            emissiveIntensity={hovered ? 1.8 : 1.25}
          />
        </mesh>

        {/* Subtle Geodesic Wireframe Mesh */}
        <mesh ref={outerCageRef}>
          <icosahedronGeometry args={[1.52, 1]} />
          <meshBasicMaterial color="#8B19FF" wireframe transparent opacity={0.24} />
        </mesh>

        {/* Precision Orbital Gyro Rings + Satellite Nodes */}
        <group ref={ringARef} rotation={[Math.PI / 2.55, 0.4, 0]}>
          <Torus args={[1.82, 0.02, 16, 110]}>
            <meshStandardMaterial color="#35B8FF" emissive="#35B8FF" emissiveIntensity={0.95} />
          </Torus>
          <mesh position={[1.82, 0, 0]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial color="#35B8FF" emissive="#35B8FF" emissiveIntensity={1.5} />
          </mesh>
        </group>

        <group ref={ringBRef} rotation={[-Math.PI / 3.0, -0.46, 0.32]}>
          <Torus args={[2.08, 0.017, 16, 110]}>
            <meshStandardMaterial color="#A020F0" emissive="#A020F0" emissiveIntensity={0.9} />
          </Torus>
          <mesh position={[-2.08, 0, 0]}>
            <sphereGeometry args={[0.065, 16, 16]} />
            <meshStandardMaterial color="#A020F0" emissive="#A020F0" emissiveIntensity={1.4} />
          </mesh>
        </group>

        <group ref={ringCRef} rotation={[0.3, Math.PI / 4.2, -0.45]}>
          <Torus args={[2.3, 0.012, 12, 110]}>
            <meshStandardMaterial
              color="#8B19FF"
              emissive="#8B19FF"
              emissiveIntensity={0.7}
              transparent
              opacity={0.62}
            />
          </Torus>
        </group>

        {/* Floating Geometric Satellite Structures */}
        <group ref={satellitesRef}>
          {floatingNodes.map((node, idx) => (
            <Float
              key={idx}
              speed={reducedMotion ? 0 : 1.4 + idx * 0.2}
              rotationIntensity={0.6}
              floatIntensity={0.45}
            >
              <mesh position={node.pos} scale={node.scale}>
                {node.shape === 'oct' && <octahedronGeometry args={[1, 0]} />}
                {node.shape === 'box' && <boxGeometry args={[1.15, 1.15, 1.15]} />}
                {node.shape === 'tet' && <tetrahedronGeometry args={[1.15, 0]} />}
                <meshStandardMaterial
                  color={node.color}
                  emissive={node.color}
                  emissiveIntensity={0.55}
                  metalness={0.78}
                  roughness={0.2}
                  wireframe={idx % 2 === 1}
                />
              </mesh>
            </Float>
          ))}
        </group>
      </group>
    </Float>
  );
}

function HeroFallbackVisual() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6" aria-hidden="true">
      <div className="relative flex h-64 w-64 items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-[#35B8FF]/35 rotate-12" />
        <div className="absolute inset-6 rounded-full border border-[#8B19FF]/45 -rotate-12" />
        <div className="devdi-glass h-32 w-32 rotate-45 rounded-3xl border border-[#A020F0]/50 shadow-[0_0_50px_rgba(139,25,255,0.4)]" />
      </div>
    </div>
  );
}

export default function HeroCanvas() {
  const { prefersReducedMotion, isLowPowerDevice } = useMotionPreference();
  const [webglReady, setWebglReady] = useState(true);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );

  useEffect(() => {
    setWebglReady(checkWebGLAvailable());
    const onResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (!webglReady) return <HeroFallbackVisual />;

  return (
    <ThreeErrorBoundary fallback={<HeroFallbackVisual />}>
      <div className="h-full w-full" aria-hidden="true">
        <Canvas
          dpr={isLowPowerDevice ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 6.2], fov: 44 }}
          gl={{ antialias: !isLowPowerDevice, powerPreference: 'high-performance', alpha: true }}
        >
          <ambientLight intensity={0.75} />
          <pointLight position={[4, 4, 4]} intensity={2.5} color="#35B8FF" />
          <pointLight position={[-4, -3, 4]} intensity={2.2} color="#8B19FF" />
          <directionalLight position={[1, 6, 3]} intensity={1.25} color="#FFFFFF" />

          <Suspense fallback={null}>
            <TechNexusSculpture reducedMotion={prefersReducedMotion} isMobile={isMobile} />
            <Sparkles
              count={isLowPowerDevice ? 18 : 38}
              scale={[5.6, 5.6, 4]}
              size={2.0}
              speed={prefersReducedMotion ? 0 : 0.28}
              color="#35B8FF"
              opacity={0.55}
            />
          </Suspense>
        </Canvas>
      </div>
    </ThreeErrorBoundary>
  );
}
