import { useRef, useEffect } from 'react';
import * as THREE from 'three';

export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current!;
    if (!mount) return;

    // ── RENDERER ──
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    mount.appendChild(renderer.domElement);

    // ── SCENE ──
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020208, 0.018);

    // ── CAMERA ──
    const camera = new THREE.PerspectiveCamera(55, mount.clientWidth / mount.clientHeight, 0.1, 800);
    camera.position.set(0, 0, 6.5);

    // ── LIGHTS ──
    const ambient = new THREE.AmbientLight(0xffffff, 0.1);
    scene.add(ambient);

    const cyanPt1 = new THREE.PointLight(0x22d3ee, 5, 16);
    cyanPt1.position.set(3, 2, 4);
    scene.add(cyanPt1);

    const cyanPt2 = new THREE.PointLight(0x67e8f9, 2.5, 12);
    cyanPt2.position.set(-3, -2, 2);
    scene.add(cyanPt2);

    const rimLight = new THREE.DirectionalLight(0x22d3ee, 1.2);
    rimLight.position.set(-6, 4, -6);
    scene.add(rimLight);

    const bottomLight = new THREE.PointLight(0x1e40af, 2, 10);
    bottomLight.position.set(0, -4, 1);
    scene.add(bottomLight);

    // ── MAIN GROUP ──
    const group = new THREE.Group();
    scene.add(group);

    // ── EMISSIVE CORE (inner dense sphere) ──
    const coreGeo = new THREE.SphereGeometry(0.7, 32, 32);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x020218,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      metalness: 0.8,
      transparent: true,
      opacity: 0.85,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // ── INNER ICOSAHEDRON (solid, semi-transparent) ──
    const icoInGeo = new THREE.IcosahedronGeometry(1.05, 2);
    const icoInMat = new THREE.MeshStandardMaterial({
      color: 0x0a1628,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.12,
      roughness: 0.5,
      metalness: 0.6,
      transparent: true,
      opacity: 0.35,
      side: THREE.BackSide,
    });
    group.add(new THREE.Mesh(icoInGeo, icoInMat));

    // ── OUTER WIREFRAME ICOSAHEDRON ──
    const icoGeo  = new THREE.IcosahedronGeometry(1.6, 1);
    const icoMat  = new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.3 });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    group.add(icoMesh);

    // ── SECOND COUNTER-ROTATING WIREFRAME ──
    const ico2Geo  = new THREE.IcosahedronGeometry(2.4, 1);
    const ico2Mat  = new THREE.MeshBasicMaterial({ color: 0x67e8f9, wireframe: true, transparent: true, opacity: 0.08 });
    const ico2Mesh = new THREE.Mesh(ico2Geo, ico2Mat);
    group.add(ico2Mesh);

    // ── ORBITAL TORUS RINGS ──
    const makeRing = (r: number, tube: number, color: number, opacity: number, rx: number, rz: number) => {
      const geo = new THREE.TorusGeometry(r, tube, 2, 128);
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = rx;
      mesh.rotation.z = rz;
      return mesh;
    };
    const ring1 = makeRing(2.1,  0.007, 0x22d3ee, 0.5,  Math.PI / 2, 0);
    const ring2 = makeRing(2.55, 0.005, 0x67e8f9, 0.25, Math.PI / 3, Math.PI / 5);
    const ring3 = makeRing(1.85, 0.004, 0x22d3ee, 0.18, Math.PI / 4, Math.PI / 3);
    const ring4 = makeRing(2.9,  0.003, 0x0ea5e9, 0.12, Math.PI / 6, Math.PI / 2);
    [ring1, ring2, ring3, ring4].forEach(r => group.add(r));

    // ── ORBITING PARTICLES (the energy field) ──
    const orbCount = 280;
    const orbAngles = new Float32Array(orbCount);
    const orbRadii  = new Float32Array(orbCount);
    const orbSpeeds = new Float32Array(orbCount);
    const orbPhases = new Float32Array(orbCount);
    const orbPos    = new Float32Array(orbCount * 3);
    const orbAlphas = new Float32Array(orbCount);

    for (let i = 0; i < orbCount; i++) {
      orbAngles[i] = Math.random() * Math.PI * 2;
      orbRadii[i]  = 1.4 + Math.random() * 2.8;
      orbSpeeds[i] = (0.004 + Math.random() * 0.012) * (Math.random() > 0.5 ? 1 : -1);
      orbPhases[i] = Math.random() * Math.PI * 2;
      orbAlphas[i] = 0.3 + Math.random() * 0.7;
    }

    const orbGeo = new THREE.BufferGeometry();
    orbGeo.setAttribute('position', new THREE.BufferAttribute(orbPos, 3));
    const orbMat = new THREE.PointsMaterial({ color: 0x22d3ee, size: 0.045, transparent: true, opacity: 0.75, sizeAttenuation: true });
    const orbPoints = new THREE.Points(orbGeo, orbMat);
    scene.add(orbPoints);

    // ── PULSE RINGS (expanding energy waves) ──
    const pulseCount = 4;
    const pulsePhases = Array.from({ length: pulseCount }, (_, i) => (i / pulseCount) * Math.PI * 2);
    const pulseRings = pulsePhases.map(() => {
      const geo = new THREE.RingGeometry(1, 1.012, 80);
      const mat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);
      return { mesh, mat };
    });

    // ── STARFIELD ──
    const buildStars = (count: number, rMin: number, rMax: number, color: number, size: number, opacity: number) => {
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi   = Math.acos(2 * Math.random() - 1);
        const r     = rMin + Math.random() * (rMax - rMin);
        pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
        pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        pos[i * 3 + 2] = r * Math.cos(phi);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      return new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity, sizeAttenuation: true }));
    };
    scene.add(buildStars(2500, 10, 50, 0x22d3ee, 0.055, 0.5));
    scene.add(buildStars(900,  8,  30, 0xffffff, 0.04,  0.3));

    // ── MOUSE TRACKING ──
    let mouseX = 0, mouseY = 0;
    let targetX = 0, targetY = 0;
    const onMouse = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse);

    // ── RESIZE ──
    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', onResize);

    // ── ANIMATION LOOP ──
    const clock = new THREE.Clock();
    let raf = 0;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Mouse lerp
      targetX += (mouseX - targetX) * 0.04;
      targetY += (mouseY - targetY) * 0.04;

      // Group rotation (base + parallax)
      group.rotation.y = t * 0.09  + targetX * 0.35;
      group.rotation.x = Math.sin(t * 0.04) * 0.2 + targetY * 0.22;

      // Counter rotations
      ico2Mesh.rotation.y = -t * 0.055;
      ico2Mesh.rotation.z =  t * 0.035;

      // Ring rotations
      ring1.rotation.z =  t * 0.14;
      ring2.rotation.y =  t * 0.10;
      ring3.rotation.x = -t * 0.08;
      ring4.rotation.z = -t * 0.06;
      ring4.rotation.x =  t * 0.05;

      // Core emissive breathe + flicker
      const flicker = 1 + Math.sin(t * 7.3) * 0.02 + Math.sin(t * 13.1) * 0.015;
      coreMat.emissiveIntensity = (0.28 + Math.sin(t * 1.4) * 0.1) * flicker;

      // Wireframe opacity breathe
      icoMat.opacity = 0.22 + Math.sin(t * 0.9) * 0.1;

      // ── Orbiting particles update ──
      const posArr = orbGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < orbCount; i++) {
        orbAngles[i] += orbSpeeds[i];
        const r = orbRadii[i] + Math.sin(t * 0.6 + orbPhases[i]) * 0.28;
        const elevation = Math.sin(t * 0.25 + orbPhases[i]) * r * 0.18;
        posArr[i * 3]     = Math.cos(orbAngles[i]) * r;
        posArr[i * 3 + 1] = elevation;
        posArr[i * 3 + 2] = Math.sin(orbAngles[i]) * r;
      }
      orbGeo.attributes.position.needsUpdate = true;
      orbMat.opacity = 0.6 + Math.sin(t * 1.2) * 0.15;

      // ── Pulse rings ──
      pulseRings.forEach(({ mesh, mat }, i) => {
        const phase = (t * 0.55 + pulsePhases[i]) % (Math.PI * 2);
        const progress = phase / (Math.PI * 2);
        const scale = 0.8 + progress * 3.2;
        mesh.scale.setScalar(scale);
        mat.opacity = Math.max(0, (1 - progress) * 0.55);
        // Slowly tilt rings for depth
        mesh.rotation.x = Math.sin(t * 0.07 + i) * 0.3;
        mesh.rotation.y = t * 0.04 + i;
      });

      // ── Animated point lights ──
      cyanPt1.position.x = Math.sin(t * 0.3) * 4;
      cyanPt1.position.y = Math.cos(t * 0.25) * 3;
      cyanPt1.intensity = 4 + Math.sin(t * 2.1) * 1.5;

      cyanPt2.position.x = Math.cos(t * 0.22) * -4;
      cyanPt2.position.z = Math.sin(t * 0.18) * 3;

      // ── Camera drift ──
      camera.position.x = targetX * 0.5 + Math.sin(t * 0.08) * 0.2;
      camera.position.y = -targetY * 0.35 + Math.cos(t * 0.06) * 0.15;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} style={{ position: 'absolute', inset: 0, zIndex: 0 }} />;
}
