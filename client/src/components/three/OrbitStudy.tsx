import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { prefersReducedMotion } from '../../animations/motion';
import { themeColor } from './themeColor';

type OrbitStudyProps = {
  className?: string;
};

type OrbitDot = {
  mesh: THREE.Mesh;
  radius: number;
  angle: number;
  speed: number;
};

type Satellite = {
  group: THREE.Group;
  speed: number;
};

function createRandom(seed: number): () => number {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

export default function OrbitStudy({ className = '' }: OrbitStudyProps) {
  const reduced = prefersReducedMotion();
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    const primary = themeColor('--color-primary', '#9B3A2A');
    const secondary = themeColor('--color-secondary', '#9A7230');
    const accent = themeColor('--color-lacquer-deep', '#6E1A17');

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 8.6);

    const group = new THREE.Group();
    scene.add(group);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const shellGeometry = new THREE.IcosahedronGeometry(1.3, 1);
    const shellMaterial = new THREE.MeshBasicMaterial({
      color: primary,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    geometries.push(shellGeometry);
    materials.push(shellMaterial);
    const shell = new THREE.Mesh(shellGeometry, shellMaterial);
    group.add(shell);

    const coreGeometry = new THREE.IcosahedronGeometry(0.95, 1);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: secondary,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    });
    geometries.push(coreGeometry);
    materials.push(coreMaterial);
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    group.add(core);

    const orbitSpecs = [
      { radius: 2.1, color: primary, opacity: 0.55, speed: 0.0035, tilt: [0.42, 0, 0.1] },
      { radius: 2.75, color: secondary, opacity: 0.45, speed: -0.0026, tilt: [1.16, 0.25, -0.2] },
      { radius: 3.35, color: accent, opacity: 0.35, speed: 0.0019, tilt: [0.2, 0.85, 0.3] },
    ] as const;

    const rings: THREE.Mesh[] = [];
    const ringSpeeds: number[] = [];
    const dots: OrbitDot[] = [];
    const dotGeometry = new THREE.SphereGeometry(0.065, 10, 10);
    geometries.push(dotGeometry);

    orbitSpecs.forEach((spec, index) => {
      const ringGeometry = new THREE.TorusGeometry(spec.radius, 0.008, 6, 96);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: spec.opacity,
        depthWrite: false,
      });
      geometries.push(ringGeometry);
      materials.push(ringMaterial);

      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.set(spec.tilt[0], spec.tilt[1], spec.tilt[2]);
      group.add(ring);
      rings.push(ring);
      ringSpeeds.push(spec.speed);

      const dotMaterial = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
      });
      materials.push(dotMaterial);
      const dot = new THREE.Mesh(dotGeometry, dotMaterial);
      ring.add(dot);
      dots.push({
        mesh: dot,
        radius: spec.radius,
        angle: index * 2.1,
        speed: spec.speed * 4.5,
      });
    });

    const satellites: Satellite[] = [];
    const satelliteSpecs = [
      {
        x: -3.9,
        y: 0.45,
        z: -0.9,
        scale: 0.55,
        color: secondary,
        speed: 0.0032,
      },
      {
        x: 3.9,
        y: -0.35,
        z: -1.15,
        scale: 0.48,
        color: accent,
        speed: -0.0027,
      },
    ] as const;

    satelliteSpecs.forEach((spec) => {
      const satellite = new THREE.Group();
      satellite.position.set(spec.x, spec.y, spec.z);
      satellite.scale.setScalar(spec.scale);

      const satGeometry = new THREE.IcosahedronGeometry(0.85, 1);
      const satMaterial = new THREE.MeshBasicMaterial({
        color: spec.color,
        wireframe: true,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
      });
      geometries.push(satGeometry);
      materials.push(satMaterial);
      satellite.add(new THREE.Mesh(satGeometry, satMaterial));

      const satRingGeometry = new THREE.TorusGeometry(1.25, 0.009, 6, 64);
      const satRingMaterial = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      });
      geometries.push(satRingGeometry);
      materials.push(satRingMaterial);
      const satRing = new THREE.Mesh(satRingGeometry, satRingMaterial);
      satRing.rotation.x = 0.9;
      satellite.add(satRing);

      group.add(satellite);
      satellites.push({ group: satellite, speed: spec.speed });
    });

    const random = createRandom(2026);
    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index += 1) {
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      const radius = 2.6 + random() * 4.2;
      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta) * 1.35;
      positions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[index * 3 + 2] = radius * Math.cos(phi);
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: secondary,
      size: 0.032,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
    });
    geometries.push(particleGeometry);
    materials.push(particleMaterial);
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);

    const pointer = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      hover: 0,
      targetHover: 0,
      impulse: 0,
      scrollProgress: 0,
      targetScroll: 0,
    };
    let tiltX = 0;
    let visible = true;
    let disposed = false;
    let frame = 0;

    const handleScroll = () => {
      const maxScroll = Math.max(window.innerHeight, 1);
      pointer.targetScroll = Math.min(1.5, Math.max(0, window.scrollY / maxScroll));
    };

    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height) return;

      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      const scale = Math.min(1, Math.max(0.7, camera.aspect / 1.8));
      group.scale.setScalar(scale);
      satellites.forEach((satellite) => {
        satellite.group.visible = camera.aspect > 1.05;
      });

      if (!frame) renderer.render(scene, camera);
    };

    const tick = () => {
      frame = window.requestAnimationFrame(tick);
      if (!visible) return;

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;
      pointer.hover += (pointer.targetHover - pointer.hover) * 0.06;
      pointer.scrollProgress += (pointer.targetScroll - pointer.scrollProgress) * 0.06;
      pointer.impulse *= 0.94;

      tiltX += (pointer.y * 0.3 + pointer.scrollProgress * 0.45 - tiltX) * 0.05;
      group.rotation.x = tiltX;
      group.rotation.y +=
        0.002 + pointer.hover * 0.0025 + pointer.impulse * 0.02 + pointer.scrollProgress * 0.002;
      group.rotation.z += 0.0004;
      group.position.y = -pointer.scrollProgress * 0.45;

      shell.rotation.y -= 0.003 + pointer.hover * 0.002;
      core.rotation.x += 0.004;
      core.rotation.z -= 0.002;

      rings.forEach((ring, index) => {
        ring.rotation.z += (ringSpeeds[index] ?? 0) * (1 + pointer.hover);
      });
      dots.forEach((dot) => {
        dot.angle += dot.speed * (1 + pointer.hover * 1.5 + pointer.impulse);
        dot.mesh.position.set(
          Math.cos(dot.angle) * dot.radius,
          Math.sin(dot.angle) * dot.radius,
          0,
        );
      });

      satellites.forEach((satellite) => {
        satellite.group.rotation.y += satellite.speed * (1 + pointer.hover);
        satellite.group.rotation.x += satellite.speed * 0.4;
      });

      particles.rotation.y += 0.0008 + pointer.hover * 0.0006;
      camera.position.x += (pointer.x * 0.45 - camera.position.x) * 0.05;
      camera.position.y += (-pointer.y * 0.3 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    const start = () => {
      if (!frame && !disposed) frame = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect();
      pointer.targetX = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.targetY = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
    };

    const handlePointerEnter = () => {
      pointer.targetHover = 1;
      start();
    };

    const handlePointerLeave = () => {
      pointer.targetHover = 0;
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const handlePointerDown = () => {
      pointer.impulse = 1;
      start();
    };

    host.addEventListener('pointermove', handlePointerMove);
    host.addEventListener('pointerenter', handlePointerEnter);
    host.addEventListener('pointerleave', handlePointerLeave);
    host.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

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

    resize();
    start();

    return () => {
      disposed = true;
      stop();
      host.removeEventListener('pointermove', handlePointerMove);
      host.removeEventListener('pointerenter', handlePointerEnter);
      host.removeEventListener('pointerleave', handlePointerLeave);
      host.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('scroll', handleScroll);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
    };
  }, [reduced]);

  return (
    <div ref={hostRef} aria-hidden="true" className={`relative ${className}`}>
      {reduced || failed ? (
        <div className="absolute inset-0 grid place-items-center">
          <span className="absolute left-[6%] top-[32%] h-[34%] w-[34%] rotate-12 rounded-[50%] border border-secondary/30" />
          <span className="absolute right-[6%] top-[42%] h-[28%] w-[28%] -rotate-12 rounded-[50%] border border-primary/25" />
          <span className="absolute h-[72%] w-[72%] max-w-[560px] rotate-12 rounded-[50%] border border-primary/30" />
          <span className="absolute h-[48%] w-[48%] max-w-[360px] -rotate-45 rounded-[50%] border border-secondary/30" />
          <span className="h-[26%] w-[26%] max-w-[200px] rotate-12 rounded-[50%] border border-primary/65 shadow-[0_0_48px_rgba(155,58,42,0.18)]" />
        </div>
      ) : (
        <canvas ref={canvasRef} className="h-full w-full" />
      )}
    </div>
  );
}
