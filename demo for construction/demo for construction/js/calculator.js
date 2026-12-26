/* ==========================================================================
   J&R LAM CONSTRUCTION — ACORN FINANCE CALCULATOR
   "Check your rate without affecting your credit score."
   ========================================================================== */

(function () {
  const loanSlider = document.getElementById('finance-slider');
  const loanDisplay = document.getElementById('finance-amount-display');
  const monthlyDisplay = document.getElementById('finance-monthly-display');
  const totalDisplay = document.getElementById('finance-total-display');
  const termBadge = document.getElementById('finance-term-badge');

  if (!loanSlider || !monthlyDisplay) return;

  let currentAmount = 65000;
  let currentTermMonths = 60; // 5 years default
  let currentAPR = 0.0799; // 7.99% typical Acorn home improvement rate

  function calculatePayment() {
    const P = currentAmount;
    const r = currentAPR / 12;
    const n = currentTermMonths;

    let monthly = 0;
    if (r === 0) {
      monthly = P / n;
    } else {
      monthly = (P * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
    }

    const total = monthly * n;

    if (loanDisplay) {
      loanDisplay.textContent = `$${currentAmount.toLocaleString()}`;
    }
    if (monthlyDisplay) {
      monthlyDisplay.textContent = `$${Math.round(monthly).toLocaleString()}`;
    }
    if (totalDisplay) {
      totalDisplay.textContent = `$${Math.round(total).toLocaleString()}`;
    }
    if (termBadge) {
      termBadge.textContent = `${currentTermMonths} MONTHS @ ${(currentAPR * 100).toFixed(2)}% APR*`;
    }
  }

  // Slider change
  loanSlider.addEventListener('input', (e) => {
    currentAmount = parseInt(e.target.value, 10);
    calculatePayment();
  });

  // Term selection
  window.setFinanceTerm = function (months, apr) {
    currentTermMonths = months;
    if (apr !== undefined) currentAPR = apr;

    document.querySelectorAll('.term-btn').forEach((btn) => {
      btn.classList.remove('bg-amber-500', 'text-black', 'font-bold');
      btn.classList.add('bg-white/5', 'text-slate-300');
    });

    const activeBtn = document.getElementById(`term-${months}`);
    if (activeBtn) {
      activeBtn.classList.add('bg-amber-500', 'text-black', 'font-bold');
      activeBtn.classList.remove('bg-white/5', 'text-slate-300');
    }

    calculatePayment();
  };

  // Init
  calculatePayment();
})();
