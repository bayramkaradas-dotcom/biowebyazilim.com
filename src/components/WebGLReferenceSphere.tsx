import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import * as THREE from 'three';
import {ArrowRight, ExternalLink, RotateCcw, X} from 'lucide-react';
import {BIOWEB_REFERENCES, type ReferenceItem} from '../data/biowebData';

interface WebGLReferenceSphereProps {
  onSelectReference: (id: string) => void;
}

interface SpherePlaneItem {
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  basePos: THREE.Vector3;
  refItem: ReferenceItem;
  aspect: number;
}

export function WebGLReferenceSphere({onSelectReference}: WebGLReferenceSphereProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [hoveredRef, setHoveredRef] = useState<ReferenceItem | null>(null);
  const [zoomedRef, setZoomedRef] = useState<ReferenceItem | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const collapseZoomRef = useRef<(() => void) | null>(null);
  const resetSpinRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setFallbackMode(true);
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !('ontouchstart' in window),
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const gl = renderer.getContext();
    const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = debugExt ? String(gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL)) : '';
    const isSoftware = /swiftshader|llvmpipe|softpipe/i.test(rendererStr);

    if (isSoftware) {
      renderer.dispose();
      setFallbackMode(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 560;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);

    const pxToWorld = (px: number, viewH: number) =>
      px * ((2 * 12 * Math.tan((30 * Math.PI) / 180)) / viewH);

    const sphereGroup = new THREE.Group();
    scene.add(sphereGroup);

    const totalPlanes = 16;
    const planeItems: SpherePlaneItem[] = [];
    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin('anonymous');

    const getRadii = (w: number, h: number) => {
      const mobile = w <= 640;
      const mid = w > 640 && w <= 1280;
      const baseR = mobile ? Math.min(w * 0.44, 185) : mid ? 205 : 238;
      const planePx = mobile ? 96 : mid ? 118 : 138;
      return {
        rx: pxToWorld(baseR, h),
        ry: pxToWorld(baseR * 0.88, h),
        rz: pxToWorld(baseR, h),
        planeWorld: pxToWorld(planePx, h),
      };
    };

    let layout = getRadii(width, height);

    const sharedGeo = new THREE.PlaneGeometry(1, 1);

    for (let i = 0; i < totalPlanes; i++) {
      const refItem = BIOWEB_REFERENCES[i % BIOWEB_REFERENCES.length];
      const y = i * (2 / totalPlanes) - 1 + 1 / totalPlanes;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const angle = Math.PI * (3 - Math.sqrt(5)) * i;

      const basePos = new THREE.Vector3(
        Math.cos(angle) * r * layout.rx,
        y * layout.ry,
        Math.sin(angle) * r * layout.rz,
      );

      const mat = new THREE.MeshBasicMaterial({
        color: 0x1b1b1d,
        transparent: true,
        opacity: 0.96,
        side: THREE.DoubleSide,
        depthWrite: false,
      });

      const mesh = new THREE.Mesh(sharedGeo, mat);
      mesh.position.copy(basePos);
      mesh.scale.set(layout.planeWorld, layout.planeWorld * (9 / 16), 1);
      mesh.userData.index = i;
      sphereGroup.add(mesh);

      planeItems.push({
        mesh,
        basePos,
        refItem,
        aspect: 16 / 9,
      });

      textureLoader.load(
        refItem.imageUrl,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = Math.min(4, renderer?.capabilities.getMaxAnisotropy() ?? 1);
          mat.map = tex;
          mat.color.setHex(0xffffff);
          mat.needsUpdate = true;
        },
        undefined,
        () => {
          // Keep clean dark glass tone if texture fails
        },
      );
    }

    // Spin & Interaction State (exact Kai Renn Fibonacci Sphere model)
    const velocity = {x: 0, y: 0};
    const targetAngle = {x: 0, y: 0};
    const smoothAngle = {x: 0, y: 0};
    let userHasInteracted = false;
    let pointerDown = false;
    let lastPointer = {x: 0, y: 0};
    let totalDragDist = 0;
    let startPointer = {x: 0, y: 0};

    const autoSpinAxis = new THREE.Vector3(
      Math.sin((23 * Math.PI) / 180),
      Math.cos((23 * Math.PI) / 180),
      0,
    ).normalize();
    const autoSpinQuat = new THREE.Quaternion();
    const worldY = new THREE.Vector3(0, 1, 0);
    const worldX = new THREE.Vector3(1, 0, 0);
    const qYaw = new THREE.Quaternion();
    const qPitch = new THREE.Quaternion();

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-99, -99);
    let needsRaycast = false;
    let currentHoverIndex = -1;

    // Expand / Zoom State
    let zoomedIndex = -1;
    const expandState = {value: 0};
    let expandTween: gsap.core.Tween | null = null;

    const triggerCollapse = () => {
      if (zoomedIndex === -1) return;
      expandTween?.kill();
      expandTween = gsap.to(expandState, {
        value: 0,
        duration: 0.72,
        ease: 'power4.out',
        onComplete: () => {
          zoomedIndex = -1;
          setZoomedRef(null);
        },
      });
    };

    collapseZoomRef.current = triggerCollapse;

    resetSpinRef.current = () => {
      triggerCollapse();
      velocity.x = 0;
      velocity.y = 0;
      userHasInteracted = false;
    };

    const triggerExpand = (index: number) => {
      if (zoomedIndex === index) {
        triggerCollapse();
        return;
      }
      zoomedIndex = index;
      setZoomedRef(planeItems[index].refItem);
      expandTween?.kill();
      expandTween = gsap.to(expandState, {
        value: 1,
        duration: 0.8,
        ease: 'power4.out',
      });
    };

    const domEl = renderer.domElement;

    const updateNdc = (clientX: number, clientY: number) => {
      const rect = domEl.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      needsRaycast = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDown = true;
      userHasInteracted = true;
      setIsDragging(true);
      lastPointer = {x: e.clientX, y: e.clientY};
      startPointer = {x: e.clientX, y: e.clientY};
      totalDragDist = 0;
      updateNdc(e.clientX, e.clientY);
    };

    const onPointerMove = (e: PointerEvent) => {
      updateNdc(e.clientX, e.clientY);
      if (!pointerDown) return;
      const dx = e.clientX - lastPointer.x;
      const dy = e.clientY - lastPointer.y;
      lastPointer = {x: e.clientX, y: e.clientY};
      totalDragDist += Math.hypot(dx, dy);

      if (zoomedIndex === -1) {
        velocity.x += dx * 0.0011;
        velocity.y += dy * 0.0011;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!pointerDown) return;
      pointerDown = false;
      setIsDragging(false);

      const moved = Math.hypot(e.clientX - startPointer.x, e.clientY - startPointer.y);
      if (moved < 6 && totalDragDist < 10) {
        updateNdc(e.clientX, e.clientY);
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(
          planeItems.map((p) => p.mesh),
          false,
        );
        if (hits.length > 0) {
          const hitIndex = hits[0].object.userData.index as number;
          triggerExpand(hitIndex);
        } else if (zoomedIndex !== -1) {
          triggerCollapse();
        }
      }
    };

    const onPointerLeave = () => {
      pointerDown = false;
      setIsDragging(false);
      pointerNdc.set(-99, -99);
      currentHoverIndex = -1;
      setHoveredRef(null);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && zoomedIndex !== -1) {
        triggerCollapse();
      }
    };

    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('keydown', onKeyDown);

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      layout = getRadii(w, h);

      for (let i = 0; i < totalPlanes; i++) {
        const y = i * (2 / totalPlanes) - 1 + 1 / totalPlanes;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const angle = Math.PI * (3 - Math.sqrt(5)) * i;
        planeItems[i].basePos.set(
          Math.cos(angle) * r * layout.rx,
          y * layout.ry,
          Math.sin(angle) * r * layout.rz,
        );
      }
    };

    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    let rafId = 0;
    const invQuat = new THREE.Quaternion();
    const targetWorldPos = new THREE.Vector3();
    const localZoomTarget = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      if (zoomedIndex === -1) {
        targetAngle.x += velocity.x;
        targetAngle.y += velocity.y;
        velocity.x *= 0.94;
        velocity.y *= 0.94;

        const prevX = smoothAngle.x;
        const prevY = smoothAngle.y;
        smoothAngle.x += (targetAngle.x - smoothAngle.x) * 0.11;
        smoothAngle.y += (targetAngle.y - smoothAngle.y) * 0.11;

        const dYaw = smoothAngle.x - prevX;
        const dPitch = smoothAngle.y - prevY;

        if (Math.abs(dYaw) > 1e-6 || Math.abs(dPitch) > 1e-6) {
          qYaw.setFromAxisAngle(worldY, dYaw);
          qPitch.setFromAxisAngle(worldX, dPitch);
          sphereGroup.quaternion.premultiply(qYaw).premultiply(qPitch);
        }

        if (!userHasInteracted) {
          autoSpinQuat.setFromAxisAngle(autoSpinAxis, 0.0014);
          sphereGroup.quaternion.premultiply(autoSpinQuat);
        }
      }

      invQuat.copy(sphereGroup.quaternion).invert();

      const viewH = container.clientHeight || 560;
      const viewW = container.clientWidth || 960;
      const expandH = pxToWorld(viewH * 0.62, viewH);
      const maxExpandW = pxToWorld(viewW - 40, viewH);
      const expandW = Math.min(expandH * (16 / 9), maxExpandW);
      const finalExpandH = expandW * (9 / 16);

      const ex = expandState.value;

      for (let i = 0; i < planeItems.length; i++) {
        const item = planeItems[i];
        item.mesh.quaternion.copy(invQuat);

        if (ex > 0.001 && zoomedIndex !== -1) {
          if (i === zoomedIndex) {
            targetWorldPos.set(0, 0.25, 3.4);
            localZoomTarget.copy(targetWorldPos);
            sphereGroup.worldToLocal(localZoomTarget);
            item.mesh.position.lerpVectors(item.basePos, localZoomTarget, ex);

            const w = THREE.MathUtils.lerp(layout.planeWorld, expandW, ex);
            const h = THREE.MathUtils.lerp(layout.planeWorld * (9 / 16), finalExpandH, ex);
            item.mesh.scale.set(w, h, 1);
            item.mesh.material.opacity = 1;
            item.mesh.renderOrder = 20;
          } else {
            targetWorldPos.copy(item.basePos).multiplyScalar(1 + 0.8 * ex);
            item.mesh.position.copy(targetWorldPos);
            item.mesh.scale.set(layout.planeWorld, layout.planeWorld * (9 / 16), 1);
            item.mesh.material.opacity = THREE.MathUtils.lerp(0.96, 0.1, ex);
            item.mesh.renderOrder = 1;
          }
        } else {
          item.mesh.position.copy(item.basePos);
          item.mesh.scale.set(layout.planeWorld, layout.planeWorld * (9 / 16), 1);
          item.mesh.material.opacity = 0.96;
          item.mesh.renderOrder = 1;
        }
      }

      if (needsRaycast && !pointerDown) {
        needsRaycast = false;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(
          planeItems.map((p) => p.mesh),
          false,
        );
        const nextIdx = hits.length > 0 ? (hits[0].object.userData.index as number) : -1;
        if (nextIdx !== currentHoverIndex) {
          currentHoverIndex = nextIdx;
          setHoveredRef(nextIdx >= 0 ? planeItems[nextIdx].refItem : null);
        }
      }

      renderer?.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(rafId);
      setFallbackMode(true);
    };
    domEl.addEventListener('webglcontextlost', onContextLost);

    return () => {
      cancelAnimationFrame(rafId);
      expandTween?.kill();
      ro.disconnect();
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('keydown', onKeyDown);
      domEl.removeEventListener('webglcontextlost', onContextLost);
      sharedGeo.dispose();
      planeItems.forEach((p) => {
        p.mesh.material.map?.dispose();
        p.mesh.material.dispose();
      });
      renderer?.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  if (fallbackMode) {
    return (
      <div className="bioweb-sphere-fallback">
        <div className="bioweb-sphere-fallback-grid">
          {BIOWEB_REFERENCES.slice(0, 6).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectReference(item.id)}
              className="bioweb-sphere-fallback-card"
            >
              <img
                src={item.imageUrl}
                alt={item.client}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="bioweb-sphere-fallback-label">{item.client}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bioweb-sphere-shell">
      <div
        ref={mountRef}
        className={`bioweb-sphere-canvas ${
          hoveredRef ? 'is-hovering' : isDragging ? 'is-grabbing' : 'is-grab'
        }`}
        aria-label="3D WebGL İnteraktif Referans Küresi"
      />

      {/* Top subtle controls */}
      <div className="bioweb-sphere-top-bar">
        <span className="bioweb-sphere-hint">
          {zoomedRef ? 'ESC VEYA BOŞLUĞA TIKLAYARAK KAPATIN' : 'KEŞFETMEK İÇİN KÜREYİ SÜRÜKLEYİN · İNCELEMEK İÇİN TIKLAYIN'}
        </span>
        <button
          type="button"
          onClick={() => resetSpinRef.current?.()}
          className="bioweb-sphere-reset-btn"
          title="Küre dönüşünü sıfırla"
        >
          <RotateCcw size={13} />
          <span>Sıfırla</span>
        </button>
      </div>

      {/* Hover caption when not zoomed */}
      {!zoomedRef && hoveredRef && (
        <div className="bioweb-sphere-caption" aria-live="polite">
          <span className="bioweb-sphere-caption-title">{hoveredRef.client}</span>
          <span className="bioweb-sphere-caption-cat">
            {hoveredRef.categoryLabel}, {hoveredRef.year}
          </span>
        </div>
      )}

      {/* Expanded Overview Panel (from Kai Renn View 1 spec) */}
      {zoomedRef && (
        <div className="bioweb-sphere-overview" role="dialog" aria-label={zoomedRef.client}>
          <div className="bioweb-sphere-overview-head">
            <div className="flex flex-wrap items-baseline gap-2.5">
              <strong className="text-[16px] font-medium text-[#ededeb]">
                {zoomedRef.client}
              </strong>
              <span className="bioweb-serif-muted text-[15px]">
                {zoomedRef.categoryLabel}, {zoomedRef.year}
              </span>
            </div>
            <button
              type="button"
              onClick={() => collapseZoomRef.current?.()}
              className="bioweb-sphere-close-pill"
            >
              <X size={13} />
              <span>Kapat</span>
            </button>
          </div>

          <p className="bioweb-sphere-overview-desc">{zoomedRef.summary}</p>

          <div className="bioweb-sphere-overview-foot">
            <div className="flex flex-wrap gap-2">
              <span className="bioweb-sphere-tag">16:9 Önizleme</span>
              <span className="bioweb-sphere-tag">{zoomedRef.domain}</span>
              <span className="bioweb-sphere-tag">Canlı WebGL</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={zoomedRef.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bioweb-secondary-btn h-9 px-4 text-xs inline-flex items-center gap-1.5 no-underline"
              >
                <span>Canlı Site</span>
                <ExternalLink size={12} />
              </a>
              <button
                type="button"
                onClick={() => onSelectReference(zoomedRef.id)}
                className="strata-modal-cta h-9 px-4 text-xs"
              >
                <span>Proje Detayı</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
