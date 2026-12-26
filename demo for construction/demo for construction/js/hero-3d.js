/* ==========================================================================
   J&R LAM CONSTRUCTION — 3D ARCHITECTURAL HERO SCENE
   Powered by Three.js (r128)
   Features: Progressive Building Assembly (Foundation -> Frame -> Enclosure -> Complete)
   ========================================================================== */

(function () {
  const container = document.getElementById('hero-canvas-container');
  if (!container) return;

  // Scene, Camera, Renderer
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0c0c0d, 0.022);

  const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
  );
  camera.position.set(16, 11, 20);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  // Group Hierarchy
  const worldGroup = new THREE.Group();
  scene.add(worldGroup);

  const foundationGroup = new THREE.Group();
  const framingGroup = new THREE.Group();
  const enclosureGroup = new THREE.Group();
  const roofGroup = new THREE.Group();
  const interiorGroup = new THREE.Group();
  const particlesGroup = new THREE.Group();

  worldGroup.add(foundationGroup);
  worldGroup.add(framingGroup);
  worldGroup.add(enclosureGroup);
  worldGroup.add(roofGroup);
  worldGroup.add(interiorGroup);
  worldGroup.add(particlesGroup);

  // -------------------------------------------------------------
  // 1. LIGHTING (Arizona Dusk Jobsite Lighting)
  // -------------------------------------------------------------
  const ambientLight = new THREE.AmbientLight(0x1e293b, 1.2);
  scene.add(ambientLight);

  const duskSun = new THREE.DirectionalLight(0xf59e0b, 2.4);
  duskSun.position.set(24, 28, 18);
  duskSun.castShadow = true;
  duskSun.shadow.mapSize.width = 2048;
  duskSun.shadow.mapSize.height = 2048;
  duskSun.shadow.camera.near = 0.5;
  duskSun.shadow.camera.far = 80;
  duskSun.shadow.camera.left = -16;
  duskSun.shadow.camera.right = 16;
  duskSun.shadow.camera.top = 16;
  duskSun.shadow.camera.bottom = -16;
  scene.add(duskSun);

  const fillCyan = new THREE.DirectionalLight(0x38bdf8, 0.8);
  fillCyan.position.set(-20, 15, -15);
  scene.add(fillCyan);

  // Warm interior jobsite spotlight
  const interiorLight = new THREE.PointLight(0xfbbf24, 3.5, 25);
  interiorLight.position.set(0, 3.2, 0);
  interiorLight.castShadow = true;
  interiorGroup.add(interiorLight);

  // -------------------------------------------------------------
  // 2. BLUEPRINT GRID & GROUND
  // -------------------------------------------------------------
  const gridHelper = new THREE.GridHelper(36, 36, 0xf59e0b, 0x27272a);
  gridHelper.position.y = -0.02;
  foundationGroup.add(gridHelper);

  // Subtle circular glowing base
  const groundGeo = new THREE.PlaneGeometry(50, 50);
  const groundMat = new THREE.MeshStandardMaterial({
    color: 0x09090b,
    roughness: 0.95,
    metalness: 0.1
  });
  const groundMesh = new THREE.Mesh(groundGeo, groundMat);
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.position.y = -0.05;
  groundMesh.receiveShadow = true;
  foundationGroup.add(groundMesh);

  // -------------------------------------------------------------
  // 3. PHASE 1: FOUNDATION SLAB & FOOTINGS
  // -------------------------------------------------------------
  const slabMat = new THREE.MeshStandardMaterial({
    color: 0x27272a,
    roughness: 0.8,
    metalness: 0.2
  });

  const mainSlabGeo = new THREE.BoxGeometry(14, 0.6, 10);
  const mainSlab = new THREE.Mesh(mainSlabGeo, slabMat);
  mainSlab.position.set(0, 0.3, 0);
  mainSlab.receiveShadow = true;
  mainSlab.castShadow = true;
  foundationGroup.add(mainSlab);

  // Concrete Patio Extension
  const patioGeo = new THREE.BoxGeometry(6, 0.3, 5);
  const patioSlab = new THREE.Mesh(patioGeo, slabMat);
  patioSlab.position.set(8.5, 0.15, 2.5);
  patioSlab.receiveShadow = true;
  foundationGroup.add(patioSlab);

  // Blueprint wireframe edges on foundation
  const slabEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(mainSlabGeo),
    new THREE.LineBasicMaterial({ color: 0x38bdf8, linewidth: 1.5 })
  );
  slabEdges.position.copy(mainSlab.position);
  foundationGroup.add(slabEdges);

  // -------------------------------------------------------------
  // 4. PHASE 2: STRUCTURAL STEEL & TIMBER FRAMING
  // -------------------------------------------------------------
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x1e2229,
    metalness: 0.85,
    roughness: 0.3
  });

  const columnGeo = new THREE.BoxGeometry(0.35, 5, 0.35);
  const columnPositions = [
    [-6.5, 2.8, -4.5],
    [-2, 2.8, -4.5],
    [2, 2.8, -4.5],
    [6.5, 2.8, -4.5],
    [-6.5, 2.8, 4.5],
    [-2, 2.8, 4.5],
    [2, 2.8, 4.5],
    [6.5, 2.8, 4.5],
    [11, 2.8, 4.5],
    [11, 2.8, 0.2]
  ];

  const columns = [];
  columnPositions.forEach((pos) => {
    const col = new THREE.Mesh(columnGeo, steelMat);
    col.position.set(pos[0], pos[1], pos[2]);
    col.castShadow = true;
    framingGroup.add(col);
    columns.push(col);

    // Glowing column joints
    const jointGeo = new THREE.BoxGeometry(0.45, 0.2, 0.45);
    const jointMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const jointTop = new THREE.Mesh(jointGeo, jointMat);
    jointTop.position.set(pos[0], 5.2, pos[2]);
    framingGroup.add(jointTop);
  });

  // Long Beams
  const beamMat = new THREE.MeshStandardMaterial({
    color: 0x2b303c,
    metalness: 0.7,
    roughness: 0.4
  });

  const longBeamGeo = new THREE.BoxGeometry(14, 0.4, 0.35);
  const frontBeam = new THREE.Mesh(longBeamGeo, beamMat);
  frontBeam.position.set(0, 5.3, 4.5);
  frontBeam.castShadow = true;
  framingGroup.add(frontBeam);

  const backBeam = new THREE.Mesh(longBeamGeo, beamMat);
  backBeam.position.set(0, 5.3, -4.5);
  backBeam.castShadow = true;
  framingGroup.add(backBeam);

  const crossBeamGeo = new THREE.BoxGeometry(0.35, 0.4, 9.4);
  for (let x = -6.5; x <= 6.5; x += 4.33) {
    const cross = new THREE.Mesh(crossBeamGeo, beamMat);
    cross.position.set(x, 5.3, 0);
    cross.castShadow = true;
    framingGroup.add(cross);
  }

  // Timber pergola slats over patio
  const slatGeo = new THREE.BoxGeometry(5.5, 0.15, 0.1);
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x854d0e,
    roughness: 0.7,
    metalness: 0.1
  });
  for (let z = 0.5; z <= 4.5; z += 0.45) {
    const slat = new THREE.Mesh(slatGeo, woodMat);
    slat.position.set(8.5, 5.2, z);
    slat.castShadow = true;
    framingGroup.add(slat);
  }

  // -------------------------------------------------------------
  // 5. PHASE 3: GLASS CURTAIN WALLS & SOLID PANELS
  // -------------------------------------------------------------
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    metalness: 0.1,
    roughness: 0.05,
    transmission: 0.85,
    transparent: true,
    opacity: 0.85,
    reflectivity: 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1
  });

  // Front glass wall
  const frontGlassGeo = new THREE.PlaneGeometry(8, 4.6);
  const frontGlass = new THREE.Mesh(frontGlassGeo, glassMat);
  frontGlass.position.set(2, 2.9, 4.45);
  frontGlass.receiveShadow = true;
  enclosureGroup.add(frontGlass);

  // Side glass wall
  const sideGlassGeo = new THREE.PlaneGeometry(8.5, 4.6);
  const sideGlass = new THREE.Mesh(sideGlassGeo, glassMat);
  sideGlass.position.set(6.45, 2.9, 0);
  sideGlass.rotation.y = Math.PI / 2;
  enclosureGroup.add(sideGlass);

  // Solid Stucco / Accent Wall (Southwestern Charcoal)
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    roughness: 0.9,
    metalness: 0.05
  });

  const solidWallGeo = new THREE.BoxGeometry(4.8, 4.6, 0.3);
  const backSolidWall = new THREE.Mesh(solidWallGeo, wallMat);
  backSolidWall.position.set(-4, 2.9, -4.4);
  backSolidWall.castShadow = true;
  enclosureGroup.add(backSolidWall);

  const leftSolidWallGeo = new THREE.BoxGeometry(0.3, 4.6, 9);
  const leftSolidWall = new THREE.Mesh(leftSolidWallGeo, wallMat);
  leftSolidWall.position.set(-6.45, 2.9, 0);
  leftSolidWall.castShadow = true;
  enclosureGroup.add(leftSolidWall);

  // Interior luxury kitchen island preview inside
  const islandGeo = new THREE.BoxGeometry(3.5, 1.2, 1.6);
  const marbleMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.2,
    metalness: 0.1
  });
  const islandMesh = new THREE.Mesh(islandGeo, marbleMat);
  islandMesh.position.set(0, 1.2, 0);
  islandMesh.castShadow = true;
  interiorGroup.add(islandMesh);

  // -------------------------------------------------------------
  // 6. PHASE 4: CANTILEVERED ROOF & SOFFIT
  // -------------------------------------------------------------
  const roofGeo = new THREE.BoxGeometry(16, 0.5, 12);
  const roofMat = new THREE.MeshStandardMaterial({
    color: 0x09090b,
    roughness: 0.4,
    metalness: 0.6
  });
  const roofMesh = new THREE.Mesh(roofGeo, roofMat);
  roofMesh.position.set(0, 5.6, 0);
  roofMesh.castShadow = true;
  roofGroup.add(roofMesh);

  // Warm wood soffit underneath roof
  const soffitGeo = new THREE.PlaneGeometry(15.8, 11.8);
  const soffitMat = new THREE.MeshStandardMaterial({
    color: 0x9a3412,
    roughness: 0.6
  });
  const soffitMesh = new THREE.Mesh(soffitGeo, soffitMat);
  soffitMesh.position.set(0, 5.34, 0);
  soffitMesh.rotation.x = Math.PI / 2;
  roofGroup.add(soffitMesh);

  // Roof edge architectural trim with glowing amber rim
  const roofEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(roofGeo),
    new THREE.LineBasicMaterial({ color: 0xf59e0b, linewidth: 2 })
  );
  roofEdges.position.copy(roofMesh.position);
  roofGroup.add(roofEdges);

  // Recessed warm downlights along roof overhang
  const downlightPositions = [
    [-6, 5.3, 5],
    [-2, 5.3, 5],
    [2, 5.3, 5],
    [6, 5.3, 5]
  ];
  downlightPositions.forEach((pos) => {
    const downlight = new THREE.PointLight(0xf59e0b, 1.8, 8);
    downlight.position.set(pos[0], pos[1], pos[2]);
    roofGroup.add(downlight);

    const fixtureGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.05, 12);
    const fixtureMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const fixture = new THREE.Mesh(fixtureGeo, fixtureMat);
    fixture.position.set(pos[0], 5.33, pos[2]);
    roofGroup.add(fixture);
  });

  // -------------------------------------------------------------
  // 7. AMBIENT PARTICLES (Jobsite dust in dusk sunbeam)
  // -------------------------------------------------------------
  const particleCount = 140;
  const particleGeo = new THREE.BufferGeometry();
  const particlePositions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i += 3) {
    particlePositions[i] = (Math.random() - 0.5) * 28;
    particlePositions[i + 1] = Math.random() * 12;
    particlePositions[i + 2] = (Math.random() - 0.5) * 28;
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

  const particleMat = new THREE.PointsMaterial({
    color: 0xf59e0b,
    size: 0.14,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
  });
  const particleSystem = new THREE.Points(particleGeo, particleMat);
  particlesGroup.add(particleSystem);

  // -------------------------------------------------------------
  // 8. PROGRESSIVE ASSEMBLY CONTROLLER (0.0 to 1.0)
  // -------------------------------------------------------------
  let currentProgress = 0.0;
  let targetProgress = 1.0; // Auto-builds to 100% on start

  function applyAssemblyProgress(prog) {
    prog = Math.max(0, Math.min(1, prog));

    // Phase 1: Foundation (0.0 -> 0.25)
    const p1 = Math.min(1, Math.max(0, (prog - 0.0) / 0.25));
    mainSlab.scale.y = Math.max(0.01, p1);
    mainSlab.position.y = 0.3 * p1;
    slabEdges.visible = p1 > 0.05;

    // Phase 2: Framing (0.25 -> 0.55)
    const p2 = Math.min(1, Math.max(0, (prog - 0.25) / 0.3));
    framingGroup.scale.set(1, Math.max(0.01, p2), 1);
    framingGroup.position.y = (1 - p2) * -1.5;
    framingGroup.visible = p2 > 0.01;

    // Phase 3: Enclosure (0.55 -> 0.8)
    const p3 = Math.min(1, Math.max(0, (prog - 0.55) / 0.25));
    enclosureGroup.scale.set(1, Math.max(0.01, p3), 1);
    enclosureGroup.position.y = (1 - p3) * 2;
    enclosureGroup.visible = p3 > 0.01;
    interiorGroup.visible = p3 > 0.1;
    interiorLight.intensity = p3 * 3.5;

    // Phase 4: Roof & Lighting (0.8 -> 1.0)
    const p4 = Math.min(1, Math.max(0, (prog - 0.8) / 0.2));
    roofGroup.position.y = (1 - p4) * 6;
    roofGroup.scale.set(Math.max(0.01, p4), 1, Math.max(0.01, p4));
    roofGroup.visible = p4 > 0.01;

    // Update HUD text & progress bar
    const hudStage = document.getElementById('hero-assembly-stage');
    const hudBar = document.getElementById('hero-progress-fill');
    const pctVal = Math.round(prog * 100);

    if (hudBar) hudBar.style.width = `${pctVal}%`;

    if (hudStage) {
      if (prog < 0.25) {
        hudStage.textContent = 'PHASE 01: BLUEPRINT & FOUNDATION SLAB';
      } else if (prog < 0.55) {
        hudStage.textContent = 'PHASE 02: STRUCTURAL STEEL & TIMBER FRAMING';
      } else if (prog < 0.8) {
        hudStage.textContent = 'PHASE 03: ARCHITECTURAL ENCLOSURE & GLASS';
      } else {
        hudStage.textContent = 'PHASE 04: LUXURY FINISH & AMBER ILLUMINATION';
      }
    }
  }

  // Expose global controller so UI buttons can set stages
  window.setHeroAssemblyPhase = function (phase) {
    if (phase === 1) targetProgress = 0.2;
    else if (phase === 2) targetProgress = 0.5;
    else if (phase === 3) targetProgress = 0.75;
    else if (phase === 4) targetProgress = 1.0;

    // Highlight active phase button
    document.querySelectorAll('.phase-btn').forEach((btn) => {
      btn.classList.remove('active', 'border-amber-500', 'text-amber-400');
    });
    const activeBtn = document.getElementById(`phase-btn-${phase}`);
    if (activeBtn) {
      activeBtn.classList.add('active', 'border-amber-500', 'text-amber-400');
    }
  };

  // -------------------------------------------------------------
  // 9. MOUSE INTERACTION & ORBIT
  // -------------------------------------------------------------
  let mouseX = 0;
  let mouseY = 0;
  let targetRotationY = 0.25;
  let targetRotationX = 0;

  window.addEventListener('mousemove', (e) => {
    const halfX = window.innerWidth / 2;
    const halfY = window.innerHeight / 2;
    mouseX = (e.clientX - halfX) / halfX;
    mouseY = (e.clientY - halfY) / halfY;

    targetRotationY = 0.25 + mouseX * 0.45;
    targetRotationX = mouseY * 0.18;
  });

  // Scroll synchronization
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroHeight = container.clientHeight || window.innerHeight;
    if (scrollY < heroHeight * 1.5) {
      // Rotate world slightly on scroll
      worldGroup.rotation.y = targetRotationY + (scrollY / heroHeight) * 0.8;
      // Scrubber progress tied to scroll if user scrolls
      const scrollRatio = Math.min(1, Math.max(0.1, scrollY / (heroHeight * 0.7)));
      if (scrollY > 50) {
        targetProgress = Math.max(targetProgress, scrollRatio);
      }
    }
  });

  // -------------------------------------------------------------
  // 10. ANIMATION LOOP
  // -------------------------------------------------------------
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();
    const time = clock.getElapsedTime();

    // Smooth progress lerp
    currentProgress += (targetProgress - currentProgress) * 0.045;
    applyAssemblyProgress(currentProgress);

    // Smooth rotation lerp
    worldGroup.rotation.y += (targetRotationY - worldGroup.rotation.y) * 0.05;
    worldGroup.rotation.x += (targetRotationX - worldGroup.rotation.x) * 0.05;

    // Idle floating sway
    worldGroup.position.y = Math.sin(time * 0.8) * 0.15;

    // Particle drift
    const positions = particleGeo.attributes.position.array;
    for (let i = 1; i < particleCount * 3; i += 3) {
      positions[i] += delta * 0.4;
      if (positions[i] > 12) positions[i] = 0;
    }
    particleGeo.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }
  animate();

  // Resize Handler
  window.addEventListener('resize', () => {
    if (!container) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
})();
