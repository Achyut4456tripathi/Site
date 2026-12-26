/* ==========================================================================
   J&R LAM CONSTRUCTION — 3D ISOMETRIC EAST VALLEY SERVICE AREA MAP
   Interactive Map covering Chandler (HQ), Phoenix, Scottsdale, Mesa, Tempe,
   Gilbert, Queen Creek, Paradise Valley
   ========================================================================== */

(function () {
  const container = document.getElementById('valley-map-canvas');
  if (!container) return;

  const canvas = container;
  const ctx = canvas.getContext('2d');

  // Cities Data with geographical layout scaled to canvas
  const cities = [
    {
      id: 'chandler',
      name: 'Chandler',
      subtitle: 'Headquarters & Primary Dispatch',
      isHQ: true,
      x: 0.46,
      y: 0.62,
      projects: '42+ Completed',
      dispatch: '< 2 Hours Rapid Response',
      permitSpeed: 'Fast-Track City Liaison (3-4 Wks)',
      specialty: 'Ground-up Casitas, Custom Kitchens, Commercial Spa Buildouts',
      activeJobs: '6 Active Sites'
    },
    {
      id: 'phoenix',
      name: 'Phoenix',
      subtitle: 'Central Metro & Urban Commercial',
      isHQ: false,
      x: 0.22,
      y: 0.44,
      projects: '35+ Completed',
      dispatch: 'Same-Day Dispatch',
      permitSpeed: 'Standard Metro Review (4-6 Wks)',
      specialty: 'Restaurant Buildouts, Tenant Improvements, Historic Renovations',
      activeJobs: '4 Active Sites'
    },
    {
      id: 'scottsdale',
      name: 'Scottsdale',
      subtitle: 'Luxury Living & High-End Remodeling',
      isHQ: false,
      x: 0.44,
      y: 0.26,
      projects: '29+ Completed',
      dispatch: 'Same-Day Dispatch',
      permitSpeed: 'Architectural Review Board Expediting',
      specialty: 'Ultra-Luxury Master Baths, Waterfall Marble Kitchens, Estate Expansions',
      activeJobs: '5 Active Sites'
    },
    {
      id: 'tempe',
      name: 'Tempe',
      subtitle: 'Modern Residences & Boutique Spaces',
      isHQ: false,
      x: 0.38,
      y: 0.51,
      projects: '28+ Completed',
      dispatch: 'Priority East Valley (Under 30 Min)',
      permitSpeed: 'Expedited City Filing (3 Wks)',
      specialty: 'Contemporary Kitchen Remodels, Boba Shops & Cafes, Loft Conversions',
      activeJobs: '3 Active Sites'
    },
    {
      id: 'mesa',
      name: 'Mesa',
      subtitle: 'Whole-Home Renovations & Second Stories',
      isHQ: false,
      x: 0.61,
      y: 0.49,
      projects: '33+ Completed',
      dispatch: 'East Valley Core Dispatch',
      permitSpeed: 'Direct Mesa Permitting Coordination',
      specialty: 'Shaker Kitchens, Custom Additions, Structural Load-Bearing Wall Removal',
      activeJobs: '4 Active Sites'
    },
    {
      id: 'gilbert',
      name: 'Gilbert',
      subtitle: 'Family Estates & Modern Casitas',
      isHQ: false,
      x: 0.63,
      y: 0.68,
      projects: '25+ Completed',
      dispatch: 'Priority East Valley (Under 25 Min)',
      permitSpeed: 'Gilbert Town Hall Fast-Track',
      specialty: 'ADU Guest Houses, Covered Patios, Open-Concept Living Rooms',
      activeJobs: '3 Active Sites'
    },
    {
      id: 'queen-creek',
      name: 'Queen Creek',
      subtitle: 'Acreage Builds & Detached ADUs',
      isHQ: false,
      x: 0.82,
      y: 0.80,
      projects: '19+ Completed',
      dispatch: 'Scheduled On-Site Trailers',
      permitSpeed: 'Pinal/Maricopa Joint Permitting',
      specialty: 'Ground-Up Custom Casitas, Horse Property Living Quarters, Workshop ADUs',
      activeJobs: '2 Active Sites'
    },
    {
      id: 'paradise-valley',
      name: 'Paradise Valley',
      subtitle: 'Signature Architectural Estates',
      isHQ: false,
      x: 0.39,
      y: 0.16,
      projects: '16+ Completed',
      dispatch: 'White-Glove Dedicated Project Director',
      permitSpeed: 'PV Strict Architectural Compliance Specialists',
      specialty: 'Statuario Marble Bookmatching, Zero-Edge Indoor/Outdoor Sliding Glass Systems',
      activeJobs: '2 Active Sites'
    }
  ];

  let selectedCity = cities[0]; // Chandler HQ default
  let hoveredCity = null;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function updateLocalityCard(city) {
    const titleEl = document.getElementById('locality-name');
    const badgeEl = document.getElementById('locality-badge');
    const subtitleEl = document.getElementById('locality-subtitle');
    const dispatchEl = document.getElementById('locality-dispatch');
    const permitEl = document.getElementById('locality-permits');
    const specialtyEl = document.getElementById('locality-specialty');
    const projectsEl = document.getElementById('locality-projects');
    const activeJobsEl = document.getElementById('locality-active-jobs');

    if (titleEl) titleEl.textContent = city.name;
    if (subtitleEl) subtitleEl.textContent = city.subtitle;
    if (dispatchEl) dispatchEl.textContent = city.dispatch;
    if (permitEl) permitEl.textContent = city.permitSpeed;
    if (specialtyEl) specialtyEl.textContent = city.specialty;
    if (projectsEl) projectsEl.textContent = city.projects;
    if (activeJobsEl) activeJobsEl.textContent = city.activeJobs;

    if (badgeEl) {
      if (city.isHQ) {
        badgeEl.textContent = 'COMPANY HEADQUARTERS';
        badgeEl.className = 'badge-pill bg-amber-500/20 text-amber-300 border-amber-500/40 text-xs px-3 py-1';
      } else {
        badgeEl.textContent = 'ACTIVE SERVICE TERRITORY';
        badgeEl.className = 'badge-pill bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-xs px-3 py-1';
      }
    }
  }

  updateLocalityCard(selectedCity);

  // Mouse Interactivity
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) / rect.width;
    const my = (e.clientY - rect.top) / rect.height;

    let found = null;
    cities.forEach((c) => {
      const dist = Math.hypot(mx - c.x, my - c.y);
      if (dist < 0.05) {
        found = c;
      }
    });

    hoveredCity = found;
    canvas.style.cursor = found ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', (e) => {
    if (hoveredCity) {
      selectedCity = hoveredCity;
      updateLocalityCard(selectedCity);
    }
  });

  // Expose function for UI buttons to pick city
  window.selectMapCity = function (cityId) {
    const target = cities.find((c) => c.id === cityId);
    if (target) {
      selectedCity = target;
      updateLocalityCard(target);
    }
  };

  // Rendering Loop
  let animTime = 0;

  function drawMap() {
    animTime += 0.03;
    const rect = canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;

    ctx.clearRect(0, 0, w, h);

    // 1. Dark Blueprint Background Grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    const gridSize = 28;
    for (let x = 0; x < w; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // 2. Highway Corridors (Loop 101, Loop 202, US 60, I-10)
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 4]);

    // Loop 101 corridor (North-South Scottsdale to Chandler)
    ctx.beginPath();
    ctx.moveTo(w * 0.44, h * 0.15);
    ctx.lineTo(w * 0.42, h * 0.50);
    ctx.lineTo(w * 0.46, h * 0.70);
    ctx.stroke();

    // Loop 202 Santan (East-West Chandler to Queen Creek)
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.22)';
    ctx.beginPath();
    ctx.moveTo(w * 0.25, h * 0.65);
    ctx.lineTo(w * 0.46, h * 0.64);
    ctx.lineTo(w * 0.65, h * 0.66);
    ctx.lineTo(w * 0.84, h * 0.82);
    ctx.stroke();

    // US 60 corridor (Mesa to Apache Junction)
    ctx.beginPath();
    ctx.moveTo(w * 0.36, h * 0.52);
    ctx.lineTo(w * 0.62, h * 0.49);
    ctx.lineTo(w * 0.90, h * 0.48);
    ctx.stroke();

    ctx.setLineDash([]); // Reset line dash

    // 3. Connect HQ Chandler to all cities with subtle laser links
    const hq = cities[0];
    cities.forEach((c) => {
      if (c.id !== 'chandler') {
        const isSelected = selectedCity.id === c.id;
        ctx.strokeStyle = isSelected
          ? 'rgba(245, 158, 11, 0.7)'
          : 'rgba(56, 189, 248, 0.12)';
        ctx.lineWidth = isSelected ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(w * hq.x, h * hq.y);
        ctx.lineTo(w * c.x, h * c.y);
        ctx.stroke();
      }
    });

    // 4. Draw City Pins
    cities.forEach((c) => {
      const px = w * c.x;
      const py = h * c.y;
      const isSelected = selectedCity.id === c.id;
      const isHovered = hoveredCity && hoveredCity.id === c.id;

      // Pulsing outer radar ring
      const pulseSize = ((animTime * 18 + (c.isHQ ? 0 : 20)) % 30);
      const alpha = Math.max(0, 1 - pulseSize / 30);

      ctx.strokeStyle = c.isHQ
        ? `rgba(245, 158, 11, ${alpha})`
        : `rgba(56, 189, 248, ${alpha * 0.7})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px, py, 6 + pulseSize, 0, Math.PI * 2);
      ctx.stroke();

      // Core glowing dot
      ctx.fillStyle = c.isHQ
        ? '#f59e0b'
        : isSelected
        ? '#38bdf8'
        : '#94a3b8';

      ctx.beginPath();
      ctx.arc(px, py, isSelected ? 7 : c.isHQ ? 6 : 4.5, 0, Math.PI * 2);
      ctx.fill();

      // White inner highlight
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(px, py, 2, 0, Math.PI * 2);
      ctx.fill();

      // City Label
      ctx.font = isSelected || c.isHQ
        ? 'bold 13px Space Grotesk, sans-serif'
        : '11px Outfit, sans-serif';
      ctx.fillStyle = isSelected
        ? '#f59e0b'
        : c.isHQ
        ? '#fbbf24'
        : isHovered
        ? '#ffffff'
        : '#94a3b8';
      ctx.fillText(c.name + (c.isHQ ? ' [HQ]' : ''), px + 12, py + 4);
    });

    requestAnimationFrame(drawMap);
  }

  drawMap();
})();
