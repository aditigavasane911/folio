import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const CARD_WIDTH = 1080;
const CARD_HEIGHT = 1440;
const CARD_CORNER_RADIUS = 112;

// Draw HD card artwork onto a rounded canvas without aspect distortion or baked corner artifacts
function createCardCanvas(imgElement, fallbackBg = '#FF6036', fallbackTitle = '', options = {}) {
  const { fit = 'cover', edgeCrop = 0 } = options;
  const canvas = document.createElement('canvas');
  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Clip outer card shape
  ctx.beginPath();
  ctx.roundRect(0, 0, CARD_WIDTH, CARD_HEIGHT, CARD_CORNER_RADIUS);
  ctx.clip();

  // Solid matched backdrop
  ctx.fillStyle = fallbackBg;
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  if (imgElement && imgElement.naturalWidth && imgElement.naturalHeight) {
    try {
      const iw = imgElement.naturalWidth;
      const ih = imgElement.naturalHeight;
      const insetX = iw * edgeCrop;
      const insetY = ih * edgeCrop;
      const sx = insetX;
      const sy = insetY;
      const sw = Math.max(1, iw - insetX * 2);
      const sh = Math.max(1, ih - insetY * 2);

      const scale =
        fit === 'contain'
          ? Math.min(CARD_WIDTH / sw, CARD_HEIGHT / sh)
          : Math.max(CARD_WIDTH / sw, CARD_HEIGHT / sh);

      const dw = sw * scale;
      const dh = sh * scale;
      const dx = (CARD_WIDTH - dw) / 2;
      const dy = (CARD_HEIGHT - dh) / 2;

      if (fit === 'contain' && edgeCrop > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(dx, dy, dw, dh, Math.min(dw, dh) * 0.085);
        ctx.clip();
        ctx.drawImage(imgElement, sx, sy, sw, sh, dx, dy, dw, dh);
        ctx.restore();
      } else {
        ctx.drawImage(imgElement, sx, sy, sw, sh, dx, dy, dw, dh);
      }
    } catch (_) {}
  } else if (fallbackTitle) {
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 68px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(fallbackTitle, CARD_WIDTH / 2, CARD_HEIGHT / 2);
  }

  return canvas;
}

export default function TwistBandHero({
  projects = [],
  onSelectProject,
  radius = 4.2,
  tilt = 20,
  twist = 34,
  autoSpeed = 6,
  hint = 'DRAG TO SPIN',
}) {
  const mountRef = useRef(null);
  const pillRef = useRef(null);
  const [hoveredProject, setHoveredProject] = useState(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let isDisposed = false;
    let animFrameId = 0;

    // --- Renderer Setup ---
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight, false);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);

    const ring = new THREE.Group();
    scene.add(ring);

    // --- Card Configuration ---
    const count = Math.max(12, projects.length);
    const step = (Math.PI * 2) / count;
    const span = step * 0.90;
    // Match exact physical mesh ratio to 3:4 HD canvas aspect ratio to prevent distortion
    const cardH = (radius * span) * (CARD_HEIGHT / CARD_WIDTH);
    const twistRad = (twist * Math.PI) / 180;
    const maxAnisotropy = Math.min(16, renderer.capabilities?.getMaxAnisotropy?.() || 8);

    const cards = [];
    const geometries = [];
    const materials = [];
    const textures = [];

    const defaultColors = ['#f1eae4', '#0b0909', '#fef7ed', '#120f0f', '#faece1', '#fd5405', '#f1eae4', '#0a0a0a'];

    for (let i = 0; i < count; i++) {
      const proj = projects[i % projects.length];
      const bg = proj?.bg || defaultColors[i % defaultColors.length];
      const canvasOptions = {
        fit: proj?.fit || 'cover',
        edgeCrop: proj?.edgeCrop ?? 0
      };

      const planeGeom = new THREE.PlaneGeometry(1, 1, 24, 1);
      geometries.push(planeGeom);

      // HD Texture with rounded card artwork
      const cardCanvas = createCardCanvas(null, bg, proj?.title || `Project ${i + 1}`, canvasOptions);
      const texture = new THREE.CanvasTexture(cardCanvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = maxAnisotropy;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      textures.push(texture);

      // Preload project HD image onto texture (same-origin static path)
      if (proj && proj.image) {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (!isDisposed) {
            texture.image = createCardCanvas(img, bg, '', canvasOptions);
            texture.needsUpdate = true;
          }
        };
        img.src = proj.image;
      }

      // Front Face
      const frontMat = new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.FrontSide,
        transparent: true,
        alphaTest: 0.4,
      });
      materials.push(frontMat);
      const frontMesh = new THREE.Mesh(planeGeom, frontMat);
      frontMesh.userData.cardIndex = i;
      frontMesh.frustumCulled = false;
      ring.add(frontMesh);

      // Back Face (mirrored UVs so inside reads correctly)
      const backGeom = new THREE.BufferGeometry();
      backGeom.setAttribute('position', planeGeom.attributes.position);
      const backUvs = planeGeom.attributes.uv.clone();
      for (let j = 0; j < backUvs.count; j++) backUvs.setX(j, 1 - backUvs.getX(j));
      backGeom.setAttribute('uv', backUvs);
      backGeom.setIndex(planeGeom.index);
      geometries.push(backGeom);

      const backMat = new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.BackSide,
        transparent: true,
        alphaTest: 0.4,
      });
      materials.push(backMat);
      const backMesh = new THREE.Mesh(backGeom, backMat);
      backMesh.userData.cardIndex = i;
      backMesh.frustumCulled = false;
      ring.add(backMesh);

      // Cache original vertex UVs for curve deformation
      const posAttr = planeGeom.attributes.position;
      const uv0 = new Float32Array(posAttr.count * 2);
      for (let j = 0; j < posAttr.count; j++) {
        uv0[j * 2] = posAttr.getX(j) + 0.5;
        uv0[j * 2 + 1] = posAttr.getY(j);
      }

      cards.push({ mesh: frontMesh, base: i * step, uv0 });
    }

    // --- Ribbon Wave & Twist Math ---
    const updateCurve = (rot) => {
      for (const { mesh, base, uv0 } of cards) {
        const pos = mesh.geometry.attributes.position;
        for (let j = 0; j < pos.count; j++) {
          const u = uv0[j * 2];
          const v = uv0[j * 2 + 1];
          const phi = base + rot + (u - 0.5) * span;
          const sx = Math.sin(phi);
          const cz = Math.cos(phi);
          const alpha = twistRad * sx * sx;
          const wave = radius * 0.09 * Math.sin(2 * phi + 0.6);
          const h = v * cardH;

          pos.setXYZ(
            j,
            radius * sx + h * Math.sin(alpha) * sx,
            wave + h * Math.cos(alpha),
            radius * cz + h * Math.sin(alpha) * cz
          );
        }
        pos.needsUpdate = true;
        mesh.geometry.computeBoundingSphere();
      }
    };

    // --- Camera Projection & Auto-Fit Recenter ---
    const updateSize = () => {
      const w = container.clientWidth || window.innerWidth || 1;
      const h = container.clientHeight || window.innerHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;

      const dist = radius * 3;
      const halfW = radius / 0.6;
      const halfH = Math.max(halfW / camera.aspect, radius * 1.05);
      camera.fov = (2 * Math.atan(halfH / dist) * 180) / Math.PI;
      camera.position.set(0, 0, dist);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    const tmpVec = new THREE.Vector3();
    let fitW = 0;
    let fitH = 0;

    const recenter = (snap = false) => {
      ring.updateMatrixWorld(true);
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;

      for (const { mesh } of cards) {
        const pos = mesh.geometry.attributes.position;
        for (let j = 0; j < pos.count; j++) {
          tmpVec.fromBufferAttribute(pos, j).applyMatrix4(mesh.matrixWorld).project(camera);
          if (tmpVec.x < minX) minX = tmpVec.x;
          if (tmpVec.x > maxX) maxX = tmpVec.x;
          if (tmpVec.y < minY) minY = tmpVec.y;
          if (tmpVec.y > maxY) maxY = tmpVec.y;
        }
      }

      // Keep wheel strictly centered horizontally
      ring.position.x = 0;
      const cy = (minY + maxY) / 2;
      const halfScreenH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
      const k = snap ? 1 : 0.08;
      ring.position.y -= cy * halfScreenH * k;

      const wSpan = (maxX - minX) / 2;
      const hSpan = (maxY - minY) / 2;
      if (wSpan > 0 && hSpan > 0) {
        fitW = Math.max(wSpan, fitW * 0.995);
        fitH = Math.max(hSpan, fitH * 0.995);
        const pxWidth = container.clientWidth || 1;
        const targetW = Math.min(0.76, 1 - (2 * 48) / pxWidth);
        const scale = Math.min(targetW / fitW, 0.78 / fitH);
        const s2 = 1 + (scale - 1) * (snap ? 1 : 0.08);
        const tanHalf = Math.tan((camera.fov * Math.PI) / 360) / s2;
        camera.fov = Math.min(100, Math.max(5, (2 * Math.atan(tanHalf) * 180) / Math.PI));
        camera.updateProjectionMatrix();
      }
    };

    // --- Interaction & Physics ---
    let rotation = 0;
    let velocity = -(autoSpeed / 100) * 0.06;
    let idleSpeed = -(autoSpeed / 100) * 0.06;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let startX = 0;
    let startY = 0;
    let totalMoved = 0;
    let dragDx = 0;
    let tiltOffset = 0;
    let mousePos = { x: 0, y: 0 };
    let hasMouse = false;

    const baseTilt = (tilt * Math.PI) / 180;
    const raycaster = new THREE.Raycaster();
    const mouseNDC = new THREE.Vector2();

    const getFrontCardAtRay = () => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width) return -1;
      mouseNDC.set(
        ((mousePos.x - rect.left) / rect.width) * 2 - 1,
        -((mousePos.y - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(mouseNDC, camera);
      const hits = raycaster.intersectObjects(ring.children, false);
      if (!hits.length) return -1;
      const hitIdx = hits[0].object.userData.cardIndex;
      if (hitIdx === undefined) return -1;

      // Only allow hover on 3 cards facing viewer
      const front3 = cards
        .map((c, idx) => ({ idx, z: Math.cos(c.base + rotation) }))
        .sort((a, b) => b.z - a.z)
        .slice(0, 3)
        .map((x) => x.idx);

      return front3.includes(hitIdx) ? hitIdx : -1;
    };

    const updateHover = () => {
      const activeIdx = hasMouse && !isDragging ? getFrontCardAtRay() : -1;
      if (activeIdx >= 0) {
        const proj = projects[activeIdx % projects.length];
        setHoveredProject(proj);
        renderer.domElement.style.cursor = 'pointer';

        if (pillRef.current) {
          pillRef.current.style.opacity = '1';
          const r = container.getBoundingClientRect();
          const pw = pillRef.current.offsetWidth || 150;
          const ph = pillRef.current.offsetHeight || 44;
          let px = mousePos.x - r.left + 22;
          let py = mousePos.y - r.top + 22;
          if (px + pw > r.width - 16) px = mousePos.x - r.left - pw - 22;
          if (py + ph > r.height - 16) py = mousePos.y - r.top - ph - 22;
          pillRef.current.style.transform = `translate3d(${px}px, ${py}px, 0) scale(1)`;
        }
      } else {
        setHoveredProject(null);
        renderer.domElement.style.cursor = isDragging ? 'grabbing' : 'grab';
        if (pillRef.current) {
          pillRef.current.style.opacity = '0';
          pillRef.current.style.transform = 'translate3d(0, 0, 0) scale(0.92)';
        }
      }
    };

    const onPointerDown = (e) => {
      isDragging = true;
      dragDx = 0;
      totalMoved = 0;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
      try {
        renderer.domElement.setPointerCapture(e.pointerId);
      } catch (_) {}
    };

    const onPointerMove = (e) => {
      mousePos = { x: e.clientX, y: e.clientY };
      hasMouse = true;
      if (!isDragging) {
        updateHover();
        return;
      }
      totalMoved = Math.max(totalMoved, Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY));
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      velocity = dx * 0.006;
      rotation += velocity;
      dragDx += dx;
      tiltOffset = Math.max(-0.25, Math.min(0.25, tiltOffset + dy * 0.0015));
    };

    const onPointerUp = (e) => {
      if (isDragging && Math.abs(dragDx) > 8) {
        idleSpeed = Math.sign(dragDx) * Math.abs(idleSpeed);
      }
      const wasClick = totalMoved < 6;
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch (_) {}

      if (wasClick) {
        const hitIdx = getFrontCardAtRay();
        if (hitIdx >= 0 && onSelectProject) {
          onSelectProject(projects[hitIdx % projects.length]);
        }
      }
    };

    const onPointerLeave = () => {
      hasMouse = false;
      if (!isDragging) {
        setHoveredProject(null);
        if (pillRef.current) pillRef.current.style.opacity = '0';
      }
    };

    const domEl = renderer.domElement;
    domEl.style.cursor = 'grab';
    domEl.style.touchAction = 'pan-y';
    domEl.addEventListener('pointerdown', onPointerDown);
    domEl.addEventListener('pointermove', onPointerMove);
    domEl.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('pointercancel', onPointerUp);
    domEl.addEventListener('pointerleave', onPointerLeave);

    // Initial positioning
    const applyFrame = (t, snap = false) => {
      ring.rotation.x = baseTilt + tiltOffset + Math.sin(t * 0.0004) * 0.03;
      ring.rotation.z = Math.sin(t * 0.0003) * 0.03;
      updateCurve(rotation);
      recenter(snap);
      renderer.render(scene, camera);
    };

    for (let i = 0; i < 6; i++) applyFrame(0, true);

    // --- Render Loop ---
    const renderLoop = (t) => {
      if (isDisposed) return;
      animFrameId = requestAnimationFrame(renderLoop);

      if (!isDragging) {
        updateHover();
        const isHovered = hoveredProject !== null;
        velocity += ((isHovered ? 0 : idleSpeed) - velocity) * (isHovered ? 0.12 : 0.03);
        rotation += velocity;
        tiltOffset *= 0.96;
      }

      applyFrame(t);
    };

    animFrameId = requestAnimationFrame(renderLoop);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animFrameId);
      ro.disconnect();
      domEl.removeEventListener('pointerdown', onPointerDown);
      domEl.removeEventListener('pointermove', onPointerMove);
      domEl.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('pointercancel', onPointerUp);
      domEl.removeEventListener('pointerleave', onPointerLeave);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (domEl.parentNode === container) container.removeChild(domEl);
    };
  }, [projects, radius, tilt, twist, autoSpeed]);

  return (
    <section
      id="hero"
      aria-label="Twist Band interactive showcase"
      className="relative w-full h-screen min-h-[720px] overflow-hidden bg-white select-none"
    >
      {/* Background Dots Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.14,
          backgroundImage: 'radial-gradient(circle, #151515 1.4px, transparent 2px)',
          backgroundSize: '24px 24px',
          backgroundPosition: 'center center',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, #000 35%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, #000 35%, transparent 100%)',
        }}
      />

      {/* 3D Floor Shadow */}
      <div
        aria-hidden="true"
        className="absolute left-[15%] right-[15%] top-[58%] h-[20%] pointer-events-none"
        style={{
          background: 'radial-gradient(50% 50% at 50% 50%, rgba(21,21,21,0.10) 0%, rgba(21,21,21,0.035) 50%, rgba(0,0,0,0) 100%)',
        }}
      />

      {/* 3D WebGL Canvas */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full z-10" />

      {/* Cursor Hover Title Pill */}
      <div
        ref={pillRef}
        aria-hidden="true"
        className="absolute left-0 top-0 z-20 pointer-events-none whitespace-nowrap rounded-full px-6 py-2.5 text-base font-semibold bg-white text-[#151515] border border-black/8 shadow-xl transition-all duration-150"
        style={{
          opacity: 0,
          transform: 'translate3d(0, 0, 0) scale(0.92)',
          boxShadow: '0 10px 30px rgba(21,21,21,0.12)',
        }}
      >
        {hoveredProject?.title}
      </div>

      {/* DRAG TO SPIN prompt */}
      <div className="absolute bottom-10 left-0 right-0 z-20 flex items-center justify-center pointer-events-none px-6">
        <div className="flex items-center gap-2.5 text-[11px] font-bold tracking-[0.2em] uppercase text-[#151515]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#151515]" />
          <span>{hint}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#151515]" />
        </div>
      </div>
    </section>
  );
}
