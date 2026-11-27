import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RectAreaLightUniformsLib} from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {createProceduralTextures} from './proceduralTextures';

export type SlabFocusMode = 'none' | 'benchmark' | 'redteam';

export interface StrataSceneController {
  setPointerTarget: (nx: number, ny: number) => void;
  setFocusMode: (mode: SlabFocusMode) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
}

// Pre-allocated scratch objects for zero-GC animation loop
const _dummy = new THREE.Object3D();
const _colorA = new THREE.Color('#3ff299');
const _colorB = new THREE.Color('#6f5adc');
const _colorC = new THREE.Color('#4d19b1');
const _scratchColor = new THREE.Color();

function detectSoftwareWebGL(): boolean {
  const probeCanvas = document.createElement('canvas');
  const gl = probeCanvas.getContext('webgl2');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

function createRoundedFrameShape(
  outerW: number,
  outerH: number,
  outerR: number,
  inset: number,
): THREE.Shape {
  const outer = createRoundedRectShape(outerW, outerH, outerR);
  const innerW = outerW - inset * 2;
  const innerH = outerH - inset * 2;
  const innerR = Math.max(0.04, outerR - inset * 0.7);
  const hw = innerW / 2;
  const hh = innerH / 2;

  const hole = new THREE.Path();
  hole.moveTo(-hw + innerR, -hh);
  hole.lineTo(hw - innerR, -hh);
  hole.quadraticCurveTo(hw, -hh, hw, -hh + innerR);
  hole.lineTo(hw, hh - innerR);
  hole.quadraticCurveTo(hw, hh, hw - innerR, hh);
  hole.lineTo(-hw + innerR, hh);
  hole.quadraticCurveTo(-hw, hh, -hw, hh - innerR);
  hole.lineTo(-hw, -hh + innerR);
  hole.quadraticCurveTo(-hw, -hh, -hw + innerR, -hh);
  outer.holes.push(hole);
  return outer;
}

export function mountStrataSlabsScene(
  container: HTMLElement,
  onContextLost?: () => void,
): StrataSceneController {
  const isSoftwareGl = detectSoftwareWebGL();
  const disposables: Array<{dispose: () => void}> = [];

  const width = Math.max(1, container.clientWidth);
  const height = Math.max(1, container.clientHeight);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.setClearColor(0x0d0c11, 0);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0d0c11, 0.032);

  // Isometric-inspired telephoto perspective camera for rich depth without harsh distortion
  const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 80);
  camera.position.set(5.45, 4.35, 5.65);
  camera.lookAt(0, -0.05, 0);

  // Mandatory Studio Environment Map
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
  scene.environment = envTarget.texture;
  roomEnv.dispose();
  pmremGenerator.dispose();
  disposables.push(envTarget);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const textures = createProceduralTextures(maxAniso);
  disposables.push(textures);

  // Studio 3-point lighting + RectAreaLight softboxes on hardware GPUs
  const hemiLight = new THREE.HemisphereLight(0x9ff0ec, 0x1a1230, 0.95);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff5e8, 1.85);
  keyLight.position.set(4.5, 8.2, 3.8);
  keyLight.castShadow = !isSoftwareGl;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 20;
  keyLight.shadow.camera.left = -4;
  keyLight.shadow.camera.right = 4;
  keyLight.shadow.camera.top = 4;
  keyLight.shadow.camera.bottom = -4;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.02;
  scene.add(keyLight);

  const tealRimLight = new THREE.DirectionalLight(0x9ff0ec, 1.45);
  tealRimLight.position.set(-5.2, 4.5, -2.5);
  scene.add(tealRimLight);

  const violetUnderLight = new THREE.PointLight(0x6f5adc, 6.5, 16, 1.6);
  violetUnderLight.position.set(-0.6, -2.6, 0.8);
  scene.add(violetUnderLight);

  const tealTopAccent = new THREE.PointLight(0x9ff0ec, 3.4, 12, 1.8);
  tealTopAccent.position.set(1.2, 2.9, -0.6);
  scene.add(tealTopAccent);

  if (!isSoftwareGl) {
    RectAreaLightUniformsLib.init();
    const tealSoftbox = new THREE.RectAreaLight(0x9ff0ec, 3.2, 4.2, 2.2);
    tealSoftbox.position.set(-3.4, 3.8, 3.4);
    tealSoftbox.lookAt(0, 0.4, 0);
    scene.add(tealSoftbox);

    const violetSoftbox = new THREE.RectAreaLight(0x6f5adc, 4.0, 4.5, 2.4);
    violetSoftbox.position.set(3.2, -1.8, -3.2);
    violetSoftbox.lookAt(0, -0.6, 0);
    scene.add(violetSoftbox);
  }

  // Shared geometries & materials for composite 3-12 part procedural slabs
  const slabSize = 3.25;
  const slabRadius = 0.22;

  const coreShape = createRoundedRectShape(slabSize - 0.12, slabSize - 0.12, slabRadius - 0.03);
  const coreGeo = new THREE.ExtrudeGeometry(coreShape, {
    depth: 0.075,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.018,
    bevelSegments: 3,
    curveSegments: 10,
  });
  coreGeo.rotateX(Math.PI / 2);
  coreGeo.center();
  coreGeo.computeTangents();
  disposables.push(coreGeo);

  const frameShape = createRoundedFrameShape(slabSize, slabSize, slabRadius, 0.11);
  const frameGeo = new THREE.ExtrudeGeometry(frameShape, {
    depth: 0.105,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.016,
    bevelSegments: 3,
    curveSegments: 10,
  });
  frameGeo.rotateX(Math.PI / 2);
  frameGeo.center();
  frameGeo.computeTangents();
  disposables.push(frameGeo);

  const pinGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.145, 16);
  disposables.push(pinGeo);

  const carrierPlaneGeo = new THREE.PlaneGeometry(slabSize - 0.34, slabSize - 0.34);
  carrierPlaneGeo.rotateX(-Math.PI / 2);
  disposables.push(carrierPlaneGeo);

  // Materials with calibrated roughness/metalness contrast (>= 0.25)
  const makeGlassMat = (tint: number, attenuation: number, emissive: number, emissiveInt: number) => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: tint,
      metalness: 0.05,
      roughness: 0.12,
      roughnessMap: textures.circuitRoughnessTex,
      transmission: isSoftwareGl ? 0 : 0.78,
      transparent: true,
      opacity: isSoftwareGl ? 0.42 : 0.94,
      ior: 1.52,
      thickness: 0.45,
      attenuationColor: new THREE.Color(attenuation),
      attenuationDistance: 1.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      emissive: new THREE.Color(emissive),
      emissiveIntensity: emissiveInt,
      depthWrite: false,
    });
    disposables.push(mat);
    return mat;
  };

  const brushedTealFrameMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b6e75,
    metalness: 0.92,
    roughness: 0.38,
    roughnessMap: textures.circuitRoughnessTex,
    anisotropy: 0.85,
    anisotropyRotation: Math.PI * 0.25,
    emissive: 0x164a4d,
    emissiveIntensity: 0.35,
  });
  disposables.push(brushedTealFrameMat);

  const brushedVioletFrameMat = new THREE.MeshPhysicalMaterial({
    color: 0x45357d,
    metalness: 0.92,
    roughness: 0.42,
    roughnessMap: textures.circuitRoughnessTex,
    anisotropy: 0.85,
    emissive: 0x2c146e,
    emissiveIntensity: 0.48,
  });
  disposables.push(brushedVioletFrameMat);

  const pinMetalMat = new THREE.MeshStandardMaterial({
    color: 0xbdf7ee,
    metalness: 0.95,
    roughness: 0.18,
    emissive: 0x3ba8a2,
    emissiveIntensity: 0.4,
  });
  disposables.push(pinMetalMat);

  const stackRoot = new THREE.Group();
  scene.add(stackRoot);

  // Soft radial contact shadow grounded beneath stack
  const shadowGeo = new THREE.PlaneGeometry(5.6, 5.6);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: textures.contactShadowTex,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
  });
  const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
  contactShadow.position.y = -2.05;
  stackRoot.add(contactShadow);
  disposables.push(shadowGeo, shadowMat);

  // Helper to assemble the 7-part base chassis of each slab
  const pinOffset = slabSize / 2 - 0.16;
  const pinPositions: Array<[number, number]> = [
    [-pinOffset, -pinOffset],
    [pinOffset, -pinOffset],
    [pinOffset, pinOffset],
    [-pinOffset, pinOffset],
  ];

  function createSlabChassis(
    glassMat: THREE.Material,
    frameMat: THREE.Material,
    renderOrderBase: number,
  ): THREE.Group {
    const group = new THREE.Group();

    const coreMesh = new THREE.Mesh(coreGeo, glassMat);
    coreMesh.castShadow = !isSoftwareGl;
    coreMesh.receiveShadow = !isSoftwareGl;
    coreMesh.renderOrder = renderOrderBase;
    group.add(coreMesh);

    const frameMesh = new THREE.Mesh(frameGeo, frameMat);
    frameMesh.castShadow = !isSoftwareGl;
    frameMesh.receiveShadow = !isSoftwareGl;
    group.add(frameMesh);

    for (const [px, pz] of pinPositions) {
      const pin = new THREE.Mesh(pinGeo, pinMetalMat);
      pin.position.set(px, 0, pz);
      group.add(pin);
    }

    return group;
  }

  // =========================================================================
  // SLAB 1 (TOP): Grid of Data Points + Flowing Teal Particles
  // =========================================================================
  const slab1Glass = makeGlassMat(0x9ff0ec, 0x6ce8e0, 0x154d52, 0.25);
  const slab1Group = createSlabChassis(slab1Glass, brushedTealFrameMat, 4);
  const baseY1 = 1.24;
  slab1Group.position.y = baseY1;
  stackRoot.add(slab1Group);

  const gridPlaneMat = new THREE.MeshBasicMaterial({
    map: textures.gridColorTex,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const gridPlane = new THREE.Mesh(carrierPlaneGeo, gridPlaneMat);
  gridPlane.position.y = 0.062;
  slab1Group.add(gridPlane);
  disposables.push(gridPlaneMat);

  // 12x12 InstancedMesh grid nodes
  const gridDim = 12;
  const nodeCount = gridDim * gridDim;
  const nodeGeo = new THREE.BoxGeometry(0.055, 0.022, 0.055);
  const nodeMat = new THREE.MeshStandardMaterial({
    color: 0x9ff0ec,
    roughness: 0.25,
    metalness: 0.4,
    emissive: 0x9ff0ec,
    emissiveIntensity: 1.1,
  });
  const gridNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
  const gridSpan = slabSize - 0.72;
  const nodeBaseCoords: Array<{x: number; z: number; phase: number}> = [];

  for (let ix = 0; ix < gridDim; ix++) {
    for (let iz = 0; iz < gridDim; iz++) {
      const idx = ix * gridDim + iz;
      const x = -gridSpan / 2 + (ix / (gridDim - 1)) * gridSpan;
      const z = -gridSpan / 2 + (iz / (gridDim - 1)) * gridSpan;
      const phase = ix * 0.42 + iz * 0.37;
      nodeBaseCoords.push({x, z, phase});

      _dummy.position.set(x, 0.075, z);
      _dummy.scale.set(1, 1, 1);
      _dummy.updateMatrix();
      gridNodes.setMatrixAt(idx, _dummy.matrix);
      gridNodes.setColorAt(idx, _colorA);
    }
  }
  gridNodes.instanceMatrix.needsUpdate = true;
  if (gridNodes.instanceColor) gridNodes.instanceColor.needsUpdate = true;
  gridNodes.computeBoundingSphere();
  slab1Group.add(gridNodes);
  disposables.push(nodeGeo, nodeMat);

  // 36 flowing data pulse capsules gliding along grid lanes
  const particleCount = 36;
  const particleGeo = new THREE.BoxGeometry(0.14, 0.028, 0.036);
  const particleMat = new THREE.MeshBasicMaterial({
    color: 0xbdf7ee,
    transparent: true,
    opacity: 0.92,
  });
  const flowingParticles = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
  flowingParticles.frustumCulled = false;
  const particleLanes = Array.from({length: particleCount}, (_, i) => ({
    laneZ: -gridSpan / 2 + ((i % gridDim) / (gridDim - 1)) * gridSpan,
    speed: 0.42 + (i % 5) * 0.11,
    offset: (i * 0.27) % 1,
    axis: i % 2 === 0 ? 0 : 1,
  }));
  slab1Group.add(flowingParticles);
  disposables.push(particleGeo, particleMat);

  // =========================================================================
  // SLAB 2 (UPPER-MID): Flowing Light Waves (onBeforeCompile PBR extension)
  // =========================================================================
  const slab2Glass = makeGlassMat(0x7ad7e8, 0x5c7ce6, 0x1d2b66, 0.28);
  const slab2Group = createSlabChassis(slab2Glass, brushedTealFrameMat, 3);
  const baseY2 = 0.41;
  slab2Group.position.y = baseY2;
  stackRoot.add(slab2Group);

  const waveGeo = new THREE.PlaneGeometry(slabSize - 0.36, slabSize - 0.36, 48, 48);
  waveGeo.rotateX(-Math.PI / 2);
  const waveMat = new THREE.MeshPhysicalMaterial({
    color: 0x6f5adc,
    roughness: 0.16,
    metalness: 0.25,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const waveUniforms = {uTime: {value: 0}};
  waveMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = waveUniforms.uTime;
    shader.vertexShader =
      `uniform float uTime;\nvarying float vWaveHeight;\nvarying vec2 vWaveUv;\n` +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        vWaveUv = uv;
        float w1 = sin(position.x * 3.1 + uTime * 1.45) * cos(position.z * 2.4 - uTime * 1.1);
        float w2 = sin((position.x + position.z) * 4.2 - uTime * 1.9) * 0.5;
        float h = (w1 + w2) * 0.085;
        transformed.y += h;
        vWaveHeight = h;
        `,
      );
    shader.fragmentShader =
      `varying float vWaveHeight;\nvarying vec2 vWaveUv;\n` +
      shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `
        #include <emissivemap_fragment>
        float crest = smoothstep(-0.08, 0.1, vWaveHeight);
        vec3 tealCol = vec3(0.623, 0.941, 0.925);
        vec3 violetCol = vec3(0.435, 0.353, 0.863);
        float stripe = smoothstep(0.65, 0.98, sin(vWaveUv.x * 38.0 + vWaveHeight * 12.0));
        totalEmissiveRadiance += mix(violetCol * 0.45, tealCol * 1.15, crest) + tealCol * stripe * 0.45;
        `,
      );
  };
  const waveMesh = new THREE.Mesh(waveGeo, waveMat);
  waveMesh.position.y = 0.08;
  slab2Group.add(waveMesh);
  disposables.push(waveGeo, waveMat);

  // =========================================================================
  // SLAB 3 (LOWER-MID): Quantized Pixel Blocks (Flickering InstancedMesh)
  // =========================================================================
  const slab3Glass = makeGlassMat(0x886be6, 0x5c32c9, 0x2a146b, 0.32);
  const slab3Group = createSlabChassis(slab3Glass, brushedVioletFrameMat, 2);
  const baseY3 = -0.42;
  slab3Group.position.y = baseY3;
  stackRoot.add(slab3Group);

  const voxelDim = 10;
  const voxelCount = voxelDim * voxelDim;
  const voxelGeo = new THREE.BoxGeometry(0.18, 0.08, 0.18);
  const voxelMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.28,
    metalness: 0.65,
    emissive: 0x3b2287,
    emissiveIntensity: 0.65,
  });
  const voxelMesh = new THREE.InstancedMesh(voxelGeo, voxelMat, voxelCount);
  const voxelSpan = slabSize - 0.66;
  const voxelMeta = Array.from({length: voxelCount}, (_, idx) => {
    const ix = Math.floor(idx / voxelDim);
    const iz = idx % voxelDim;
    const x = -voxelSpan / 2 + (ix / (voxelDim - 1)) * voxelSpan;
    const z = -voxelSpan / 2 + (iz / (voxelDim - 1)) * voxelSpan;
    const seed = Math.sin(ix * 12.9898 + iz * 78.233) * 43758.5453;
    const rand = seed - Math.floor(seed);
    return {x, z, phase: rand * Math.PI * 2, speed: 1.1 + rand * 1.8, active: rand > 0.22};
  });
  voxelMesh.computeBoundingSphere();
  slab3Group.add(voxelMesh);
  disposables.push(voxelGeo, voxelMat);

  // =========================================================================
  // SLAB 4 (BOTTOM): Violet Haze & Audit Core Foundation
  // =========================================================================
  const slab4Glass = makeGlassMat(0x5f3ad4, 0x4d19b1, 0x38108c, 0.45);
  const slab4Group = createSlabChassis(slab4Glass, brushedVioletFrameMat, 1);
  const baseY4 = -1.25;
  slab4Group.position.y = baseY4;
  stackRoot.add(slab4Group);

  // Stacked glowing violet haze planes
  const hazeGeo = new THREE.PlaneGeometry(5.1, 5.1);
  hazeGeo.rotateX(-Math.PI / 2);
  const hazeMat = new THREE.MeshBasicMaterial({
    map: textures.hazeGlowTex,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const hazeLower = new THREE.Mesh(hazeGeo, hazeMat);
  hazeLower.position.y = -0.18;
  slab4Group.add(hazeLower);

  const hazeUpperMat = hazeMat.clone();
  hazeUpperMat.opacity = 0.46;
  const hazeUpper = new THREE.Mesh(hazeGeo, hazeUpperMat);
  hazeUpper.position.y = 0.16;
  hazeUpper.scale.set(0.84, 0.84, 0.84);
  slab4Group.add(hazeUpper);
  disposables.push(hazeGeo, hazeMat, hazeUpperMat);

  // Pre-warm shaders on hardware GPUs
  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  // Interactive & animation state
  let pointerX = 0;
  let pointerY = 0;
  let dampedRotY = -0.06;
  let dampedRotX = 0.03;
  let dampedFocus = 0; // -1 = redteam, 0 = neutral, +1 = benchmark
  let focusMode: SlabFocusMode = 'none';
  let disposed = false;
  let frameId = 0;

  const startTime = performance.now();
  let lastTime = startTime;

  const handleContextLost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(frameId);
    clearTimeout(frameId);
    onContextLost?.();
  };
  renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

  function afterDraw(cb: () => void) {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        frameId = window.setTimeout(cb, 80);
      }
    };
    frameId = window.setTimeout(poll, 5);
  }

  function tick() {
    if (disposed) return;

    const now = performance.now();
    const dt = Math.min(0.1, (now - lastTime) / 1000);
    const elapsed = (now - startTime) / 1000;
    lastTime = now;

    // 1. Damped parallax & focus separation
    const targetRotY = -0.06 + pointerX * 0.14;
    const targetRotX = 0.03 + pointerY * 0.08;
    dampedRotY = THREE.MathUtils.damp(dampedRotY, targetRotY, 4.5, dt);
    dampedRotX = THREE.MathUtils.damp(dampedRotX, targetRotX, 4.5, dt);

    stackRoot.rotation.y = dampedRotY + Math.sin(elapsed * 0.35) * 0.035;
    stackRoot.rotation.x = dampedRotX;

    const targetFocus = focusMode === 'benchmark' ? 1 : focusMode === 'redteam' ? -1 : 0;
    dampedFocus = THREE.MathUtils.damp(dampedFocus, targetFocus, 5.2, dt);

    // 2. Smooth slab bobbing & drift
    const spread = Math.abs(dampedFocus) * 0.22;
    slab1Group.position.y = baseY1 + spread + Math.sin(elapsed * 1.15) * 0.045;
    slab2Group.position.y = baseY2 + spread * 0.35 + Math.sin(elapsed * 1.15 - 0.7) * 0.04;
    slab3Group.position.y = baseY3 - spread * 0.35 + Math.sin(elapsed * 1.15 - 1.4) * 0.04;
    slab4Group.position.y = baseY4 - spread + Math.sin(elapsed * 1.15 - 2.1) * 0.035;

    slab1Group.rotation.z = Math.sin(elapsed * 0.65) * 0.012;
    slab2Group.rotation.z = Math.cos(elapsed * 0.58) * 0.012;
    slab3Group.rotation.z = Math.sin(elapsed * 0.52 + 1.1) * 0.012;

    // Highlight intensity response when hovering cards
    slab1Glass.emissiveIntensity = 0.25 + Math.max(0, dampedFocus) * 0.28;
    slab4Glass.emissiveIntensity = 0.45 + Math.max(0, -dampedFocus) * 0.38;

    // 3. Top Slab: pulse grid nodes & stream data particles
    for (let i = 0; i < nodeCount; i++) {
      const n = nodeBaseCoords[i];
      const pulse = 0.5 + 0.5 * Math.sin(elapsed * 2.2 + n.phase);
      _dummy.position.set(n.x, 0.072 + pulse * 0.018, n.z);
      const s = 0.8 + pulse * 0.45;
      _dummy.scale.set(s, 0.7 + pulse * 0.8, s);
      _dummy.rotation.set(0, 0, 0);
      _dummy.updateMatrix();
      gridNodes.setMatrixAt(i, _dummy.matrix);

      _scratchColor.copy(_colorB).lerp(_colorA, 0.4 + pulse * 0.6);
      gridNodes.setColorAt(i, _scratchColor);
    }
    gridNodes.instanceMatrix.needsUpdate = true;
    if (gridNodes.instanceColor) gridNodes.instanceColor.needsUpdate = true;

    for (let i = 0; i < particleCount; i++) {
      const p = particleLanes[i];
      const t = (p.offset + elapsed * p.speed * 0.35) % 1;
      const travel = -gridSpan / 2 + t * gridSpan;
      if (p.axis === 0) {
        _dummy.position.set(travel, 0.095, p.laneZ);
        _dummy.rotation.set(0, 0, 0);
      } else {
        _dummy.position.set(p.laneZ, 0.095, travel);
        _dummy.rotation.set(0, Math.PI / 2, 0);
      }
      const fadeEdge = Math.sin(t * Math.PI);
      _dummy.scale.set(0.6 + fadeEdge * 0.8, 1, 1);
      _dummy.updateMatrix();
      flowingParticles.setMatrixAt(i, _dummy.matrix);
    }
    flowingParticles.instanceMatrix.needsUpdate = true;

    // 4. Slab 2: Flowing light wave shader time
    waveUniforms.uTime.value = elapsed;

    // 5. Slab 3: Quantized pixel block flicker
    for (let i = 0; i < voxelCount; i++) {
      const v = voxelMeta[i];
      if (!v.active) {
        _dummy.scale.set(0, 0, 0);
        _dummy.updateMatrix();
        voxelMesh.setMatrixAt(i, _dummy.matrix);
        continue;
      }
      const flicker = 0.5 + 0.5 * Math.sin(elapsed * v.speed + v.phase);
      const hScale = 0.45 + flicker * 1.45;
      _dummy.position.set(v.x, 0.06 + hScale * 0.04, v.z);
      _dummy.rotation.set(0, 0, 0);
      _dummy.scale.set(1, hScale, 1);
      _dummy.updateMatrix();
      voxelMesh.setMatrixAt(i, _dummy.matrix);

      _scratchColor.copy(_colorC).lerp(_colorB, flicker).lerp(_colorA, Math.max(0, flicker - 0.65) * 2.2);
      voxelMesh.setColorAt(i, _scratchColor);
    }
    voxelMesh.instanceMatrix.needsUpdate = true;
    if (voxelMesh.instanceColor) voxelMesh.instanceColor.needsUpdate = true;

    // 6. Slab 4: Breathe violet haze
    const hazePulse = 0.72 + Math.sin(elapsed * 1.4) * 0.1;
    hazeMat.opacity = hazePulse + Math.max(0, -dampedFocus) * 0.18;

    renderer.render(scene, camera);

    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }
  }

  tick();

  return {
    setPointerTarget: (nx: number, ny: number) => {
      pointerX = THREE.MathUtils.clamp(nx, -1, 1);
      pointerY = THREE.MathUtils.clamp(ny, -1, 1);
    },
    setFocusMode: (mode: SlabFocusMode) => {
      focusMode = mode;
    },
    resize: (newW: number, newH: number) => {
      if (disposed) return;
      const w = Math.max(1, newW);
      const h = Math.max(1, newH);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    },
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
