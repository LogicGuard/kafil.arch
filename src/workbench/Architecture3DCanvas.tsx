import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ARCHITECTURE_LAYERS } from '../engine/architecture';
import { getSourceModulesForLayer } from './referenceModel';

interface Architecture3DCanvasProps {
  selectedLayerId: string;
  onSelectLayer: (layerId: string) => void;
  onSelectModule: (canonicalModuleId: string) => void;
}

function makeTextSprite(text: string, color: string, background = 'rgba(12, 23, 32, 0.82)') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  if (!context) return null;

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = background;
  context.beginPath();
  context.roundRect(6, 6, 500, 116, 18);
  context.fill();
  context.strokeStyle = 'rgba(120, 190, 185, 0.35)';
  context.lineWidth = 3;
  context.stroke();
  context.fillStyle = color;
  context.font = 'bold 46px Arial, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(text, 256, 64, 460);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(1.9, 0.48, 1);
  return sprite;
}

export function Architecture3DCanvas({ selectedLayerId, onSelectLayer, onSelectModule }: Architecture3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const callbackRef = useRef(onSelectLayer);
  const moduleCallbackRef = useRef(onSelectModule);
  const selectedRef = useRef(selectedLayerId);
  const layerMeshesRef = useRef<Map<string, THREE.Mesh>>(new Map());
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    callbackRef.current = onSelectLayer;
    moduleCallbackRef.current = onSelectModule;
  }, [onSelectLayer, onSelectModule]);

  useEffect(() => {
    selectedRef.current = selectedLayerId;
    layerMeshesRef.current.forEach((mesh, layerId) => {
      const material = mesh.material as THREE.MeshStandardMaterial;
      material.emissive.set(layerId === selectedLayerId ? '#0d766f' : '#000000');
      material.emissiveIntensity = layerId === selectedLayerId ? 0.42 : 0.06;
    });
  }, [selectedLayerId]);

  useEffect(() => {
    const host = mountRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    setWebglUnavailable(false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-label', 'نمای سه‌بعدی تعاملی معماری کفیل');
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#101923');
    scene.fog = new THREE.Fog('#101923', 13, 25);

    const camera = new THREE.PerspectiveCamera(42, host.clientWidth / Math.max(host.clientHeight, 1), 0.1, 100);
    camera.position.set(0.6, 7.8, 13.5);
    camera.lookAt(0, 3.0, 0);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.075;
    controls.minDistance = 7;
    controls.maxDistance = 22;
    controls.maxPolarAngle = Math.PI * 0.88;
    controls.target.set(0, 3.2, 0);
    controls.update();

    scene.add(new THREE.AmbientLight('#a8c7c7', 1.45));
    const keyLight = new THREE.DirectionalLight('#fff0d8', 2.5);
    keyLight.position.set(4, 9, 7);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight('#16a99b', 22, 18, 2);
    rimLight.position.set(-5, 4, -4);
    scene.add(rimLight);

    const grid = new THREE.GridHelper(16, 24, '#35505a', '#22333d');
    grid.position.y = -0.12;
    scene.add(grid);

    const pickables: THREE.Object3D[] = [];
    const layerMeshes = new Map<string, THREE.Mesh>();
    const layers = ARCHITECTURE_LAYERS.filter((layer) => layer.id !== 'FABRIC');
    const layerSpacing = 1.02;
    const firstLayerY = (layers.length - 1) * layerSpacing;

    const fabric = new THREE.Mesh(
      new THREE.BoxGeometry(8.1, 0.28, 1.9),
      new THREE.MeshStandardMaterial({ color: '#7f674e', metalness: 0.72, roughness: 0.3, emissive: '#2b1c10', emissiveIntensity: 0.35 }),
    );
    fabric.position.set(0, firstLayerY + 1.32, 0);
    fabric.userData.layerId = 'FABRIC';
    scene.add(fabric);
    const fabricEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(fabric.geometry),
      new THREE.LineBasicMaterial({ color: '#e0b883', transparent: true, opacity: 0.9 }),
    );
    fabricEdges.position.copy(fabric.position);
    scene.add(fabricEdges);
    const fabricLabel = makeTextSprite('F0  /  COMMON DATA FABRIC', '#ffe7c6', 'rgba(40, 31, 23, 0.88)');
    if (fabricLabel) {
      fabricLabel.position.set(0, firstLayerY + 1.7, 0.15);
      fabricLabel.scale.set(3.3, 0.65, 1);
      scene.add(fabricLabel);
    }

    layers.forEach((layer, index) => {
      const y = firstLayerY - index * layerSpacing;
      const baseMaterial = new THREE.MeshStandardMaterial({
        color: layer.colorHex,
        metalness: 0.54,
        roughness: 0.34,
        emissive: layer.id === selectedRef.current ? '#0d766f' : '#000000',
        emissiveIntensity: layer.id === selectedRef.current ? 0.42 : 0.06,
      });
      const base = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.24, 1.7), baseMaterial);
      base.position.set(0, y, 0);
      base.userData.layerId = layer.id;
      scene.add(base);

      const outline = new THREE.LineSegments(
        new THREE.EdgesGeometry(base.geometry),
        new THREE.LineBasicMaterial({ color: '#b6c8c8', transparent: true, opacity: 0.42 }),
      );
      outline.position.copy(base.position);
      scene.add(outline);

      const layerLabel = makeTextSprite(layer.code + '  /  ' + layer.titleEn.toUpperCase(), '#f0f8f7');
      if (layerLabel) {
        layerLabel.position.set(0, y + 0.3, 0.98);
        layerLabel.scale.set(3.1, 0.55, 1);
        scene.add(layerLabel);
      }

      const modules = getSourceModulesForLayer(layer.code);
      modules.forEach((module, moduleIndex) => {
        const angle = (moduleIndex / Math.max(1, modules.length)) * Math.PI * 2 - Math.PI / 2;
        const moduleX = Math.cos(angle) * 2.55;
        const moduleZ = Math.sin(angle) * 0.82;
        const gateMaterial = module.implementationClass === 'ALLOWED_WITH_GUARDS' || module.implementationClass === 'GUARDED_HUMAN_GOVERNED'
          ? '#3b998e'
          : module.implementationClass === 'EXCLUDE_OPERATIONAL_IMPLEMENTATION'
            ? '#a46a56'
            : '#526c7a';
        const node = new THREE.Mesh(
          new THREE.BoxGeometry(0.34, 0.22, 0.34),
          new THREE.MeshStandardMaterial({ color: gateMaterial, metalness: 0.42, roughness: 0.38 }),
        );
        node.position.set(moduleX, y + 0.29, moduleZ);
        node.userData.layerId = layer.id;
        node.userData.moduleId = module.canonicalId;
        scene.add(node);
        pickables.push(node);

        const nodeEdges = new THREE.LineSegments(
          new THREE.EdgesGeometry(node.geometry),
          new THREE.LineBasicMaterial({ color: '#d5e2e2', transparent: true, opacity: 0.55 }),
        );
        nodeEdges.position.copy(node.position);
        scene.add(nodeEdges);

        const nodeLabel = makeTextSprite(module.sourceId, '#d9eeeb');
        if (nodeLabel) {
          nodeLabel.position.set(moduleX, y + 0.52, moduleZ + 0.02);
          nodeLabel.scale.set(0.48, 0.14, 1);
          scene.add(nodeLabel);
        }
      });

      const layerCount = getSourceModulesForLayer(layer.code).length;
      const countLabel = makeTextSprite(String(layerCount) + ' SOURCE MODULES', '#b7cacb');
      if (countLabel) {
        countLabel.position.set(4.15, y, 0);
        countLabel.scale.set(1.65, 0.42, 1);
        scene.add(countLabel);
      }

      layerMeshes.set(layer.id, base);
      pickables.push(base);
    });

    for (let index = 0; index < layers.length - 1; index += 1) {
      const y = firstLayerY - index * layerSpacing - 0.43;
      const flow = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, y, 0), new THREE.Vector3(0, y - 0.16, 0)]),
        new THREE.LineBasicMaterial({ color: '#62cfc0', transparent: true, opacity: 0.88 }),
      );
      scene.add(flow);
      const arrow = new THREE.Mesh(
        new THREE.ConeGeometry(0.09, 0.22, 8),
        new THREE.MeshStandardMaterial({ color: '#62cfc0', emissive: '#0d766f', emissiveIntensity: 0.3 }),
      );
      arrow.position.set(0, y - 0.25, 0);
      arrow.rotation.x = Math.PI;
      scene.add(arrow);
    }

    const fabricSpine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-3.75, firstLayerY + 1.15, -0.25),
        new THREE.Vector3(-3.75, firstLayerY - (layers.length - 1) * layerSpacing, -0.25),
      ]),
      new THREE.LineDashedMaterial({ color: '#d6aa79', dashSize: 0.15, gapSize: 0.1, transparent: true, opacity: 0.8 }),
    );
    fabricSpine.computeLineDistances();
    scene.add(fabricSpine);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerStart: THREE.Vector2 | null = null;
    const onPointerDown = (event: PointerEvent) => {
      pointerStart = new THREE.Vector2(event.clientX, event.clientY);
    };
    const onPointerUp = (event: PointerEvent) => {
      if (!pointerStart) return;
      const distance = pointerStart.distanceTo(new THREE.Vector2(event.clientX, event.clientY));
      pointerStart = null;
      if (distance > 5) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const intersections = raycaster.intersectObjects(pickables, false);
      const picked = intersections[0]?.object;
      const moduleId = picked?.userData.moduleId;
      const layerId = picked?.userData.layerId;
      if (typeof moduleId === 'string') {
        moduleCallbackRef.current(moduleId);
      } else if (typeof layerId === 'string' && layerId !== 'FABRIC') {
        callbackRef.current(layerId);
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    let animationFrame = 0;
    const animate = () => {
      controls.update();
      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(animate);
    };
    animate();

    const resizeObserver = new ResizeObserver(() => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resizeObserver.observe(host);

    layerMeshesRef.current = layerMeshes;

    return () => {
      resizeObserver.disconnect();
      window.cancelAnimationFrame(animationFrame);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) {
          const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          materials.forEach((material) => {
            const map = (material as THREE.SpriteMaterial).map;
            if (map) map.dispose();
            material.dispose();
          });
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentElement === host) host.removeChild(renderer.domElement);
      layerMeshesRef.current.clear();
    };
  }, []);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#101923]">
      <div ref={mountRef} className="h-[560px] w-full sm:h-[650px]" />
      {webglUnavailable && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#101923] p-8 text-center text-xs leading-7 text-slate-300">
          شتاب‌دهنده WebGL در این مرورگر در دسترس نیست. از نمای دوبعدی استفاده کن یا قابلیت WebGL مرورگر را فعال کن.
        </div>
      )}
      <div className="pointer-events-none absolute right-4 top-4 rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-[9px] leading-5 text-slate-300 backdrop-blur">
        <div className="font-mono text-teal-300" dir="ltr">3D SYSTEM ATLAS</div>
        چرخش: کشیدن · بزرگ‌نمایی: اسکرول · انتخاب: کلیک روی لایه یا ماژول
      </div>
      <div className="pointer-events-none absolute bottom-4 left-4 rounded-lg border border-white/10 bg-slate-950/70 px-3 py-2 text-[8px] font-mono text-slate-400" dir="ltr">
        THREE.JS / WEBGL · 69 CANONICAL MODULE NODES
      </div>
    </div>
  );
}
