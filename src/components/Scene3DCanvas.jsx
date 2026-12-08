import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Full-viewport ambient WebGL 3D scene built with Three.js.
 * Sculptural cobalt, warm gold, and bright yellow studio shapes gently respond
 * to page scroll progress and pointer hover without distracting from typography.
 */
export default function Scene3DCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 14);

    // Studio lighting matching warm ivory + cobalt + gold palette
    const ambientLight = new THREE.AmbientLight(0xfffaf0, 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(8, 10, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x1b4dff, 1.15);
    rimLight.position.set(-9, -4, 6);
    scene.add(rimLight);

    const warmFill = new THREE.PointLight(0xf4c414, 1.1, 30);
    warmFill.position.set(4, -6, 8);
    scene.add(warmFill);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Cobalt Studio Torus Knot (sculptural creative emblem)
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x1b4dff,
      roughness: 0.28,
      metalness: 0.18,
      transparent: true,
      opacity: 0.16,
    });
    const knotMesh = new THREE.Mesh(new THREE.TorusKnotGeometry(1.55, 0.42, 120, 20), knotMat);
    knotMesh.position.set(5.4, 2.1, -3.5);
    rootGroup.add(knotMesh);

    // 2. Warm Gold Orbital Ring
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xc7a150,
      roughness: 0.24,
      metalness: 0.65,
      transparent: true,
      opacity: 0.28,
    });
    const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.075, 24, 96), ringMat);
    ringMesh.position.set(-5.6, -1.8, -4.2);
    ringMesh.rotation.set(0.7, 0.4, 0.2);
    rootGroup.add(ringMesh);

    // 3. Play-Button / Crystal Octahedron (Yellow accent)
    const prismMat = new THREE.MeshStandardMaterial({
      color: 0xf4c414,
      roughness: 0.22,
      metalness: 0.12,
      transparent: true,
      opacity: 0.24,
    });
    const prismMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.85, 0), prismMat);
    prismMesh.position.set(-4.8, 3.3, -2.5);
    rootGroup.add(prismMesh);

    // 4. Floating geometric glass spheres & rounded capsules
    const floaters = [];
    const sphereGeo = new THREE.IcosahedronGeometry(0.42, 1);
    const pillGeo = new THREE.CapsuleGeometry(0.22, 0.72, 8, 16);
    const floaterPalette = [0x1b4dff, 0xc7a150, 0xf4c414, 0x7c8cf8];

    const seeds = [
      { x: 6.2, y: -3.1, z: -2.8, geo: sphereGeo, scale: 1.05, speed: 0.6 },
      { x: -6.5, y: 0.6, z: -3.2, geo: pillGeo, scale: 0.95, speed: 0.45 },
      { x: 2.2, y: 4.1, z: -5.0, geo: sphereGeo, scale: 0.8, speed: 0.75 },
      { x: -1.8, y: -4.1, z: -4.4, geo: pillGeo, scale: 0.85, speed: 0.52 },
    ];

    seeds.forEach((item, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: floaterPalette[idx % floaterPalette.length],
        roughness: 0.3,
        metalness: 0.25,
        transparent: true,
        opacity: 0.22,
      });
      const mesh = new THREE.Mesh(item.geo, mat);
      mesh.position.set(item.x, item.y, item.z);
      mesh.scale.setScalar(item.scale);
      rootGroup.add(mesh);
      floaters.push({ mesh, basePos: item, phase: idx * 1.4 });
    });

    let pointerX = 0;
    let pointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;
    let currentScroll = 0;
    let targetScroll = 0;
    let rafId = 0;

    const onPointerMove = (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      targetScroll = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onScroll();

    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentPointerX += (pointerX - currentPointerX) * 0.05;
      currentPointerY += (pointerY - currentPointerY) * 0.05;
      currentScroll += (targetScroll - currentScroll) * 0.08;

      // Scroll-driven 3D camera & scene choreography
      camera.position.x = currentPointerX * 0.65;
      camera.position.y = -currentPointerY * 0.45 - currentScroll * 1.6;
      camera.lookAt(0, -currentScroll * 1.1, 0);

      knotMesh.rotation.x = t * 0.18 + currentScroll * Math.PI * 1.3;
      knotMesh.rotation.y = t * 0.24 + currentPointerX * 0.35;
      knotMesh.position.y = 2.1 - currentScroll * 3.8 + Math.sin(t * 0.7) * 0.22;

      ringMesh.rotation.x = 0.7 + currentScroll * Math.PI * 0.9 + currentPointerY * 0.25;
      ringMesh.rotation.y = 0.4 + t * 0.2;
      ringMesh.position.y = -1.8 + currentScroll * 2.6 + Math.cos(t * 0.6) * 0.2;

      prismMesh.rotation.x = t * 0.35 + currentScroll * 2.4;
      prismMesh.rotation.z = t * 0.28;
      prismMesh.position.y = 3.3 - currentScroll * 5.2 + Math.sin(t * 0.9 + 1) * 0.25;

      floaters.forEach(({ mesh, basePos, phase }) => {
        mesh.rotation.x = t * basePos.speed + currentScroll * 2.2;
        mesh.rotation.y = t * basePos.speed * 0.8;
        mesh.position.y =
          basePos.y + Math.sin(t * 0.85 + phase) * 0.28 - currentScroll * (phase % 2 === 0 ? 1.8 : -1.5);
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="scene-3d-backdrop" aria-hidden="true" />;
}
