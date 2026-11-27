import * as THREE from 'three';

export interface ProceduralTextureSet {
  gridColorTex: THREE.CanvasTexture;
  circuitRoughnessTex: THREE.CanvasTexture;
  contactShadowTex: THREE.CanvasTexture;
  hazeGlowTex: THREE.CanvasTexture;
  dispose: () => void;
}

export function createProceduralTextures(maxAnisotropy: number): ProceduralTextureSet {
  // 1. Etched grid & calibration markings color texture (SRGB)
  const gridCanvas = document.createElement('canvas');
  gridCanvas.width = 512;
  gridCanvas.height = 512;
  const gCtx = gridCanvas.getContext('2d')!;
  gCtx.clearRect(0, 0, 512, 512);

  // Subtle translucent base tint
  gCtx.fillStyle = 'rgba(159, 240, 236, 0.03)';
  gCtx.fillRect(0, 0, 512, 512);

  // Fine calibration grid
  const step = 32;
  gCtx.strokeStyle = 'rgba(159, 240, 236, 0.22)';
  gCtx.lineWidth = 1;
  for (let i = step; i < 512; i += step) {
    gCtx.beginPath();
    gCtx.moveTo(i, 16);
    gCtx.lineTo(i, 496);
    gCtx.stroke();

    gCtx.beginPath();
    gCtx.moveTo(16, i);
    gCtx.lineTo(496, i);
    gCtx.stroke();
  }

  // Major crosshairs
  gCtx.strokeStyle = 'rgba(189, 247, 238, 0.48)';
  gCtx.lineWidth = 1.5;
  for (let x = 64; x < 512; x += 128) {
    for (let y = 64; y < 512; y += 128) {
      gCtx.beginPath();
      gCtx.moveTo(x - 8, y);
      gCtx.lineTo(x + 8, y);
      gCtx.moveTo(x, y - 8);
      gCtx.lineTo(x, y + 8);
      gCtx.stroke();
    }
  }

  // Outer perimeter border
  gCtx.strokeStyle = 'rgba(159, 240, 236, 0.55)';
  gCtx.lineWidth = 3;
  gCtx.strokeRect(10, 10, 492, 492);

  const gridColorTex = new THREE.CanvasTexture(gridCanvas);
  gridColorTex.colorSpace = THREE.SRGBColorSpace;
  gridColorTex.anisotropy = maxAnisotropy;
  gridColorTex.needsUpdate = true;

  // 2. Micro-brushed & etched roughness data map (linear NoColorSpace)
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = 256;
  roughCanvas.height = 256;
  const rCtx = roughCanvas.getContext('2d')!;
  rCtx.fillStyle = '#383838';
  rCtx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 2) {
    const lum = 42 + Math.floor((Math.sin(y * 0.7) * 0.5 + 0.5) * 28);
    rCtx.fillStyle = `rgb(${lum},${lum},${lum})`;
    rCtx.fillRect(0, y, 256, 1);
  }
  rCtx.strokeStyle = '#707070';
  rCtx.lineWidth = 1;
  for (let i = 32; i < 256; i += 32) {
    rCtx.strokeRect(i - 2, i - 2, 4, 4);
  }

  const circuitRoughnessTex = new THREE.CanvasTexture(roughCanvas);
  circuitRoughnessTex.colorSpace = THREE.NoColorSpace;
  circuitRoughnessTex.wrapS = THREE.RepeatWrapping;
  circuitRoughnessTex.wrapT = THREE.RepeatWrapping;
  circuitRoughnessTex.anisotropy = maxAnisotropy;
  circuitRoughnessTex.needsUpdate = true;

  // 3. Soft radial contact shadow texture
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sCtx = shadowCanvas.getContext('2d')!;
  const shadowGrad = sCtx.createRadialGradient(128, 128, 8, 128, 128, 124);
  shadowGrad.addColorStop(0, 'rgba(5, 3, 12, 0.85)');
  shadowGrad.addColorStop(0.45, 'rgba(14, 9, 32, 0.45)');
  shadowGrad.addColorStop(1, 'rgba(13, 12, 17, 0)');
  sCtx.fillStyle = shadowGrad;
  sCtx.fillRect(0, 0, 256, 256);

  const contactShadowTex = new THREE.CanvasTexture(shadowCanvas);
  contactShadowTex.colorSpace = THREE.SRGBColorSpace;
  contactShadowTex.needsUpdate = true;

  // 4. Radial violet-teal atmospheric haze glow texture
  const hazeCanvas = document.createElement('canvas');
  hazeCanvas.width = 512;
  hazeCanvas.height = 512;
  const hCtx = hazeCanvas.getContext('2d')!;
  const hazeGrad = hCtx.createRadialGradient(256, 256, 12, 256, 256, 250);
  hazeGrad.addColorStop(0, 'rgba(111, 90, 220, 0.72)');
  hazeGrad.addColorStop(0.38, 'rgba(77, 25, 177, 0.44)');
  hazeGrad.addColorStop(0.72, 'rgba(65, 32, 138, 0.14)');
  hazeGrad.addColorStop(1, 'rgba(13, 12, 17, 0)');
  hCtx.fillStyle = hazeGrad;
  hCtx.fillRect(0, 0, 512, 512);

  const hazeGlowTex = new THREE.CanvasTexture(hazeCanvas);
  hazeGlowTex.colorSpace = THREE.SRGBColorSpace;
  hazeGlowTex.needsUpdate = true;

  return {
    gridColorTex,
    circuitRoughnessTex,
    contactShadowTex,
    hazeGlowTex,
    dispose: () => {
      gridColorTex.dispose();
      circuitRoughnessTex.dispose();
      contactShadowTex.dispose();
      hazeGlowTex.dispose();
    },
  };
}
