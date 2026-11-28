import { animated, to, useSpring } from '@react-spring/web';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type RefObject,
} from 'react';
import * as THREE from 'three';
import { prefersReducedMotion } from '../../animations/motion';
import { themeColor } from './themeColor';

const vertexShader = `
  uniform vec2 uPointer;
  uniform float uHover;
  uniform float uProgress;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float dist = distance(uv, uPointer);
    pos.z += exp(-dist * 7.0) * uHover * 0.16;
    pos.x += sin(uv.y * 6.2831 + uProgress * 6.2831) * 0.018 * uProgress;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uTexture;
  uniform vec2 uPointer;
  uniform float uHover;
  uniform float uZoom;
  uniform float uGlow;
  uniform float uTime;
  uniform vec3 uTint;
  uniform vec3 uSparkle;
  varying vec2 vUv;

  void main() {
    vec2 direction = vUv - uPointer;
    float dist = length(direction);

    // Hover zoom is centred on the pointer. Sampling is clamped so the
    // portrait keeps its original colours and never wraps at the edges.
    vec2 sampled = (vUv - uPointer) / uZoom + uPointer;
    vec2 offset = direction * 0.02 * uHover * exp(-dist * 3.0);
    vec3 color = texture2D(uTexture, clamp(sampled + offset, 0.001, 0.999)).rgb;

    // Cute additive polish, applied only while zoomed. Nothing is darkened
    // or desaturated — the source image stays true to its original colours.
    float halo = exp(-dist * 4.5) * uGlow;
    color += uTint * halo * 0.10;
    float twinkle = pow(max(0.0, sin((vUv.x + vUv.y) * 22.0 + uTime * 2.4)), 28.0);
    color += uSparkle * twinkle * uGlow * 0.05;

    gl_FragColor = vec4(color, 1.0);
  }
`;

const MAX_ROTATION = 22;
const DRAG_CONFIG = { mass: 0.9, tension: 240, friction: 24 };
const RETURN_CONFIG = { mass: 0.9, tension: 120, friction: 20 };
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

type InteractivePortraitProps = {
  src: string;
  alt: string;
  hint?: string;
  rotatingLabel?: string;
  progressRef?: RefObject<number>;
  className?: string;
};

export default function InteractivePortrait({
  src,
  alt,
  hint = '',
  rotatingLabel = 'Rotating',
  progressRef,
  className = '',
}: InteractivePortraitProps) {
  const reduced = prefersReducedMotion();
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparkleRef = useRef<HTMLSpanElement>(null);
  const pointerRef = useRef({
    x: 0.5,
    y: 0.5,
    targetX: 0.5,
    targetY: 0.5,
    hover: 0,
    targetHover: 0,
    zoom: 1,
    targetZoom: 1,
  });
  const zoomedRef = useRef(false);
  const rotationRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, baseX: 0, baseY: 0 });
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [dragging, setDragging] = useState(false);

  const [{ rotateX, rotateY, rotateZ, scale }, springApi] = useSpring(() => ({
    rotateX: 0,
    rotateY: 0,
    rotateZ: 0,
    scale: 1,
    config: DRAG_CONFIG,
  }));

  const transform = to(
    [rotateX, rotateY, rotateZ, scale],
    (x: number, y: number, z: number, s: number) =>
      `perspective(1100px) rotateX(${x}deg) rotateY(${y}deg) rotateZ(${z}deg) scale(${s})`,
  );

  const setZoom = useCallback(
    (active: boolean) => {
      if (zoomedRef.current === active) return;
      zoomedRef.current = active;
      pointerRef.current.targetHover = active ? 1 : 0;
      pointerRef.current.targetZoom = active ? 1.18 : 1;
      setZoomed(active);
      void springApi.start({
        scale: active ? 1.02 : 1,
        rotateZ: active ? -2 : 0,
        config: DRAG_CONFIG,
      });
    },
    [springApi],
  );

  useEffect(() => {
    if (reduced) return undefined;

    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setFailed(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    const uniforms = {
      uTexture: { value: null as THREE.Texture | null },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uHover: { value: 0 },
      uProgress: { value: 0 },
      uZoom: { value: 1 },
      uGlow: { value: 0 },
      uTime: { value: 0 },
      uTint: { value: themeColor('--color-primary', '#9B3A2A') },
      uSparkle: { value: themeColor('--color-secondary', '#9A7230') },
    };

    const geometry = new THREE.PlaneGeometry(2, 2, 24, 24);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let imageAspect = 1;
    let visible = true;
    let disposed = false;
    let frame = 0;
    let texture: THREE.Texture | null = null;

    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height) return;

      renderer.setSize(width, height, false);
      const viewAspect = width / height;
      camera.left = -viewAspect;
      camera.right = viewAspect;
      camera.top = 1;
      camera.bottom = -1;
      camera.updateProjectionMatrix();

      if (imageAspect > viewAspect) {
        mesh.scale.set(imageAspect, 1, 1);
      } else {
        mesh.scale.set(viewAspect, viewAspect / imageAspect, 1);
      }

      if (!frame) renderer.render(scene, camera);
    };

    const tick = (time: number) => {
      frame = window.requestAnimationFrame(tick);
      if (!visible || !uniforms.uTexture.value) return;

      const pointer = pointerRef.current;
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;
      pointer.hover += (pointer.targetHover - pointer.hover) * 0.06;
      pointer.zoom += (pointer.targetZoom - pointer.zoom) * 0.1;

      uniforms.uPointer.value.set(pointer.x, 1 - pointer.y);
      uniforms.uHover.value = pointer.hover;
      uniforms.uZoom.value = pointer.zoom;
      uniforms.uGlow.value = pointer.hover;
      uniforms.uTime.value = time * 0.001;
      uniforms.uProgress.value += ((progressRef?.current ?? 0) - uniforms.uProgress.value) * 0.06;

      if (sparkleRef.current && pointer.hover > 0.02) {
        const x = pointer.x * host.clientWidth - 14;
        const y = pointer.y * host.clientHeight - 14;
        sparkleRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      renderer.render(scene, camera);
    };

    const start = () => {
      if (!frame && !disposed) frame = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        visible = entry?.isIntersecting ?? true;
        if (visible) start();
        else stop();
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(host);

    const loader = new THREE.TextureLoader();
    loader.load(
      src,
      (loaded) => {
        if (disposed) {
          loaded.dispose();
          return;
        }

        texture = loaded;
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        uniforms.uTexture.value = texture;

        const image = loaded.image as HTMLImageElement;
        imageAspect = image.width / image.height || 1;
        resize();
        setReady(true);
        renderer.render(scene, camera);
        start();
      },
      undefined,
      () => {
        if (!disposed) setFailed(true);
      },
    );

    return () => {
      disposed = true;
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      texture?.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [src, progressRef, reduced]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      baseX: rotationRef.current.x,
      baseY: rotationRef.current.y,
    };
    setDragging(true);
    setZoom(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerRef.current.targetX = (event.clientX - bounds.left) / bounds.width;
    pointerRef.current.targetY = (event.clientY - bounds.top) / bounds.height;

    const drag = dragRef.current;
    if (!drag.active) {
      setZoom(true);
      return;
    }

    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    const nextX = clamp(drag.baseX - deltaY * 0.12, -MAX_ROTATION, MAX_ROTATION);
    const nextY = clamp(drag.baseY + deltaX * 0.12, -MAX_ROTATION, MAX_ROTATION);
    rotationRef.current = { x: nextX, y: nextY };
    void springApi.start({ rotateX: nextX, rotateY: nextY, config: DRAG_CONFIG });
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragRef.current.active = false;
    setDragging(false);

    // Let the card settle back to its resting angle with a soft spring.
    rotationRef.current = { x: 0, y: 0 };
    void springApi.start({ rotateX: 0, rotateY: 0, config: RETURN_CONFIG });
  };

  const handlePointerLeave = () => {
    if (dragRef.current.active) return;
    setZoom(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (reduced) return;

    const steps: Record<string, [number, number]> = {
      ArrowLeft: [0, -10],
      ArrowRight: [0, 10],
      ArrowUp: [-10, 0],
      ArrowDown: [10, 0],
    };
    const step = steps[event.key];

    if (step) {
      event.preventDefault();
      const nextX = clamp(rotationRef.current.x + step[0], -MAX_ROTATION, MAX_ROTATION);
      const nextY = clamp(rotationRef.current.y + step[1], -MAX_ROTATION, MAX_ROTATION);
      rotationRef.current = { x: nextX, y: nextY };
      void springApi.start({ rotateX: nextX, rotateY: nextY, config: DRAG_CONFIG });
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setZoom(!zoomed);
    }
  };

  if (reduced) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`aspect-[4/5] w-full object-cover ${className}`}
      />
    );
  }

  return (
    <animated.div
      ref={hostRef}
      role="button"
      tabIndex={0}
      aria-label={hint || alt}
      aria-pressed={zoomed}
      className={`relative aspect-[4/5] w-full touch-none overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background ${className}`}
      style={{ transform, willChange: 'transform' }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerEnter={() => setZoom(true)}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          ready && !failed ? 'opacity-0' : 'opacity-100'
        }`}
      />
      {failed ? (
        <span className="absolute bottom-4 left-4 border border-black/15 bg-background/85 px-3 py-2 font-label-sm text-label-sm uppercase tracking-[0.16em] text-on-surface-variant">
          3D preview unavailable
        </span>
      ) : (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
            ready ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Warm lacquer & gold-leaf hover shimmer, inner frame and floating diamond motifs. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          zoomed ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="portrait-shine absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
        <span className="absolute inset-0 border-2 border-primary/70 shadow-[inset_0_0_28px_rgba(155,58,42,0.22)]" />
        <span className="portrait-float absolute left-[14%] top-[18%] text-xl text-primary drop-shadow-sm">
          ◆
        </span>
        <span
          className="portrait-float absolute right-[16%] top-[34%] text-xl text-secondary drop-shadow-sm"
          style={{ animationDelay: '450ms' }}
        >
          ✦
        </span>
        <span
          className="portrait-float absolute bottom-[18%] left-[22%] text-base text-secondary drop-shadow-sm"
          style={{ animationDelay: '900ms' }}
        >
          ◆
        </span>
        <span
          ref={sparkleRef}
          className="absolute left-0 top-0 text-2xl text-[#E3C36B] drop-shadow-[0_0_8px_rgba(155,58,42,0.6)]"
        >
          ✦
        </span>
      </div>

      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 left-3 border border-black/15 bg-background/85 px-3 py-1 font-label-sm text-label-sm uppercase tracking-[0.16em] text-on-surface backdrop-blur-md transition-opacity duration-300 ${
          dragging ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {rotatingLabel}
      </span>
    </animated.div>
  );
}
