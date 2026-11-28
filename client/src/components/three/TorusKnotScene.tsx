import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { prefersReducedMotion } from '../../animations/motion';
import { themeColor } from './themeColor';

/** Wireframe lacquer-red & antique-gold torus knot with mouse & scroll parallax. */
export default function TorusKnotScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const primaryColor = themeColor('--color-primary', '#9B3A2A');
    const goldColor = themeColor('--color-secondary', '#9A7230');

    // Sculptural Wireframe Torus Knot
    const geometry = new THREE.TorusKnotGeometry(10, 2.8, 120, 18);
    const material = new THREE.MeshPhongMaterial({
      color: primaryColor,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
      shininess: 80,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const haloGeometry = new THREE.TorusGeometry(15.5, 0.08, 8, 96);
    const haloMaterial = new THREE.MeshBasicMaterial({
      color: goldColor,
      transparent: true,
      opacity: 0.35,
    });
    const haloMesh = new THREE.Mesh(haloGeometry, haloMaterial);
    haloMesh.rotation.x = Math.PI * 0.35;
    scene.add(haloMesh);

    const ambientLight = new THREE.AmbientLight(0xfff7e8, 0.9);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(primaryColor, 1.4);
    pointLight.position.set(20, 20, 20);
    scene.add(pointLight);

    camera.position.z = 30;

    let mouseX = 0;
    let mouseY = 0;
    let scrollFactor = 0;

    const onMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX / window.innerWidth - 0.5;
      mouseY = event.clientY / window.innerHeight - 0.5;
    };

    const onScroll = () => {
      scrollFactor = Math.min(2, window.scrollY / Math.max(window.innerHeight, 1));
    };

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let animationFrameId = 0;
    const shouldAnimate = !prefersReducedMotion();

    function animate() {
      if (shouldAnimate) animationFrameId = requestAnimationFrame(animate);

      mesh.rotation.x += 0.004 + scrollFactor * 0.002;
      mesh.rotation.y += 0.005;
      haloMesh.rotation.z -= 0.002;
      haloMesh.rotation.y += 0.0015;

      mesh.position.x += (mouseX * 5 - mesh.position.x) * 0.05;
      mesh.position.y += (-mouseY * 5 - mesh.position.y) * 0.05;
      haloMesh.position.copy(mesh.position);

      renderer.render(scene, camera);
    }
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      haloGeometry.dispose();
      haloMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="threejs-container-ANIMATION_3"
      style={{ width: '100%', height: '100%' }}
    />
  );
}
