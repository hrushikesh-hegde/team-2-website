"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface WaveMesh3DProps {
  className?: string;
  density?: number;
}

export default function WaveMesh3D({ className = "", density = 34 }: WaveMesh3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const w = container.clientWidth || 800;
    const h = container.clientHeight || 360;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, w / h, 0.1, 100);
    camera.position.set(0, 2.2, 6.2);
    camera.lookAt(0, 0, 0);

    const count = density * density;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const c1 = new THREE.Color(0x2563eb);
    const c2 = new THREE.Color(0x0d9488);

    let idx = 0;
    const spread = 11;
    for (let ix = 0; ix < density; ix++) {
      for (let iz = 0; iz < density; iz++) {
        const x = (ix / (density - 1) - 0.5) * spread;
        const z = (iz / (density - 1) - 0.5) * spread * 0.72;
        positions[idx * 3] = x;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = z;

        const mix = ix / density;
        const col = c1.clone().lerp(c2, mix);
        colors[idx * 3] = col.r;
        colors[idx * 3 + 1] = col.g;
        colors[idx * 3 + 2] = col.b;
        idx++;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);

    let mouseX = 0;
    let mouseY = 0;
    let visible = true;

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(container);

    const ro = new ResizeObserver(() => {
      if (!container || !renderer) return;
      const cw = container.clientWidth || 800;
      const ch = container.clientHeight || 360;
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch);
    });
    ro.observe(container);

    const clock = new THREE.Clock();
    let raf = 0;

    const render = () => {
      raf = requestAnimationFrame(render);
      if (!visible || !renderer) return;

      const t = clock.getElapsedTime();
      const posAttr = geo.getAttribute("position") as THREE.BufferAttribute;

      let i = 0;
      for (let ix = 0; ix < density; ix++) {
        for (let iz = 0; iz < density; iz++) {
          const x = posAttr.getX(i);
          const z = posAttr.getZ(i);
          const wave =
            Math.sin(x * 0.75 + t * 1.4 + mouseX * 1.6) * 0.36 +
            Math.cos(z * 0.9 + t * 1.1 + mouseY * 1.2) * 0.28;
          posAttr.setY(i, wave);
          i++;
        }
      }
      posAttr.needsUpdate = true;
      points.rotation.y = mouseX * 0.14;
      renderer.render(scene, camera);
    };

    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
      ro.disconnect();
      geo.dispose();
      mat.dispose();
      renderer?.dispose();
    };
  }, [density]);

  return <div ref={containerRef} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
