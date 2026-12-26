/* ==========================================================================
   J&R LAM CONSTRUCTION — INTERACTIVE BEFORE / AFTER RENOVATION SLIDER
   Features: Touch & Mouse dragging, clip-path wipe, project toggle
   ========================================================================== */

(function () {
  const container = document.querySelector('.ba-container');
  const handle = document.querySelector('.ba-handle');
  const afterLayer = document.querySelector('.ba-after-layer');
  const beforeLayer = document.querySelector('.ba-before-layer');
  const splitPctBadge = document.getElementById('ba-split-pct');
  const projectTitle = document.getElementById('ba-project-title');
  const beforeSpec = document.getElementById('ba-before-desc');
  const afterSpec = document.getElementById('ba-after-desc');

  if (!container || !handle || !afterLayer) return;

  const projects = {
    kitchen: {
      title: 'Tempe Full Kitchen Transformation',
      subtitle: 'From 1990s Honey Oak to Calacatta Marble Waterfall Island',
      beforeImg: 'assets/images/kitchen-before.jpg',
      afterImg: 'assets/images/kitchen-luxury.jpg',
      beforeText: 'Outdated honey oak cabinets, cracked grout tile counters, boxed fluorescent ceiling.',
      afterText: 'Full custom charcoal shaker cabinetry, Calacatta Gold waterfall island, recessed architectural LEDs.'
    },
    bath: {
      title: 'Scottsdale Luxury Master Bath Overhaul',
      subtitle: 'From Builder-Grade Fiberglass to Bookmatched Statuario Marble',
      beforeImg: 'assets/images/kitchen-before.jpg', // or bath comparison
      afterImg: 'assets/images/bath-luxury.jpg',
      beforeText: 'Dated enclosed fiberglass stall, yellowed brass trim, zero natural light integration.',
      afterText: 'Zero-threshold curbless walk-in shower, bookmatched marble slabs, dual white oak floating vanity.'
    }
  };

  let activeProject = 'kitchen';
  let isDragging = false;
  let currentPct = 50;

  function updateSlider(pct) {
    pct = Math.max(2, Math.min(98, pct));
    currentPct = pct;

    handle.style.left = `${pct}%`;
    afterLayer.style.clipPath = `inset(0 0 0 ${pct}%)`;

    if (splitPctBadge) {
      if (pct > 75) {
        splitPctBadge.textContent = 'BEFORE VIEW FOCUS';
      } else if (pct < 25) {
        splitPctBadge.textContent = 'AFTER VIEW REVEAL';
      } else {
        splitPctBadge.textContent = `SPLIT: ${Math.round(100 - pct)}% REVEAL`;
      }
    }
  }

  function getClientX(e) {
    if (e.touches && e.touches.length > 0) {
      return e.touches[0].clientX;
    }
    return e.clientX;
  }

  function handleMove(e) {
    if (!isDragging) return;
    const rect = container.getBoundingClientRect();
    const clientX = getClientX(e);
    const x = clientX - rect.left;
    const pct = (x / rect.width) * 100;
    updateSlider(pct);
  }

  function startDrag(e) {
    isDragging = true;
    handleMove(e);
  }

  function stopDrag() {
    isDragging = false;
  }

  // Mouse & Touch events
  container.addEventListener('mousedown', startDrag);
  window.addEventListener('mousemove', handleMove);
  window.addEventListener('mouseup', stopDrag);

  container.addEventListener('touchstart', startDrag, { passive: true });
  window.addEventListener('touchmove', handleMove, { passive: true });
  window.addEventListener('touchend', stopDrag);

  // Switcher functions
  window.switchBAProject = function (type) {
    if (!projects[type]) return;
    activeProject = type;
    const data = projects[type];

    if (beforeLayer) beforeLayer.style.backgroundImage = `url('${data.beforeImg}')`;
    if (afterLayer) afterLayer.style.backgroundImage = `url('${data.afterImg}')`;
    if (projectTitle) projectTitle.textContent = data.title;
    if (beforeSpec) beforeSpec.textContent = data.beforeText;
    if (afterSpec) afterSpec.textContent = data.afterText;

    // Toggle button styles
    document.querySelectorAll('.ba-toggle-btn').forEach((btn) => {
      btn.classList.remove('bg-amber-500', 'text-black', 'font-bold');
      btn.classList.add('text-slate-400');
    });
    const activeBtn = document.getElementById(`ba-btn-${type}`);
    if (activeBtn) {
      activeBtn.classList.add('bg-amber-500', 'text-black', 'font-bold');
      activeBtn.classList.remove('text-slate-400');
    }

    // Reset to 50%
    updateSlider(50);
  };

  // Init
  updateSlider(50);
})();
