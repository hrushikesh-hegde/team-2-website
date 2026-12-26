"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface HeroScene3DProps {
  className?: string;
}

export default function HeroScene3D({ className = "" }: HeroScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 520;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 6.4);

    // Studio Lighting for Crisp White-Theme Materials
    const ambient = new THREE.AmbientLight(0xffffff, 1.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x2563eb, 2.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x0d9488, 1.8);
    rimLight.position.set(-5, -3, 4);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xe0f2fe, 2.5, 20);
    fillLight.position.set(0, 3, 3);
    scene.add(fillLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Central faceted crystalline core
    const coreGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      metalness: 0.12,
      roughness: 0.14,
      transmission: 0.55,
      thickness: 0.9,
      ior: 1.45,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.92,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // Precision architectural wireframe cage
    const wireGeo = new THREE.IcosahedronGeometry(1.66, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // Inner glowing geometric nucleus
    const innerGeo = new THREE.OctahedronGeometry(0.68, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x0d9488,
      emissive: 0x2563eb,
      emissiveIntensity: 0.45,
      metalness: 0.65,
      roughness: 0.2,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    rootGroup.add(innerMesh);

    // Three precision orbital rings
    const rings: THREE.Mesh[] = [];
    const ringConfigs = [
      { radius: 2.15, tube: 0.016, color: 0x2563eb, opacity: 0.42, rx: 1.15, ry: 0.35 },
      { radius: 2.5, tube: 0.012, color: 0x0d9488, opacity: 0.34, rx: -0.85, ry: 0.72 },
      { radius: 2.85, tube: 0.01, color: 0x64748b, opacity: 0.24, rx: 0.42, ry: -1.1 },
    ];
    ringConfigs.forEach((cfg) => {
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 120);
      const rMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.set(cfg.rx, cfg.ry, 0);
      rings.push(ring);
      rootGroup.add(ring);
    });

    // Orbiting satellite nodes (pearl & cobalt spheres)
    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; tilt: number }[] = [];
    const satGeo = new THREE.SphereGeometry(0.085, 24, 24);
    const satColors = [0x2563eb, 0x0d9488, 0x1e293b, 0x3b82f6, 0x14b8a6, 0x6366f1];
    satColors.forEach((col, i) => {
      const sMat = new THREE.MeshStandardMaterial({
        color: col,
        metalness: 0.35,
        roughness: 0.15,
      });
      const sat = new THREE.Mesh(satGeo, sMat);
      satellites.push({
        mesh: sat,
        radius: 2.0 + (i % 3) * 0.42,
        speed: 0.45 + i * 0.12,
        phase: (i * Math.PI * 2) / satColors.length,
        tilt: (i % 2 === 0 ? 1 : -1) * (0.4 + i * 0.15),
      });
      rootGroup.add(sat);
    });

    // Ambient floating data point cloud
    const particleCount = 180;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cBlue = new THREE.Color(0x2563eb);
    const cTeal = new THREE.Color(0x0d9488);
    const cSlate = new THREE.Color(0x94a3b8);

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.4 + Math.random() * 2.4;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const pick = i % 3 === 0 ? cBlue : i % 3 === 1 ? cTeal : cSlate;
      colors[i * 3] = pick.r;
      colors[i * 3 + 1] = pick.g;
      colors[i * 3 + 2] = pick.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(pGeo, pMat);
    rootGroup.add(particles);

    // Interactive pointer + scroll state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollY = window.scrollY;
    let isVisible = true;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || !renderer) return;

      const t = clock.getElapsedTime();
      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      const scrollFactor = Math.min(scrollY / 900, 1);

      rootGroup.rotation.y = t * 0.16 + pointer.x * 0.55 + scrollFactor * 1.1;
      rootGroup.rotation.x = pointer.y * 0.35 + scrollFactor * 0.35;
      rootGroup.position.y = Math.sin(t * 0.9) * 0.08 - scrollFactor * 0.25;

      coreMesh.rotation.y = -t * 0.2;
      coreMesh.rotation.z = t * 0.12;
      wireMesh.rotation.y = t * 0.14;
      wireMesh.rotation.x = -t * 0.08;
      innerMesh.rotation.y = t * 0.65;
      innerMesh.rotation.x = t * 0.4;
      const pulse = 1 + Math.sin(t * 1.8) * 0.04;
      innerMesh.scale.setScalar(pulse);

      rings[0].rotation.z += 0.004;
      rings[1].rotation.z -= 0.003;
      rings[2].rotation.x += 0.0025;

      satellites.forEach((s) => {
        const angle = t * s.speed + s.phase;
        s.mesh.position.set(
          Math.cos(angle) * s.radius,
          Math.sin(angle) * Math.sin(s.tilt) * s.radius * 0.65,
          Math.sin(angle) * s.radius
        );
      });

      particles.rotation.y = t * 0.04;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      resizeObserver.disconnect();
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      satGeo.dispose();
      rings.forEach((r) => {
        r.geometry.dispose();
        (r.material as THREE.Material).dispose();
      });
      renderer?.dispose();
    };
  }, []);

  if (fallback) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <div className="relative h-72 w-72 rounded-full border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-teal-50 shadow-inner flex items-center justify-center">
          <div className="h-44 w-44 rounded-full border border-teal-300/60 animate-spin" style={{ animationDuration: "18s" }} />
          <div className="absolute h-24 w-24 rounded-2xl bg-gradient-to-tr from-blue-600 to-teal-500 opacity-85 rotate-12 shadow-lg" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`relative h-full w-full cursor-grab active:cursor-grabbing ${className}`}
    />
  );
}
