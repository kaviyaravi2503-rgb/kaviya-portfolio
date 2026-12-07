import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface HeroNeuralCanvasProps {
  lightweightMode: boolean;
  isMobile: boolean;
  onWebGLContextLost: () => void;
  onWebGLCapabilityChecked: (supported: boolean) => void;
}

interface ProbeResult {
  webglSupported: boolean;
  isSoftwareGl: boolean;
}

function probeWebGL(): ProbeResult {
  if (typeof document === 'undefined') {
    return { webglSupported: false, isSoftwareGl: false };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      return { webglSupported: false, isSoftwareGl: false };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
      gpu,
    );
    return { webglSupported: true, isSoftwareGl };
  } catch {
    return { webglSupported: false, isSoftwareGl: false };
  }
}

function createGlowParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.35, 'rgba(147, 197, 253, 0.75)');
    grad.addColorStop(0.7, 'rgba(139, 92, 246, 0.22)');
    grad.addColorStop(1, 'rgba(5, 7, 17, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function SceneEnvironmentAndFog({
  isSoftwareGl,
  onContextLost,
}: {
  isSoftwareGl: boolean;
  onContextLost: () => void;
}) {
  const { gl, scene, invalidate } = useThree();

  useEffect(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.1;
    gl.outputColorSpace = THREE.SRGBColorSpace;

    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.background = new THREE.Color('#050711');
    scene.fog = new THREE.FogExp2('#050711', 0.042);

    const canvasEl = gl.domElement;
    const handleLost = (e: Event) => {
      e.preventDefault();
      onContextLost();
    };
    canvasEl.addEventListener('webglcontextlost', handleLost, false);

    if (isSoftwareGl) {
      invalidate();
    }

    return () => {
      canvasEl.removeEventListener('webglcontextlost', handleLost, false);
      scene.environment = null;
      envTarget.dispose();
      roomEnv.dispose();
      pmrem.dispose();
    };
  }, [gl, scene, isSoftwareGl, invalidate, onContextLost]);

  return null;
}

function SoftwareGlPacer({ active }: { active: boolean }) {
  const { gl, invalidate } = useThree();

  useEffect(() => {
    if (!active) return;

    let cancelled = false;
    let timerId = 0;

    const scheduleNext = () => {
      if (cancelled) return;
      const context = gl.getContext() as WebGL2RenderingContext;
      if (context && typeof context.fenceSync === 'function') {
        const sync = context.fenceSync(context.SYNC_GPU_COMMANDS_COMPLETE, 0);
        context.flush();
        const poll = () => {
          if (cancelled) {
            if (sync) context.deleteSync(sync);
            return;
          }
          const state = sync
            ? context.getSyncParameter(sync, context.SYNC_STATUS)
            : context.SIGNALED;
          if (state === context.UNSIGNALED) {
            timerId = window.setTimeout(poll, 10);
          } else {
            if (sync) context.deleteSync(sync);
            timerId = window.setTimeout(() => {
              if (!cancelled) {
                invalidate();
                scheduleNext();
              }
            }, 140);
          }
        };
        timerId = window.setTimeout(poll, 10);
      } else {
        timerId = window.setTimeout(() => {
          if (!cancelled) {
            invalidate();
            scheduleNext();
          }
        }, 160);
      }
    };

    invalidate();
    scheduleNext();

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [active, gl, invalidate]);

  return null;
}

interface NeuralCoreProps {
  pointerRef: React.RefObject<{ x: number; y: number }>;
  isMobile: boolean;
  isSoftwareGl: boolean;
}

function NeuralCoreRig({ pointerRef, isMobile, isSoftwareGl }: NeuralCoreProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const satellitesGroupRef = useRef<THREE.Group>(null);
  const nodesMeshRef = useRef<THREE.InstancedMesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const nodeCount = isMobile ? 22 : 38;
  const particleCount = isMobile ? 120 : 260;

  // Build deterministic Fibonacci sphere neural node positions & synaptic edges
  const { nodePositions, synapticGeometry, icosaEdgeGeo, particleGeo, particleTex } =
    useMemo(() => {
      const pts: THREE.Vector3[] = [];
      const radius = 2.05;
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));

      for (let i = 0; i < nodeCount; i++) {
        const y = 1 - (i / Math.max(1, nodeCount - 1)) * 2;
        const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * i;
        const x = Math.cos(theta) * rAtY;
        const z = Math.sin(theta) * rAtY;
        const radialScale = radius + ((i % 3) - 1) * 0.16;
        pts.push(new THREE.Vector3(x * radialScale, y * radialScale, z * radialScale));
      }

      // Connect nearby nodes to form a crisp synaptic web
      const edgeCoords: number[] = [];
      const edgeColors: number[] = [];
      const cBlue = new THREE.Color('#38bdf8');
      const cViolet = new THREE.Color('#8b5cf6');
      const cTmp = new THREE.Color();

      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dist = pts[i].distanceTo(pts[j]);
          if (dist < 1.68) {
            edgeCoords.push(pts[i].x, pts[i].y, pts[i].z);
            edgeCoords.push(pts[j].x, pts[j].y, pts[j].z);
            const t1 = (pts[i].y + radius) / (2 * radius);
            const t2 = (pts[j].y + radius) / (2 * radius);
            cTmp.copy(cBlue).lerp(cViolet, t1);
            edgeColors.push(cTmp.r, cTmp.g, cTmp.b);
            cTmp.copy(cBlue).lerp(cViolet, t2);
            edgeColors.push(cTmp.r, cTmp.g, cTmp.b);
          }
        }
      }

      const synGeo = new THREE.BufferGeometry();
      synGeo.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(edgeCoords, 3),
      );
      synGeo.setAttribute(
        'color',
        new THREE.Float32BufferAttribute(edgeColors, 3),
      );

      const baseIco = new THREE.IcosahedronGeometry(1.52, 1);
      const icoEdges = new THREE.EdgesGeometry(baseIco, 1);
      baseIco.dispose();

      // Particle field
      const pCoords = new Float32Array(particleCount * 3);
      const pCols = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        // Deterministic quasi-random distribution
        const s1 = Math.sin(i * 12.9898) * 43758.5453;
        const s2 = Math.sin(i * 78.233 + 1.7) * 24634.6345;
        const s3 = Math.sin(i * 39.425 + 4.1) * 19531.1234;
        const r1 = s1 - Math.floor(s1);
        const r2 = s2 - Math.floor(s2);
        const r3 = s3 - Math.floor(s3);

        const spreadR = 3.2 + r1 * 6.5;
        const angle = r2 * Math.PI * 2;
        const height = (r3 - 0.5) * 6.8;
        pCoords[i * 3] = Math.cos(angle) * spreadR;
        pCoords[i * 3 + 1] = height;
        pCoords[i * 3 + 2] = Math.sin(angle) * spreadR - 1.5;

        cTmp.copy(cBlue).lerp(cViolet, (i % 7) / 6);
        pCols[i * 3] = cTmp.r;
        pCols[i * 3 + 1] = cTmp.g;
        pCols[i * 3 + 2] = cTmp.b;
      }

      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pCoords, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(pCols, 3));

      const pTex = createGlowParticleTexture();

      return {
        nodePositions: pts,
        synapticGeometry: synGeo,
        icosaEdgeGeo: icoEdges,
        particleGeo: pGeo,
        particleTex: pTex,
      };
    }, [nodeCount, particleCount]);

  useEffect(() => {
    const inst = nodesMeshRef.current;
    if (!inst) return;
    const palette = ['#60a5fa', '#38bdf8', '#818cf8', '#a855f7'];
    for (let i = 0; i < nodePositions.length; i++) {
      _dummy.position.copy(nodePositions[i]);
      const scale = 0.85 + (i % 4) * 0.15;
      _dummy.scale.setScalar(scale);
      _dummy.rotation.set(i * 0.3, i * 0.5, 0);
      _dummy.updateMatrix();
      inst.setMatrixAt(i, _dummy.matrix);
      _color.set(palette[i % palette.length]);
      inst.setColorAt(i, _color);
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    inst.computeBoundingSphere();
  }, [nodePositions]);

  useEffect(() => {
    return () => {
      synapticGeometry.dispose();
      icosaEdgeGeo.dispose();
      particleGeo.dispose();
      particleTex.dispose();
    };
  }, [synapticGeometry, icosaEdgeGeo, particleGeo, particleTex]);

  const elapsedRef = useRef(0);

  useFrame((state, rawDelta) => {
    const dt = isSoftwareGl ? 0.08 : Math.min(rawDelta, 0.05);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    const px = pointerRef.current?.x ?? 0;
    const py = pointerRef.current?.y ?? 0;

    // Smooth camera parallax
    const targetCamX = (isMobile ? 0 : 0.45) + px * 0.55;
    const targetCamY = 0.15 + py * 0.35;
    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      targetCamX,
      3.5,
      dt,
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      targetCamY,
      3.5,
      dt,
    );
    state.camera.lookAt(isMobile ? 0 : -1.15, 0, 0);

    if (rootGroupRef.current) {
      rootGroupRef.current.rotation.y = THREE.MathUtils.damp(
        rootGroupRef.current.rotation.y,
        t * 0.18 + px * 0.45,
        4,
        dt,
      );
      rootGroupRef.current.rotation.x = THREE.MathUtils.damp(
        rootGroupRef.current.rotation.x,
        Math.sin(t * 0.35) * 0.12 - py * 0.3,
        4,
        dt,
      );
      rootGroupRef.current.position.y = Math.sin(t * 0.8) * 0.08;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.28;
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.22;
      ring2Ref.current.rotation.z = -Math.PI / 4;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -t * 0.16;
      ring3Ref.current.rotation.y = Math.PI / 5;
    }
    if (satellitesGroupRef.current) {
      satellitesGroupRef.current.rotation.y = -t * 0.24;
      satellitesGroupRef.current.rotation.z = Math.sin(t * 0.3) * 0.1;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.035;
    }
  });

  // Shift focal core right on desktop so left editorial text has breathing room
  const anchorX = isMobile ? 0 : 1.85;
  const anchorY = isMobile ? -0.15 : 0;
  const anchorZ = isMobile ? -1.1 : 0;
  const anchorScale = isMobile ? 0.72 : 0.9;

  return (
    <>
      <hemisphereLight args={['#7dd3fc', '#1e1b4b', 0.85]} />
      <directionalLight position={[6, 8, 5]} intensity={1.85} color="#fff7ed" />
      <pointLight position={[-4, 3, 4]} intensity={2.2} color="#3b82f6" distance={18} />
      <pointLight position={[5, -3, 3]} intensity={2.4} color="#8b5cf6" distance={18} />

      <group
        ref={rootGroupRef}
        position={[anchorX, anchorY, anchorZ]}
        scale={anchorScale}
      >
        {/* 1. Primary Core: Faceted Neural Nucleus */}
        <mesh>
          <icosahedronGeometry args={[0.88, 1]} />
          <meshPhysicalMaterial
            color="#0f172a"
            emissive="#1d4ed8"
            emissiveIntensity={0.55}
            metalness={0.85}
            roughness={0.22}
            clearcoat={0.9}
            clearcoatRoughness={0.14}
            flatShading
          />
        </mesh>

        {/* 2. Inner Glowing Geometric Cage */}
        <mesh>
          <octahedronGeometry args={[1.18, 0]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#7c3aed"
            emissiveIntensity={0.6}
            metalness={0.85}
            roughness={0.22}
            wireframe
          />
        </mesh>

        {/* 3. Outer Geodesic Architectural Wireframe */}
        <lineSegments geometry={icosaEdgeGeo}>
          <lineBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.42}
          />
        </lineSegments>

        {/* 4. Instanced Neural Nodes */}
        <instancedMesh
          ref={nodesMeshRef}
          args={[undefined, undefined, nodeCount]}
          frustumCulled={false}
        >
          <octahedronGeometry args={[0.075, 0]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#3b82f6"
            emissiveIntensity={0.65}
            metalness={0.7}
            roughness={0.2}
          />
        </instancedMesh>

        {/* 5. Synaptic Connection Filaments */}
        <lineSegments geometry={synapticGeometry}>
          <lineBasicMaterial
            vertexColors
            transparent
            opacity={0.38}
          />
        </lineSegments>

        {/* 6. Orbital Precision Rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[2.38, 0.022, 16, 84]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={0.55}
            metalness={0.9}
            roughness={0.16}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.4, 0]}>
          <torusGeometry args={[2.72, 0.018, 16, 84]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#7c3aed"
            emissiveIntensity={0.5}
            metalness={0.88}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={ring3Ref} rotation={[0.4, Math.PI / 5, 0]}>
          <torusGeometry args={[3.05, 0.014, 12, 72]} />
          <meshStandardMaterial
            color="#94a3b8"
            metalness={0.92}
            roughness={0.28}
          />
        </mesh>

        {/* 7. Floating Multi-Part Geometric Satellites */}
        <group ref={satellitesGroupRef}>
          {[
            { pos: [2.6, 0.9, 0.6] as [number, number, number], color: '#38bdf8', scale: 1 },
            { pos: [-2.4, -0.8, 0.9] as [number, number, number], color: '#8b5cf6', scale: 0.9 },
            { pos: [0.6, 2.3, -1.2] as [number, number, number], color: '#60a5fa', scale: 0.8 },
            { pos: [-1.1, 1.8, 1.5] as [number, number, number], color: '#c084fc', scale: 0.75 },
          ].map((sat, idx) => (
            <group key={idx} position={sat.pos} scale={sat.scale}>
              <mesh>
                <octahedronGeometry args={[0.16, 0]} />
                <meshPhysicalMaterial
                  color={sat.color}
                  emissive={sat.color}
                  emissiveIntensity={0.35}
                  metalness={0.85}
                  roughness={0.18}
                  clearcoat={0.8}
                />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.26, 0.012, 8, 32]} />
                <meshStandardMaterial
                  color="#e2e8f0"
                  metalness={0.9}
                  roughness={0.22}
                />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* Atmospheric Particle Field */}
      <points ref={particlesRef} geometry={particleGeo}>
        <pointsMaterial
          size={isMobile ? 0.14 : 0.16}
          map={particleTex}
          vertexColors
          transparent
          opacity={0.78}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </>
  );
}

function HeroLightweightFallback() {
  return (
    <div
      data-testid="hero-lightweight-fallback"
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div className="absolute -top-32 right-0 h-[540px] w-[540px] rounded-full bg-blue-600/15 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 h-[440px] w-[440px] rounded-full bg-violet-600/15 blur-3xl" />
      <svg
        viewBox="0 0 800 600"
        className="absolute right-[-6%] top-1/2 h-[82%] w-auto -translate-y-1/2 opacity-75"
        fill="none"
      >
        <defs>
          <linearGradient id="neuralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.65" />
          </linearGradient>
        </defs>
        <circle
          cx="440"
          cy="300"
          r="195"
          stroke="url(#neuralGrad)"
          strokeWidth="1"
          strokeDasharray="6 6"
          opacity="0.45"
        />
        <circle
          cx="440"
          cy="300"
          r="142"
          stroke="#60a5fa"
          strokeWidth="1"
          opacity="0.35"
        />
        <polygon
          points="440,170 555,245 555,355 440,430 325,355 325,245"
          stroke="url(#neuralGrad)"
          strokeWidth="1.5"
          fill="rgba(37, 99, 235, 0.08)"
        />
        <polygon
          points="440,220 510,268 510,332 440,380 370,332 370,268"
          stroke="#a855f7"
          strokeWidth="1.2"
          fill="rgba(124, 58, 237, 0.1)"
        />
        {[
          [440, 170],
          [555, 245],
          [555, 355],
          [440, 430],
          [325, 355],
          [325, 245],
          [440, 300],
          [510, 268],
          [370, 332],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <line
              x1="440"
              y1="300"
              x2={cx}
              y2={cy}
              stroke="#60a5fa"
              strokeWidth="0.8"
              opacity="0.4"
            />
            <circle cx={cx} cy={cy} r={idx === 6 ? 7 : 4.5} fill="#38bdf8" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function HeroNeuralCanvas({
  lightweightMode,
  isMobile,
  onWebGLContextLost,
  onWebGLCapabilityChecked,
}: HeroNeuralCanvasProps) {
  const [probe] = useState<ProbeResult>(() => probeWebGL());
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    onWebGLCapabilityChecked(probe.webglSupported);
  }, [probe.webglSupported, onWebGLCapabilityChecked]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  if (lightweightMode || !probe.webglSupported) {
    return <HeroLightweightFallback />;
  }

  return (
    <div
      data-testid="hero-3d-canvas"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <Canvas
        frameloop={probe.isSoftwareGl ? 'demand' : 'always'}
        dpr={probe.isSoftwareGl ? 1 : isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0.45, 0.15, 7.6], fov: 44, near: 0.1, far: 100 }}
        gl={{
          antialias: !probe.isSoftwareGl,
          powerPreference: 'high-performance',
          alpha: false,
        }}
      >
        <SceneEnvironmentAndFog
          isSoftwareGl={probe.isSoftwareGl}
          onContextLost={onWebGLContextLost}
        />
        <SoftwareGlPacer active={probe.isSoftwareGl} />
        <NeuralCoreRig
          pointerRef={pointerRef}
          isMobile={isMobile}
          isSoftwareGl={probe.isSoftwareGl}
        />
      </Canvas>
    </div>
  );
}
