/* ==========================================================================
   J&R LAM CONSTRUCTION — MAIN APPLICATION CONTROLLER
   Features: Cursor Spotlight, 3D Card Tilt Physics, Case Study Modals,
             Navigation, Animated Counters
   ========================================================================== */

(function () {
  // -------------------------------------------------------------
  // 1. CURSOR SPOTLIGHT GLOW
  // -------------------------------------------------------------
  const cursorGlow = document.querySelector('.cursor-glow');
  if (cursorGlow) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function updateCursor() {
      currentX += (mouseX - currentX) * 0.12;
      currentY += (mouseY - currentY) * 0.12;
      cursorGlow.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
      requestAnimationFrame(updateCursor);
    }
    updateCursor();
  }

  // -------------------------------------------------------------
  // 2. 3D PERSPECTIVE CARD TILT PHYSICS
  // -------------------------------------------------------------
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -9;
      const rotateY = ((x - centerX) / centerX) * 9;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });

  // -------------------------------------------------------------
  // 3. CASE STUDY MODAL SYSTEM
  // -------------------------------------------------------------
  const caseStudiesData = {
    'tempe-kitchen': {
      title: 'Tempe Kitchen Remodel',
      category: 'Residential Renovation',
      location: 'Tempe, AZ',
      image: 'assets/images/kitchen-luxury.jpg',
      specs: [
        { label: 'Scope', val: 'Full Structural Remodel' },
        { label: 'Countertops', val: 'Calacatta Gold Quartz Waterfall' },
        { label: 'Cabinetry', val: 'Custom Matte Charcoal Shaker' },
        { label: 'Timeline', val: '5 Weeks' }
      ],
      description: 'Transformed a dated 1990s floor plan into an expansive chef’s open-concept kitchen. We removed a non-weight-bearing dividing wall, reinforced the ceiling joists, installed custom bookmatched waterfall stone, and wired dedicated 20A circuits for luxury chef appliances.',
      quote: '"Chau was patient with all my design changes, and it was overall a great experience with our kitchen!" — Lily Cao'
    },
    'waterfall-kitchen': {
      title: 'Waterfall Island Kitchen',
      category: 'Residential Renovation',
      location: 'Chandler, AZ',
      image: 'assets/images/kitchen-luxury.jpg',
      specs: [
        { label: 'Scope', val: 'Complete Kitchen & Dining Overhaul' },
        { label: 'Stone', val: 'Statuario White Marble Waterfall' },
        { label: 'Lighting', val: 'Architectural LED Flush Coves' },
        { label: 'Timeline', val: '4.5 Weeks' }
      ],
      description: 'Handcrafted by our own in-house crews in Chandler. Features twin bookmatched slabs on the central prep island, concealed pop-up electrical charging towers, and integrated panel-ready Sub-Zero refrigeration.',
      quote: '"They did a phenomenal job with our kitchen and bath project. Highly recommend for anyone looking to work with Chau." — Anthony Nguyen'
    },
    'thai-spa': {
      title: 'Thai Royal Massage Spa',
      category: 'Commercial Build-Out',
      location: 'Chandler, AZ',
      image: 'assets/images/commercial-spa.jpg',
      specs: [
        { label: 'Special Feature', val: 'Custom Recirculating Water Wall' },
        { label: 'Acoustics', val: 'STC 55 Sound-Dampened Walls' },
        { label: 'Permitting', val: 'Passed City Inspections on First Walk' },
        { label: 'Timeline', val: '9 Weeks' }
      ],
      description: 'A serene commercial spa environment constructed from the ground up inside a warm shell retail space. Built with natural stacked slate water walls, fluted timber partitions, soft low-lux ambient zones, and specialized commercial sanitary rough-ins.',
      quote: '"You guys definitely got our vision for the spa, and we\'re so happy our clients loved it as well." — Thai Royal Massage Spa'
    },
    'chandler-casita': {
      title: 'Chandler Custom Casita',
      category: 'New Build / ADU',
      location: 'Chandler, AZ',
      image: 'assets/images/casita-desert.jpg',
      specs: [
        { label: 'Size', val: '750 sq. ft. Detached ADU' },
        { label: 'Foundation', val: 'Monolithic Post-Tension Slab' },
        { label: 'Glass', val: 'Low-E Argon Multi-Slide Sliders' },
        { label: 'Timeline', val: '14 Weeks' }
      ],
      description: 'Detached modern luxury guest casita built for multi-generational family living. Complete with full galley kitchen, curbless walk-in shower, high-efficiency dual inverter mini-split, and cantilevered covered patio overlooking the desert landscape.',
      quote: '"We wanted a casita for our parents, and Chau got it done just as we planned." — Tom Sisouvanh'
    },
    'nail-salon': {
      title: '8 Pretty Nails & Spa',
      category: 'Commercial Tenant Improvement',
      location: 'Chandler, AZ',
      image: 'assets/images/restaurant-buildout.jpg',
      specs: [
        { label: 'Pedicure Stations', val: '12 Plumbing Direct Drains' },
        { label: 'Ventilation', val: 'Dedicated Source-Capture Exhaust' },
        { label: 'Finishes', val: 'Custom Marble & Brushed Brass' },
        { label: 'Timeline', val: '7 Weeks' }
      ],
      description: 'Luxury modern nail boutique with custom manicure tables, integrated waterline manifold system, and high-spec ventilation exceeding Maricopa County health codes.',
      quote: '"J&R Lam gave us a very modern design that our customers love. It was a stress free process and we\'re thrilled with the result!!" — 8 Pretty Nails & Spa'
    },
    'saigon-jade': {
      title: 'Saigon Jade & Boba Cafe',
      category: 'Commercial Build-Out',
      location: 'Phoenix, AZ',
      image: 'assets/images/restaurant-buildout.jpg',
      specs: [
        { label: 'Kitchen', val: 'Type 1 Grease Hood & Grease Trap' },
        { label: 'Seating', val: 'Curved Custom White Oak Banquettes' },
        { label: 'Flooring', val: 'Commercial Polished Terrazzo' },
        { label: 'Timeline', val: '10 Weeks' }
      ],
      description: 'Turnkey restaurant and modern boba shop buildout with full commercial kitchen hood, gas lines, grease interceptor installation, and custom curved seating carpentry.',
      quote: '"I actually didn\'t think our restaurant would turn out to be as nice as they told us it would be!" — Pho Mai Restaurant'
    },
    'marble-bath': {
      title: 'Marble Shower Remodel',
      category: 'Residential Renovation',
      location: 'Chandler, AZ',
      image: 'assets/images/bath-luxury.jpg',
      specs: [
        { label: 'Tile', val: 'Statuario Bookmatched Marble' },
        { label: 'Glass', val: '1/2-inch Heavy Frameless Glass' },
        { label: 'Vanity', val: 'Dual Floating Rift Oak with Underglow' },
        { label: 'Timeline', val: '3.5 Weeks' }
      ],
      description: 'Complete bath transformation featuring a zero-barrier roll-in shower, linear trench drain, thermostatic dual rain showers, and floating rift oak vanity with under-cabinet ambient lighting.',
      quote: '"They did a phenomenal job with our kitchen and bath project. Highly recommend for anyone looking to work with Chau." — Anthony Nguyen'
    },
    'queen-creek-adu': {
      title: 'Queen Creek ADU Casita',
      category: 'New Build / ADU',
      location: 'Queen Creek, AZ',
      image: 'assets/images/casita-desert.jpg',
      specs: [
        { label: 'Size', val: '950 sq. ft. 2-Bedroom Casita' },
        { label: 'Exterior', val: 'Southwestern Stucco & Dark Steel' },
        { label: 'Purpose', val: 'Family Guest House' },
        { label: 'Timeline', val: '15 Weeks' }
      ],
      description: 'Spacious secondary dwelling engineered for longevity in Arizona conditions. High R-value insulation, custom closets, and seamless outdoor patio living.',
      quote: '"Great experience. Little to no issues working with their team, and our ADU guest house is perfect for my mother-in-law and her family." — Paul Nania'
    }
  };

  const modalOverlay = document.getElementById('case-study-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalLocation = document.getElementById('modal-location');
  const modalImage = document.getElementById('modal-image');
  const modalSpecsContainer = document.getElementById('modal-specs');
  const modalDesc = document.getElementById('modal-desc');
  const modalQuote = document.getElementById('modal-quote');

  window.openCaseStudy = function (id) {
    const study = caseStudiesData[id] || caseStudiesData['tempe-kitchen'];
    if (!study) return;

    if (modalTitle) modalTitle.textContent = study.title;
    if (modalCategory) modalCategory.textContent = study.category;
    if (modalLocation) modalLocation.textContent = study.location;
    if (modalImage) modalImage.src = study.image;
    if (modalDesc) modalDesc.textContent = study.description;
    if (modalQuote) modalQuote.textContent = study.quote;

    if (modalSpecsContainer) {
      modalSpecsContainer.innerHTML = study.specs
        .map(
          (s) => `
          <div class="bg-white/5 border border-white/10 rounded-lg p-3">
            <div class="text-xs text-slate-400 font-mono">${s.label}</div>
            <div class="text-sm font-semibold text-amber-300 mt-1">${s.val}</div>
          </div>
        `
        )
        .join('');
    }

    if (modalOverlay) {
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeCaseStudy = function () {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  };

  // Close modal on escape or background click
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCaseStudy();
  });

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeCaseStudy();
    });
  }

  // -------------------------------------------------------------
  // 4. QUOTE FORM SUBMISSION SIMULATION
  // -------------------------------------------------------------
  const quoteForm = document.getElementById('quote-form');
  const quoteSuccessModal = document.getElementById('quote-success-modal');

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = quoteForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-black inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        TRANSMITTING TO CHAU LAM...
      `;
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        quoteForm.reset();

        if (quoteSuccessModal) {
          quoteSuccessModal.classList.add('active');
        } else {
          alert('Thank you! Chau Lam has received your project details and will call you within 24 hours.');
        }
      }, 1200);
    });
  }

  window.closeSuccessModal = function () {
    if (quoteSuccessModal) {
      quoteSuccessModal.classList.remove('active');
    }
  };

  // -------------------------------------------------------------
  // 5. MOBILE MENU TOGGLE
  // -------------------------------------------------------------
  const mobileToggleBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-nav');

  if (mobileToggleBtn && mobileMenu) {
    mobileToggleBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Close on clicking any link inside mobile menu
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // -------------------------------------------------------------
  // 6. PROCESS ROAD STEP HIGHLIGHTER
  // -------------------------------------------------------------
  window.highlightProcessStep = function (stepNum) {
    document.querySelectorAll('.process-card').forEach((card, idx) => {
      if (idx + 1 === stepNum) {
        card.classList.add('border-amber-500', 'bg-amber-500/10');
      } else {
        card.classList.remove('border-amber-500', 'bg-amber-500/10');
      }
    });
  };
})();
