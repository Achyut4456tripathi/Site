/* ==========================================================================
   J&R LAM CONSTRUCTION — 3D FLOATING MATERIAL SWATCHES
   Powered by Three.js (r128)
   Materials: Carrara Marble, Calacatta Quartz, Rift White Oak, Matte Black Steel
   ========================================================================== */

(function () {
  const canvas = document.getElementById('materials-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    40,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 9);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true
  });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Lighting
  const ambient = new THREE.AmbientLight(0xffffff, 1.4);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffedd5, 2.8);
  keyLight.position.set(6, 8, 8);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x38bdf8, 1.2);
  fillLight.position.set(-6, -4, 4);
  scene.add(fillLight);

  const amberSpot = new THREE.PointLight(0xf59e0b, 2.0, 15);
  amberSpot.position.set(0, 2, 4);
  scene.add(amberSpot);

  // Procedural Textures for Materials
  function createMarbleTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 512, 512);

    // Marble veins
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    ctx.filter = 'blur(4px)';
    ctx.beginPath();
    ctx.moveTo(0, 80);
    ctx.bezierCurveTo(180, 160, 320, 60, 512, 380);
    ctx.stroke();

    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 1.5;
    ctx.filter = 'blur(2px)';
    ctx.beginPath();
    ctx.moveTo(40, 0);
    ctx.bezierCurveTo(240, 260, 280, 360, 480, 512);
    ctx.stroke();

    return new THREE.CanvasTexture(c);
  }

  function createWoodTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#a16207';
    ctx.fillRect(0, 0, 512, 512);

    // Wood grain lines
    ctx.strokeStyle = '#713f12';
    ctx.lineWidth = 2;
    for (let y = 0; y < 512; y += 6) {
      ctx.beginPath();
      ctx.moveTo(0, y + (Math.sin(y * 0.05) * 4));
      ctx.lineTo(512, y + (Math.cos(y * 0.03) * 4));
      ctx.stroke();
    }
    return new THREE.CanvasTexture(c);
  }

  const marbleTex = createMarbleTexture();
  const woodTex = createWoodTexture();

  // Swatch Geometries & Materials
  const tileGeo = new THREE.BoxGeometry(1.8, 2.4, 0.22);

  const materials = [
    {
      name: 'Statuario Gold Marble',
      mesh: new THREE.Mesh(
        tileGeo,
        new THREE.MeshPhysicalMaterial({
          map: marbleTex,
          roughness: 0.1,
          metalness: 0.05,
          clearcoat: 1.0,
          clearcoatRoughness: 0.05
        })
      ),
      baseX: -3.3,
      baseY: 0.3,
      rotOffset: 0.1
    },
    {
      name: 'Calacatta Quartz Slabs',
      mesh: new THREE.Mesh(
        tileGeo,
        new THREE.MeshPhysicalMaterial({
          color: 0xf1f5f9,
          roughness: 0.08,
          metalness: 0.1,
          clearcoat: 0.9
        })
      ),
      baseX: -1.1,
      baseY: -0.2,
      rotOffset: -0.15
    },
    {
      name: 'Rift White Oak Ribbed Wood',
      mesh: new THREE.Mesh(
        tileGeo,
        new THREE.MeshStandardMaterial({
          map: woodTex,
          roughness: 0.65,
          metalness: 0.05
        })
      ),
      baseX: 1.1,
      baseY: 0.4,
      rotOffset: 0.12
    },
    {
      name: 'Matte Black Anodized Steel',
      mesh: new THREE.Mesh(
        tileGeo,
        new THREE.MeshStandardMaterial({
          color: 0x18181b,
          roughness: 0.3,
          metalness: 0.95
        })
      ),
      baseX: 3.3,
      baseY: -0.1,
      rotOffset: -0.18
    }
  ];

  const swatchesGroup = new THREE.Group();
  scene.add(swatchesGroup);

  materials.forEach((mat) => {
    mat.mesh.position.set(mat.baseX, mat.baseY, 0);
    mat.mesh.rotation.z = mat.rotOffset;
    mat.mesh.rotation.y = mat.rotOffset * 1.5;

    // Glowing subtle edges
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(tileGeo),
      new THREE.LineBasicMaterial({ color: 0xf59e0b, linewidth: 1.5 })
    );
    mat.mesh.add(edges);

    swatchesGroup.add(mat.mesh);
  });

  // Mouse Parallax
  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    if (e.clientY >= rect.top - 200 && e.clientY <= rect.bottom + 200) {
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    }
  });

  // Animation Loop
  let clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const time = clock.getElapsedTime();

    materials.forEach((mat, idx) => {
      // Floating wave
      mat.mesh.position.y = mat.baseY + Math.sin(time * 1.5 + idx * 1.2) * 0.18;
      mat.mesh.position.x = mat.baseX + Math.cos(time * 1.1 + idx) * 0.08;

      // Mouse reaction
      mat.mesh.rotation.y = mat.rotOffset + mouseX * 0.4 + Math.sin(time + idx) * 0.05;
      mat.mesh.rotation.x = -mouseY * 0.35 + Math.cos(time * 0.8 + idx) * 0.04;
    });

    amberSpot.position.x = mouseX * 4;
    amberSpot.position.y = -mouseY * 3 + 2;

    renderer.render(scene, camera);
  }
  animate();

  // Resize
  window.addEventListener('resize', () => {
    if (!canvas) return;
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  });
})();
