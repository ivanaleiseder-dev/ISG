/**
 * SustainAI POV Process World
 * First-person 3D walk-through using Three.js
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.162.0/build/three.module.js';

// ─────────────────────────────────────────────────────────────
// BOOTSTRAP: inject data.js as classic script, then init
// ─────────────────────────────────────────────────────────────

async function bootstrap() {
  // data.js uses `const PROCESSES = [...]` which is NOT on window.
  // We fetch the file, wrap it in a function, and evaluate to extract the data.
  try {
    const resp = await fetch('data.js');
    const src  = await resp.text();
    // Append return statement and evaluate
    const fn   = new Function(src + '\n; return PROCESSES;');
    const data = fn();
    if (data && data.length) { init(data); return; }
  } catch(e) {
    console.error('Failed to load data.js via fetch:', e);
  }
  // Fallback: try window.PROCESSES (set by classic script tag)
  if (typeof PROCESSES !== 'undefined') { init(PROCESSES); return; }
  console.error('PROCESSES data not available');
}

// ─────────────────────────────────────────────────────────────
// INIT: render landing page
// ─────────────────────────────────────────────────────────────

const PROCESS_ICONS = {
  product:      `<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="2" y="6" width="18" height="12" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M7 6V5a4 4 0 0 1 8 0v1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="11" cy="12" r="2" stroke="currentColor" stroke-width="1.5"/></svg>`,
  supply_chain: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="4" cy="11" r="2.5" stroke="currentColor" stroke-width="1.5"/><circle cx="18" cy="11" r="2.5" stroke="currentColor" stroke-width="1.5"/><circle cx="11" cy="5" r="2.5" stroke="currentColor" stroke-width="1.5"/><circle cx="11" cy="17" r="2.5" stroke="currentColor" stroke-width="1.5"/><path d="M6.5 11H15.5M11 7.5v7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  esg_reporting:`<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M4 16V10M8 16V8M12 16V6M16 16V4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M2 18h18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  buildings:    `<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="3" y="6" width="16" height="13" rx="1" stroke="currentColor" stroke-width="1.5"/><path d="M8 19v-5h6v5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M1 8l10-6 10 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

function hexToRgba(hex, alpha) {
  if (!hex || hex.length < 7) return `rgba(91,79,196,${alpha})`;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

let PROCESSES_DATA = null;

function init(processes) {
  PROCESSES_DATA = processes;
  renderLanding(processes);
}

function renderLanding(processes) {
  const grid = document.querySelector('.process-grid');
  if (!grid || !processes) return;
  grid.innerHTML = '';

  processes.forEach(proc => {
    const card = document.createElement('button');
    card.className = 'process-card';
    card.setAttribute('data-process-id', proc.id);
    card.style.setProperty('--card-color', hexToRgba(proc.color, 0.15));

    const iconColor = proc.color;
    const iconBg    = hexToRgba(proc.color, 0.15);
    const iconBorder= hexToRgba(proc.color, 0.3);

    card.innerHTML = `
      <div class="process-card-icon" style="background:${iconBg};border-color:${iconBorder};color:${iconColor}">
        ${PROCESS_ICONS[proc.id] || PROCESS_ICONS.product}
      </div>
      <div class="process-card-title">${proc.title}</div>
      <div class="process-card-subtitle">${proc.subtitle}</div>
      <div class="process-card-tags">
        ${proc.tags.map(t => `<span class="process-card-tag">${t}</span>`).join('')}
      </div>
      <div class="process-card-meta">
        <div class="process-card-stats">
          <div class="stat"><span class="stat-num">${proc.phaseCount}</span><span class="stat-label">Phases</span></div>
          <div class="stat"><span class="stat-num">${proc.stepCount}</span><span class="stat-label">Steps</span></div>
        </div>
        <div class="process-card-arrow">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M4 7h6M7 4l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>
    `;

    card.addEventListener('click', () => startExperience(proc));
    grid.appendChild(card);
  });
}

// ─────────────────────────────────────────────────────────────
// EXPERIENCE STATE
// ─────────────────────────────────────────────────────────────

let scene, camera, renderer, animId;
let particleSystem = null;
let stepLabelEls = [];

let currentProcess = null;
let allSteps = [];
let currentStepIdx = 0;
let targetCameraZ = 0;
let currentCameraZ = 0;
let hasInteracted = false;
let decisionMade = false;

const STEP_SPACING = 9;
const CAMERA_Y = 1.6;

// ─────────────────────────────────────────────────────────────
// START EXPERIENCE
// ─────────────────────────────────────────────────────────────

function startExperience(process) {
  currentProcess = process;
  allSteps = [];

  // Build flat step list with world Z positions
  let zCursor = -6;
  process.phases.forEach((phase, phaseIdx) => {
    phase._gateZ = zCursor - 1;
    phase.steps.forEach((step, stepIdx) => {
      zCursor -= STEP_SPACING;
      allSteps.push({
        step, phase, phaseIdx,
        phaseColor: phase.color,
        phaseTitle: phase.title,
        stepIndex: stepIdx,
        worldZ: zCursor,
        markerSide: (allSteps.length % 2 === 0) ? -5 : 5,
      });
    });
  });

  // Switch UI
  document.getElementById('landing-page').classList.add('hidden');
  const exp = document.getElementById('experience');
  exp.classList.remove('hidden');

  // Reset state
  currentStepIdx = 0;
  targetCameraZ = 0;
  currentCameraZ = 0;
  hasInteracted = false;
  decisionMade = false;

  // Hide overlays
  document.getElementById('decisionOverlay').classList.add('hidden');
  document.getElementById('completionOverlay').classList.add('hidden');
  document.getElementById('navHint').classList.remove('hidden');

  // Build 3D scene
  initScene();
  buildProcessWorld();
  buildStepLabels();
  updateUI(true);
  bindEvents();

  // Animate to first step
  setTimeout(() => moveTo(0), 500);
}

// ─────────────────────────────────────────────────────────────
// THREE.JS SCENE
// ─────────────────────────────────────────────────────────────

function initScene() {
  const container = document.getElementById('canvas-container');

  if (renderer) {
    cancelAnimationFrame(animId);
    renderer.dispose();
    container.innerHTML = '';
  }

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0a0f);
  scene.fog = new THREE.Fog(0x0a0a0f, 40, 100);

  camera = new THREE.PerspectiveCamera(68, container.clientWidth / container.clientHeight, 0.1, 200);
  camera.position.set(0, CAMERA_Y, 0);

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  container.appendChild(renderer.domElement);

  // Lights
  scene.add(new THREE.AmbientLight(0x111122, 3));
  const dir = new THREE.DirectionalLight(0x6688ff, 0.8);
  dir.position.set(5, 10, -5);
  scene.add(dir);

  // Ground grid
  const grid = new THREE.GridHelper(300, 60, 0x0f0f22, 0x0d0d1a);
  grid.position.y = 0;
  scene.add(grid);

  const groundGeo = new THREE.PlaneGeometry(300, 300);
  const groundMat = new THREE.MeshBasicMaterial({ color: 0x07070d, side: THREE.DoubleSide });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.01;
  scene.add(ground);

  buildParticles();

  // Handle resize
  const ro = new ResizeObserver(() => {
    if (!renderer || !camera) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
  ro.observe(container);

  const clock = new THREE.Clock();
  let elapsed = 0;

  function animate() {
    animId = requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    elapsed += dt;

    // Smooth camera movement
    currentCameraZ += (targetCameraZ - currentCameraZ) * Math.min(dt * 2.5, 1);
    camera.position.z = currentCameraZ;

    // Gentle bob
    camera.position.y = CAMERA_Y + Math.sin(elapsed * 0.45) * 0.04;
    camera.position.x = Math.sin(elapsed * 0.15) * 0.15;

    // Look forward
    camera.lookAt(
      camera.position.x * 0.3,
      CAMERA_Y * 0.72,
      camera.position.z - 18
    );

    // Particles drift
    if (particleSystem) {
      const pos = particleSystem.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const ny = pos.getY(i) + Math.sin(elapsed * 0.3 + i * 0.5) * 0.0015;
        pos.setY(i, ny > 10 ? 0.3 : ny);
      }
      pos.needsUpdate = true;
      particleSystem.rotation.y = elapsed * 0.001;
    }

    // Update step label HTML positions
    updateStepLabels();

    renderer.render(scene, camera);
  }

  animate();
}

function buildParticles() {
  const count = 800;
  const totalDepth = Math.abs(allSteps[allSteps.length - 1]?.worldZ || -120) + 20;
  const positions = new Float32Array(count * 3);
  const colors    = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i*3]   = (Math.random() - 0.5) * 32;
    positions[i*3+1] = Math.random() * 9 + 0.3;
    positions[i*3+2] = -Math.random() * totalDepth;

    const t = Math.random();
    if (t < 0.5)      { colors[i*3]=0.7; colors[i*3+1]=0.7; colors[i*3+2]=1.0; }
    else if (t < 0.75){ colors[i*3]=0.3; colors[i*3+1]=0.3; colors[i*3+2]=0.9; }
    else              { colors[i*3]=0.5; colors[i*3+1]=0.3; colors[i*3+2]=1.0; }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color',    new THREE.BufferAttribute(colors, 3));

  particleSystem = new THREE.Points(geo, new THREE.PointsMaterial({
    size: 0.065, vertexColors: true, transparent: true, opacity: 0.55, sizeAttenuation: true,
  }));
  scene.add(particleSystem);
}

function buildProcessWorld() {
  currentProcess.phases.forEach((phase, phaseIdx) => {
    const phaseSteps = allSteps.filter(s => s.phaseIdx === phaseIdx);
    if (!phaseSteps.length) return;

    const zStart = phaseSteps[0].worldZ + STEP_SPACING * 0.6;
    const zEnd   = phaseSteps[phaseSteps.length - 1].worldZ - STEP_SPACING * 0.6;

    // Path ribbon for this phase
    buildPathRibbon(phase.color, zStart, zEnd);

    // Gate at phase start (not for phase 0)
    if (phaseIdx > 0 && phase._gateZ) {
      buildPhaseGate(phase, phase._gateZ);
    }
  });

  // Ground markers for each step
  allSteps.forEach((s, idx) => buildStepGroundMarker(s, idx));

  // Completion arena
  const lastZ = allSteps[allSteps.length - 1].worldZ;
  buildCompletionArena(lastZ - 14);
}

function buildPathRibbon(colorHex, zStart, zEnd) {
  const color = new THREE.Color(colorHex);
  const segLen = Math.abs(zEnd - zStart);
  const midZ = (zStart + zEnd) / 2;

  // Wide diffuse ribbon
  const geoWide = new THREE.PlaneGeometry(0.5, segLen);
  const matWide = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.45, side: THREE.DoubleSide });
  const wide = new THREE.Mesh(geoWide, matWide);
  wide.rotation.x = -Math.PI / 2;
  wide.position.set(0, 0.015, midZ);
  scene.add(wide);

  // Bright center line
  const geoCtr = new THREE.PlaneGeometry(0.1, segLen);
  const matCtr = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9 });
  const ctr = new THREE.Mesh(geoCtr, matCtr);
  ctr.rotation.x = -Math.PI / 2;
  ctr.position.set(0, 0.025, midZ);
  scene.add(ctr);
}

function buildPhaseGate(phase, gateZ) {
  const color = new THREE.Color(phase.color);
  const group = new THREE.Group();
  group.position.set(0, 0, gateZ);

  const R = 3.8;    // arch radius
  const T = 0.07;   // tube radius

  // Arch curve
  const curve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-R, 0, 0),
    new THREE.Vector3(0, R * 1.25, 0),
    new THREE.Vector3(R, 0, 0)
  );
  const archGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curve.getPoints(50)), 50, T, 8, false);
  group.add(new THREE.Mesh(archGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 })));

  // Pillars
  const pillarH = R * 0.72;
  const pGeo = new THREE.CylinderGeometry(T, T, pillarH, 8);
  const pMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 });
  [-R, R].forEach(x => {
    const p = new THREE.Mesh(pGeo, pMat.clone());
    p.position.set(x, pillarH / 2, 0);
    group.add(p);
  });

  // Horizontal crossbar
  const cbGeo = new THREE.BoxGeometry(R * 2 + 0.12, 0.09, 0.09);
  const cb = new THREE.Mesh(cbGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.7 }));
  cb.position.set(0, R * 1.25 * 0.72, 0);
  group.add(cb);

  // Glow disc on ground
  const discGeo = new THREE.RingGeometry(R * 0.9, R * 1.1, 48);
  const discMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.1, side: THREE.DoubleSide });
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.rotation.x = -Math.PI / 2;
  disc.position.set(0, 0.02, 0);
  group.add(disc);

  scene.add(group);
}

function buildStepGroundMarker(s, idx) {
  const color = new THREE.Color(s.phaseColor);

  // Ground disc
  const discGeo = new THREE.CircleGeometry(0.45, 20);
  const discMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.18, side: THREE.DoubleSide });
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.rotation.x = -Math.PI / 2;
  disc.position.set(s.markerSide, 0.02, s.worldZ);
  scene.add(disc);

  // Vertical line beam
  const beamGeo = new THREE.CylinderGeometry(0.02, 0.02, 3.2, 6);
  const beamMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.45 });
  const beam = new THREE.Mesh(beamGeo, beamMat);
  beam.position.set(s.markerSide, 1.6, s.worldZ);
  scene.add(beam);

  // Floating dot at top of beam
  const dotGeo = new THREE.SphereGeometry(0.12, 8, 8);
  const dotMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8 });
  const dot = new THREE.Mesh(dotGeo, dotMat);
  dot.position.set(s.markerSide, 3.5, s.worldZ);
  scene.add(dot);

  // Store refs for later opacity updates
  s.discMat = discMat;
  s.beamMat = beamMat;
  s.dotMat  = dotMat;
}

function buildCompletionArena(arenaZ) {
  const green = new THREE.Color(0x2D8659);

  // Outer ring
  const ringGeo = new THREE.RingGeometry(5.2, 5.8, 64);
  const ringMat = new THREE.MeshBasicMaterial({ color: green, transparent: true, opacity: 0.45, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(0, 0.02, arenaZ);
  scene.add(ring);

  // Inner glow
  const innerGeo = new THREE.CircleGeometry(5.2, 64);
  const innerMat = new THREE.MeshBasicMaterial({ color: 0x0d1a12, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
  const inner = new THREE.Mesh(innerGeo, innerMat);
  inner.rotation.x = -Math.PI / 2;
  inner.position.set(0, 0.01, arenaZ);
  scene.add(inner);

  // Pillars
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const pGeo = new THREE.CylinderGeometry(0.1, 0.1, 6, 8);
    const pMat = new THREE.MeshBasicMaterial({ color: green, transparent: true, opacity: 0.55 });
    const p = new THREE.Mesh(pGeo, pMat);
    p.position.set(Math.cos(angle) * 5.5, 3, arenaZ + Math.sin(angle) * 5.5);
    scene.add(p);
  }

  // Center glow
  const cgGeo = new THREE.CircleGeometry(1.5, 32);
  const cgMat = new THREE.MeshBasicMaterial({ color: green, transparent: true, opacity: 0.2, side: THREE.DoubleSide });
  const cg = new THREE.Mesh(cgGeo, cgMat);
  cg.rotation.x = -Math.PI / 2;
  cg.position.set(0, 0.03, arenaZ);
  scene.add(cg);
}

// ─────────────────────────────────────────────────────────────
// HTML STEP LABELS
// ─────────────────────────────────────────────────────────────

function buildStepLabels() {
  const container = document.getElementById('step-labels-container');
  container.innerHTML = '';
  stepLabelEls = [];

  allSteps.forEach((s, idx) => {
    const el = document.createElement('div');
    el.className = 'step-label';
    el.setAttribute('data-step-idx', idx);

    const hasAI = s.step.ai || (s.phase.ai && s.stepIndex === 0);
    const hasOutput = s.step.output;

    el.innerHTML = `
      ${hasAI ? '<div class="step-label-ai-dot"></div>' : ''}
      ${hasOutput ? '<div class="step-label-output-dot"></div>' : ''}
      <div class="step-label-phase" style="color:${s.phaseColor}">${s.phaseTitle}</div>
      <div class="step-label-title">${s.step.title}</div>
      <div class="step-label-subtitle">${s.step.subtitle}</div>
    `;

    el.style.borderColor = s.phaseColor + '55';
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => {
      moveTo(idx);
    });
    container.appendChild(el);
    stepLabelEls.push(el);

    // 3D world position (beside path, at label height)
    s.labelWorldPos = new THREE.Vector3(s.markerSide, 2.0, s.worldZ);
  });
}

// ─────────────────────────────────────────────────────────────
// PROJECTION — place HTML labels from 3D coords
// ─────────────────────────────────────────────────────────────

const _vec3 = new THREE.Vector3();

function updateStepLabels() {
  if (!camera || !renderer) return;
  const w = renderer.domElement.clientWidth;
  const h = renderer.domElement.clientHeight;

  allSteps.forEach((s, idx) => {
    const el = stepLabelEls[idx];
    if (!el || !s.labelWorldPos) return;

    // Only show: active step, 1 behind, 2 ahead — hide everything else
    const relIdx = idx - currentStepIdx;
    if (relIdx < -1 || relIdx > 2) {
      el.style.display = 'none';
      el.classList.remove('active', 'behind', 'far-ahead');
      return;
    }

    _vec3.copy(s.labelWorldPos);
    _vec3.project(camera);

    const inFrustum = _vec3.z < 1 && _vec3.z > -1 && Math.abs(_vec3.x) < 1.4 && Math.abs(_vec3.y) < 1.4;
    if (!inFrustum) {
      el.style.display = 'none';
      return;
    }

    const sx = (_vec3.x * 0.5 + 0.5) * w;
    const sy = (-_vec3.y * 0.5 + 0.5) * h;

    el.style.left = sx + 'px';
    el.style.top  = sy + 'px';
    el.style.display = 'block';

    const isActive = idx === currentStepIdx;

    let opacity, scale, blur;
    if (isActive) {
      opacity = 1;
      scale   = 1.08;
      blur    = 0;
      el.classList.add('active');
      el.classList.remove('behind', 'far-ahead');
      el.style.pointerEvents = 'auto';
      el.style.zIndex = '10';
    } else if (relIdx < 0) {
      // 1 step behind
      opacity = 0.3;
      scale   = 0.82;
      blur    = 2;
      el.classList.add('behind');
      el.classList.remove('active', 'far-ahead');
      el.style.pointerEvents = 'auto';
      el.style.zIndex = '5';
    } else {
      // 1-2 steps ahead
      const aheadFactor = relIdx; // 1 or 2
      opacity = aheadFactor === 1 ? 0.55 : 0.3;
      scale   = aheadFactor === 1 ? 0.88 : 0.78;
      blur    = aheadFactor === 1 ? 1 : 3;
      el.classList.remove('active', 'behind');
      el.classList.toggle('far-ahead', aheadFactor === 2);
      el.style.pointerEvents = 'auto';
      el.style.zIndex = String(8 - aheadFactor);
    }

    el.style.opacity   = opacity;
    el.style.transform = `translate(-50%, -50%) scale(${scale})`;
    el.style.filter    = blur > 0 ? `blur(${blur}px)` : 'none';
  });
}

// ─────────────────────────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────────────────────────

function moveTo(idx) {
  if (idx < 0 || idx >= allSteps.length) return;

  const s = allSteps[idx];

  // Show decision overlay before advancing past decision step
  if (s.step.decision && !decisionMade) {
    currentStepIdx = idx;
    targetCameraZ  = s.worldZ + 4;
    showDecision(s.step.decision);
    updateUI();
    return;
  }

  currentStepIdx = idx;
  targetCameraZ  = s.worldZ + 3;
  updateUI();

  if (!hasInteracted) {
    hasInteracted = true;
    document.getElementById('navHint')?.classList.add('hidden');
  }
}

function moveNext() {
  if (currentStepIdx >= allSteps.length - 1) {
    showCompletion();
  } else {
    moveTo(currentStepIdx + 1);
  }
}

function movePrev() {
  if (currentStepIdx > 0) moveTo(currentStepIdx - 1);
}

// ─────────────────────────────────────────────────────────────
// DECISION FORK
// ─────────────────────────────────────────────────────────────

function showDecision(decisionData) {
  const overlay = document.getElementById('decisionOverlay');
  const optionsEl = document.getElementById('decisionOptions');
  optionsEl.innerHTML = '';

  decisionData.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'decision-option';
    btn.style.borderColor = opt.color + '66';
    btn.style.setProperty('--option-color', opt.color);
    btn.innerHTML = `
      <div class="decision-option-dot" style="background:${opt.color}"></div>
      <div class="decision-option-label">${opt.label}</div>
      <div class="decision-option-desc">${opt.desc}</div>
    `;
    btn.addEventListener('click', () => {
      decisionMade = true;
      overlay.classList.add('hidden');
      const next = currentStepIdx + 1 < allSteps.length ? currentStepIdx + 1 : currentStepIdx;
      moveTo(next);
    });
    optionsEl.appendChild(btn);
  });

  overlay.classList.remove('hidden');
}

// ─────────────────────────────────────────────────────────────
// COMPLETION
// ─────────────────────────────────────────────────────────────

function showCompletion() {
  const lastZ = allSteps[allSteps.length - 1].worldZ;
  targetCameraZ = lastZ - 10;

  const overlay = document.getElementById('completionOverlay');
  const subtitle = document.getElementById('completionSubtitle');
  const stats    = document.getElementById('completionStats');

  if (!overlay) return;

  const aiCount = allSteps.filter(s => s.step.ai || (s.phase.ai && s.stepIndex === 0)).length;

  if (subtitle) subtitle.textContent = `You've completed the "${currentProcess.title}" process.`;
  if (stats) stats.innerHTML = `
    <div class="completion-stat">
      <div class="completion-stat-num">${currentProcess.phaseCount}</div>
      <div class="completion-stat-label">Phases</div>
    </div>
    <div class="completion-stat">
      <div class="completion-stat-num">${allSteps.length}</div>
      <div class="completion-stat-label">Steps</div>
    </div>
    <div class="completion-stat">
      <div class="completion-stat-num">${aiCount}</div>
      <div class="completion-stat-label">AI Insights</div>
    </div>
  `;

  overlay.classList.remove('hidden');
}

// ─────────────────────────────────────────────────────────────
// UI UPDATE
// ─────────────────────────────────────────────────────────────

function updateUI(instant) {
  const s = allSteps[currentStepIdx];
  if (!s) return;

  // Progress bar
  const pct = ((currentStepIdx + 1) / allSteps.length) * 100;
  const fill = document.getElementById('progressFill');
  if (fill) fill.style.width = pct + '%';

  // Progress label
  const stepsInPhase  = allSteps.filter(x => x.phaseIdx === s.phaseIdx);
  const stepInPhase   = stepsInPhase.findIndex(x => x === s) + 1;
  const label = document.getElementById('progressLabel');
  if (label) label.textContent = `Phase ${s.phaseIdx + 1} of ${currentProcess.phases.length} · Step ${stepInPhase} of ${stepsInPhase.length}`;

  // Phase indicator
  const phaseDot  = document.getElementById('phaseDot');
  const phaseName = document.getElementById('phaseName');
  if (phaseDot)  { phaseDot.style.background = s.phaseColor; phaseDot.style.boxShadow = `0 0 8px ${s.phaseColor}`; }
  if (phaseName) phaseName.textContent = shortenPhaseTitle(s.phaseTitle);

  // Step panel
  updateStepPanel(s, instant);

  // Nav buttons
  const prevBtn = document.getElementById('prevBtn');
  if (prevBtn) prevBtn.disabled = currentStepIdx === 0;

  // Marker opacity
  allSteps.forEach((step, idx) => {
    if (!step.discMat) return;
    if (idx === currentStepIdx) {
      step.discMat.opacity = 0.55;
      if (step.beamMat) step.beamMat.opacity = 0.95;
      if (step.dotMat)  step.dotMat.opacity  = 1.0;
    } else if (idx < currentStepIdx) {
      step.discMat.opacity = 0.04;
      if (step.beamMat) step.beamMat.opacity = 0.08;
      if (step.dotMat)  step.dotMat.opacity  = 0.1;
    } else {
      step.discMat.opacity = 0.18;
      if (step.beamMat) step.beamMat.opacity = 0.42;
      if (step.dotMat)  step.dotMat.opacity  = 0.5;
    }
  });
}

function shortenPhaseTitle(title) {
  if (title.length <= 22) return title;
  return title.slice(0, 20) + '…';
}

function updateStepPanel(s, instant) {
  const panel = document.getElementById('stepPanel');
  if (!panel) return;

  function fill() {
    const badge = document.getElementById('stepPanelPhaseBadge');
    if (badge) { badge.style.background = s.phaseColor; badge.style.boxShadow = `0 0 8px ${s.phaseColor}`; }

    setText('stepPanelPhaseName', s.phaseTitle);
    setText('stepPanelTitle', s.step.title);
    setText('stepPanelSubtitle', s.step.subtitle);
    setText('stepPanelDesc', s.step.desc);

    const actEl = document.getElementById('stepPanelActions');
    if (actEl) {
      actEl.innerHTML = '';
      actEl.style.setProperty('--step-color', s.phaseColor);
      (s.step.detail || []).slice(0, 5).forEach(d => {
        const li = document.createElement('li');
        li.textContent = d;
        actEl.appendChild(li);
      });
    }

    const aiEl = document.getElementById('stepPanelAi');
    if (aiEl) {
      const ai = s.step.ai || (s.phase.ai && s.stepIndex === 0 ? s.phase.ai : null);
      if (ai) {
        aiEl.classList.remove('hidden');
        aiEl.innerHTML = `
          <div class="ai-label">
            <div class="ai-icon">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M5 1L6.5 3.5H9L7 5.5L8 8.5L5 7L2 8.5L3 5.5L1 3.5H3.5L5 1Z" fill="white"/>
              </svg>
            </div>
            ${ai.label}
          </div>
          <div class="ai-desc">${ai.desc}</div>
        `;
      } else {
        aiEl.classList.add('hidden');
      }
    }

    const outEl = document.getElementById('stepPanelOutput');
    if (outEl) {
      if (s.step.output) {
        outEl.classList.remove('hidden');
        outEl.innerHTML = `
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Output: ${s.step.output.label}
        `;
      } else {
        outEl.classList.add('hidden');
      }
    }
  }

  if (instant) {
    fill();
  } else {
    panel.style.opacity = '0';
    panel.style.transform = 'translateY(8px)';
    setTimeout(() => {
      fill();
      panel.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      panel.style.opacity = '1';
      panel.style.transform = 'translateY(0)';
    }, 180);
  }
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text || '';
}

// ─────────────────────────────────────────────────────────────
// EVENT BINDING
// ─────────────────────────────────────────────────────────────

let _boundEvents = [];
let _scrollAcc = 0;
let _scrollTimer = null;

function unbindEvents() {
  _boundEvents.forEach(([el, ev, fn, opts]) => el.removeEventListener(ev, fn, opts));
  _boundEvents = [];
}

function addEvent(el, ev, fn, opts) {
  if (!el) return;
  el.addEventListener(ev, fn, opts);
  _boundEvents.push([el, ev, fn, opts]);
}

function bindEvents() {
  unbindEvents();

  // Keyboard
  addEvent(document, 'keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); moveNext(); }
    if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   { e.preventDefault(); movePrev(); }
  });

  // Wheel
  const canvas = document.getElementById('canvas-container');
  addEvent(canvas, 'wheel', e => {
    e.preventDefault();
    _scrollAcc += e.deltaY;
    clearTimeout(_scrollTimer);
    _scrollTimer = setTimeout(() => {
      if (_scrollAcc > 30)  { moveNext(); }
      if (_scrollAcc < -30) { movePrev(); }
      _scrollAcc = 0;
    }, 80);
  }, { passive: false });

  // Touch swipe
  let _touchY = 0;
  addEvent(document, 'touchstart', e => { _touchY = e.touches[0].clientY; }, { passive: true });
  addEvent(document, 'touchend',   e => {
    const dy = _touchY - e.changedTouches[0].clientY;
    if (dy > 45)  moveNext();
    if (dy < -45) movePrev();
  }, { passive: true });

  // Buttons
  addEvent(document.getElementById('nextBtn'), 'click', () => moveNext());
  addEvent(document.getElementById('prevBtn'), 'click', () => movePrev());
  addEvent(document.getElementById('backBtn'), 'click', () => returnToLanding());
  addEvent(document.getElementById('completionReturn'), 'click', () => returnToLanding());
}

function returnToLanding() {
  unbindEvents();
  document.getElementById('decisionOverlay')?.classList.add('hidden');
  document.getElementById('completionOverlay')?.classList.add('hidden');
  document.getElementById('experience')?.classList.add('hidden');
  document.getElementById('landing-page')?.classList.remove('hidden');

  if (renderer) {
    cancelAnimationFrame(animId);
    renderer.dispose();
    document.getElementById('canvas-container').innerHTML = '';
    renderer = null;
  }
  scene = null; camera = null; particleSystem = null;

  stepLabelEls.forEach(el => el.remove());
  stepLabelEls = [];
  document.getElementById('step-labels-container').innerHTML = '';
}

// ─────────────────────────────────────────────────────────────
// KICK OFF
// ─────────────────────────────────────────────────────────────

bootstrap();
