/* ==========================================================================
   J&R LAM CONSTRUCTION — SMART PROJECT RECOMMENDER & PORTFOLIO ENGINE
   Matches client project scope & budget to real J&R Lam builds
   ========================================================================== */

(function () {
  // Recommender Wizard State
  const wizard = {
    type: 'kitchen',
    tier: 'luxury',
    location: 'chandler'
  };

  const recommendations = {
    'kitchen-luxury': {
      title: 'Waterfall Marble Island & Custom Shaker Suite',
      matchPct: '99% Perfect Match',
      timeline: '4 to 6 Weeks',
      estimatedCost: '$55,000 – $85,000',
      sampleProject: 'Waterfall Island Kitchen (Chandler)',
      description: 'Bookmatched Calacatta quartz/marble slabs, custom soft-close cabinetry built by our dedicated crew, high-output LED architectural coves, and premium AZ-grade heat-tolerant finishes.',
      caseStudyId: 'waterfall-kitchen'
    },
    'kitchen-select': {
      title: 'Modern Shaker Kitchen Remodel',
      matchPct: '96% Match',
      timeline: '3 to 5 Weeks',
      estimatedCost: '$35,000 – $55,000',
      sampleProject: 'Shaker Kitchen Remodel (Mesa)',
      description: 'High-efficiency layout reorganization, solid wood painted shaker boxes, durable quartz countertops, and designer tile backsplash.',
      caseStudyId: 'shaker-kitchen'
    },
    'bath-luxury': {
      title: 'Curbless Statuario Marble Master Retreat',
      matchPct: '98% Perfect Match',
      timeline: '3 to 5 Weeks',
      estimatedCost: '$40,000 – $70,000',
      sampleProject: 'Marble Shower Remodel (Chandler)',
      description: 'Zero-barrier walk-in curbless shower, thermostatic matte black dual rain systems, rift white oak floating vanity, and heated floor membrane.',
      caseStudyId: 'marble-bath'
    },
    'casita-luxury': {
      title: 'Desert Modern Guest House & ADU Casita',
      matchPct: '100% Core Specialty',
      timeline: '12 to 16 Weeks',
      estimatedCost: '$120,000 – $240,000',
      sampleProject: 'Chandler Custom Casita',
      description: 'Ground-up Arizona construction with monolithic concrete slab, steel-framed cantilevered roofline, full kitchenette, private bedroom, and dedicated mini-split HVAC.',
      caseStudyId: 'chandler-casita'
    },
    'commercial-luxury': {
      title: 'Upscale Boutique Hospitality & Salon Build-Out',
      matchPct: '98% Perfect Match',
      timeline: '8 to 12 Weeks',
      estimatedCost: '$90,000 – $220,000',
      sampleProject: 'Thai Royal Massage Spa (Chandler)',
      description: 'Complete commercial tenant improvement including architectural slate water walls, commercial plumbing rough-ins, sound-dampened partition walls, and city fire/health inspections passed on first review.',
      caseStudyId: 'thai-spa'
    }
  };

  function updateRecommendationUI() {
    const key = `${wizard.type}-${wizard.tier}`;
    const defaultData = recommendations[key] || recommendations['kitchen-luxury'];

    const titleEl = document.getElementById('rec-title');
    const matchEl = document.getElementById('rec-match');
    const timeEl = document.getElementById('rec-timeline');
    const costEl = document.getElementById('rec-cost');
    const descEl = document.getElementById('rec-desc');
    const sampleEl = document.getElementById('rec-sample');

    if (titleEl) titleEl.textContent = defaultData.title;
    if (matchEl) matchEl.textContent = defaultData.matchPct;
    if (timeEl) timeEl.textContent = defaultData.timeline;
    if (costEl) costEl.textContent = defaultData.estimatedCost;
    if (descEl) descEl.textContent = defaultData.description;
    if (sampleEl) sampleEl.textContent = defaultData.sampleProject;
  }

  // Wizard selections
  window.setRecommenderType = function (type, btn) {
    wizard.type = type;
    document.querySelectorAll('.rec-type-btn').forEach((b) => {
      b.classList.remove('border-amber-500', 'bg-amber-500/10', 'text-amber-300');
      b.classList.add('border-white/10', 'text-slate-400');
    });
    if (btn) {
      btn.classList.add('border-amber-500', 'bg-amber-500/10', 'text-amber-300');
      btn.classList.remove('border-white/10', 'text-slate-400');
    }
    updateRecommendationUI();
  };

  window.setRecommenderTier = function (tier, btn) {
    wizard.tier = tier;
    document.querySelectorAll('.rec-tier-btn').forEach((b) => {
      b.classList.remove('border-amber-500', 'bg-amber-500/10', 'text-amber-300');
      b.classList.add('border-white/10', 'text-slate-400');
    });
    if (btn) {
      btn.classList.add('border-amber-500', 'bg-amber-500/10', 'text-amber-300');
      btn.classList.remove('border-white/10', 'text-slate-400');
    }
    updateRecommendationUI();
  };

  // -------------------------------------------------------------
  // PORTFOLIO FILTERING
  // -------------------------------------------------------------
  window.filterPortfolio = function (category, btn) {
    document.querySelectorAll('.portfolio-tab').forEach((t) => {
      t.classList.remove('bg-amber-500', 'text-black', 'font-bold');
      t.classList.add('text-slate-400', 'bg-white/5');
    });
    if (btn) {
      btn.classList.add('bg-amber-500', 'text-black', 'font-bold');
      btn.classList.remove('text-slate-400', 'bg-white/5');
    }

    const cards = document.querySelectorAll('.portfolio-item');
    cards.forEach((card) => {
      const cats = card.getAttribute('data-category') || '';
      if (category === 'all' || cats.includes(category)) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 10);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(15px)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 200);
      }
    });
  };

  // Init
  updateRecommendationUI();
})();
