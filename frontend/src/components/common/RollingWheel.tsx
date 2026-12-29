import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface RollingWheelProps { onComplete: () => void }

export const RollingWheel: React.FC<RollingWheelProps> = ({ onComplete }) => {
  const host = useRef<HTMLDivElement>(null);
  const finish = useRef(onComplete);
  finish.current = onComplete;
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFallback(true);
      const timeout = window.setTimeout(() => finish.current(), 4200);
      return () => window.clearTimeout(timeout);
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    element.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-9, 9, 5, -5, .1, 100);
    camera.position.set(4, 3.8, 16);
    camera.lookAt(0, 2.1, 0);
    const wheel = new THREE.Group();
    scene.add(wheel);
    const rubber = new THREE.MeshStandardMaterial({ color: 0x171a1d, roughness: .89 });
    const tread = new THREE.MeshStandardMaterial({ color: 0x25282b, roughness: .95 });
    const steel = new THREE.MeshStandardMaterial({ color: 0x9ca8b2, metalness: .7, roughness: .29 });
    const darkSteel = new THREE.MeshStandardMaterial({ color: 0x39434d, metalness: .6, roughness: .38 });
    const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, parent: THREE.Object3D = wheel) => {
      const object = new THREE.Mesh(geo, mat);
      parent.add(object);
      return object;
    };
    mesh(new THREE.TorusGeometry(.88, .29, 16, 72), rubber);
    const cylinder = (radius: number, depth: number, mat: THREE.Material, z: number) => {
      const object = mesh(new THREE.CylinderGeometry(radius, radius, depth, 48), mat);
      object.rotation.x = Math.PI / 2;
      object.position.z = z;
      return object;
    };
    cylinder(.72, .42, darkSteel, 0);
    cylinder(.61, .075, steel, .23);
    cylinder(.49, .08, darkSteel, .27);
    cylinder(.23, .17, steel, .31);
    const ring = mesh(new THREE.TorusGeometry(.67, .035, 10, 64), steel);
    ring.position.z = .26;
    const sideRing = mesh(new THREE.TorusGeometry(.94, .014, 8, 72), tread);
    sideRing.position.z = .27;
    const boltGeometry = new THREE.CylinderGeometry(.055, .055, .07, 6);
    const spokeGeometry = new THREE.BoxGeometry(.12, .29, .05);
    for (let i = 0; i < 10; i++) {
      const angle = i * Math.PI * 2 / 10;
      const spoke = mesh(spokeGeometry, steel);
      spoke.position.set(Math.sin(angle) * .38, Math.cos(angle) * .38, .31);
      spoke.rotation.z = -angle;
      const bolt = mesh(boltGeometry, darkSteel);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(Math.sin(angle) * .27, Math.cos(angle) * .27, .4);
    }
    const treadGeometry = new THREE.BoxGeometry(.105, .07, .47);
    for (let i = 0; i < 52; i++) {
      const angle = i * Math.PI * 2 / 52;
      const block = mesh(treadGeometry, tread);
      block.position.set(Math.sin(angle) * 1.155, Math.cos(angle) * 1.155, 0);
      block.rotation.z = -angle;
    }
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = shadowCanvas.height = 128;
    const ctx = shadowCanvas.getContext('2d')!;
    const gradient = ctx.createRadialGradient(64,64,4,64,64,64);
    gradient.addColorStop(0,'rgba(0,0,0,.65)');
    gradient.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0,0,128,128);
    const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 1.7), new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = .015;
    scene.add(shadow);
    // Roadside terrain and distant hills give the wheel a continuous ground plane.
    const terrain = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 58),
      new THREE.MeshStandardMaterial({ color: 0x655e4d, roughness: 1 })
    );
    terrain.rotation.x = -Math.PI / 2;
    terrain.position.set(0, -.06, 10);
    scene.add(terrain);
    const postMaterial = new THREE.MeshStandardMaterial({ color: 0xc1b6a5, roughness: .8 });
    const reflectorMaterial = new THREE.MeshBasicMaterial({ color: 0xe4984d });
    for (let x = -42; x <= 42; x += 4) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(.09,.55,.09), postMaterial);
      post.position.set(x,.22,-4.1);
      scene.add(post);
      const reflector = new THREE.Mesh(new THREE.BoxGeometry(.1,.09,.1), reflectorMaterial);
      reflector.position.set(x,.43,-4.1);
      scene.add(reflector);
    }
    const grainCanvas = document.createElement('canvas');
    grainCanvas.width = grainCanvas.height = 128;
    const grainContext = grainCanvas.getContext('2d')!;
    const grain = grainContext.createImageData(128,128);
    for (let i = 0; i < grain.data.length; i += 4) {
      const shade = 185 + Math.floor(Math.random() * 70);
      grain.data[i] = grain.data[i + 1] = grain.data[i + 2] = shade;
      grain.data[i + 3] = 255;
    }
    grainContext.putImageData(grain,0,0);
    const grainTexture = new THREE.CanvasTexture(grainCanvas);
    grainTexture.wrapS = grainTexture.wrapT = THREE.RepeatWrapping;
    grainTexture.repeat.set(80, 6);
    const roadMaterial = new THREE.MeshStandardMaterial({ color: 0x424c55, roughness: 1, map: grainTexture });
    const road = new THREE.Mesh(new THREE.PlaneGeometry(100, 8), roadMaterial);
    road.rotation.x = -Math.PI / 2;
    road.position.y = -.015;
    scene.add(road);
    const lineMaterial = new THREE.MeshBasicMaterial({ color: 0xd6b98a });
    for (const z of [-3.6, 3.6]) {
      const line = new THREE.Mesh(new THREE.PlaneGeometry(100, .055), lineMaterial);
      line.rotation.x = -Math.PI / 2;
      line.position.set(0,.009,z);
      scene.add(line);
    }
    for (let x = -48; x < 48; x += 3) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(1.35,.065), lineMaterial);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(x,.012,-2.5);
      scene.add(dash);
    }
    scene.add(new THREE.HemisphereLight(0xffe4c5, 0x718ba8, 2.4));
    const sun = new THREE.DirectionalLight(0xffdfae, 3.2);
    sun.position.set(5,9,6);
    scene.add(sun);
    const rim = new THREE.DirectionalLight(0xb2d9ff, 1.6);
    rim.position.set(-6,3,-4);
    scene.add(rim);
    const resize = () => {
      const width = element.clientWidth, height = element.clientHeight;
      if (!width || !height) return;
      const aspect = width / height;
      const worldWidth = aspect < 1 ? 13 : 18;
      camera.left = -worldWidth / 2;
      camera.right = worldWidth / 2;
      camera.top = worldWidth / aspect / 2;
      camera.bottom = -worldWidth / aspect / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    let frame = 0;
    let start = 0;
    const animate = (time: number) => {
      if (!start) start = time;
      const progress = Math.min((time - start) / 3650, 1);
      // Constant travel speed keeps the wheel rotation tied to distance.
      const distance = progress * 20;
      wheel.position.set(-10 + distance, 1.19, 0);
      wheel.rotation.z = -distance / 1.19;
      shadow.position.x = wheel.position.x;
      renderer.render(scene, camera);
      if (progress < 1) frame = requestAnimationFrame(animate);
      else finish.current();
    };
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scene.traverse(object => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach(material => material.dispose());
        }
      });
      shadowTexture.dispose();
      grainTexture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="wheel-scene" aria-hidden="true">
      <div ref={host} className="wheel-canvas" />
      <img className="wheel-state-map" src="/images/tamil-nadu-road-map.svg" alt="" />
      {fallback && <div className="wheel-fallback"><span /></div>}
    </div>
  );
};
