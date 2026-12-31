import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { fragmentShader, vertexShader } from './heroShaders';
import { useReducedMotion, useIsTouch } from '@/hooks/usePortfolio';

export default function TechSphere() {
  const mountRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const touch = useIsTouch();

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || reduced) return;

    let raf = 0;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 6.4;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.15, 1),
      new THREE.MeshBasicMaterial({ color: 0x3b82f6, wireframe: true, transparent: true, opacity: 0.16 })
    );
    group.add(wire);

    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(2.02, 40, 40),
      new THREE.ShaderMaterial({
        vertexShader: vertexShader(),
        fragmentShader: fragmentShader(),
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
      })
    );
    group.add(glow);

    const dotGeo = new THREE.SphereGeometry(0.045, 10, 10);
    const nodeGroup = new THREE.Group();
    const nodes: { mesh: THREE.Mesh; theta: number; phi: number; radius: number; speed: number; yOff: number }[] = [];
    for (let i = 0; i < 48; i++) {
      const color = i % 3 === 0 ? 0x8b5cf6 : i % 3 === 1 ? 0x3b82f6 : 0x22d3ee;
      const mesh = new THREE.Mesh(
        dotGeo,
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 })
      );
      nodeGroup.add(mesh);
      nodes.push({
        mesh,
        theta: Math.random() * Math.PI * 2,
        phi: Math.acos(2 * Math.random() - 1),
        radius: 2.1 + Math.random() * 0.25,
        speed: 0.0016 + Math.random() * 0.002,
        yOff: (Math.random() - 0.5) * 0.14,
      });
    }
    group.add(nodeGroup);

    const target = { x: 0, y: 0 };
    const onMouse = (e: MouseEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 0.7;
      target.y = (e.clientY / window.innerHeight - 0.5) * 0.5;
    };
    if (!touch) window.addEventListener('mousemove', onMouse);

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    const clock = new THREE.Clock();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      group.rotation.y += 0.0016;
      group.rotation.x += (target.y * 0.4 - group.rotation.x) * 0.04;
      group.rotation.z += (target.x * 0.2 - group.rotation.z) * 0.04;
      for (const n of nodes) {
        n.theta += n.speed;
        const x = n.radius * Math.sin(n.phi) * Math.cos(n.theta);
        const z = n.radius * Math.sin(n.phi) * Math.sin(n.theta);
        const y = n.radius * Math.cos(n.phi) + n.yOff + Math.sin(t + n.theta) * 0.04;
        n.mesh.position.set(x, y, z);
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', resize);
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (obj.material instanceof THREE.Material) obj.material.dispose();
        }
      });
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, [reduced, touch]);

  return <div ref={mountRef} className="h-full w-full" aria-hidden />;
}
