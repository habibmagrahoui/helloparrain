(function () {
  'use strict';

  const CODES = [
    'HW-45-CLQJ',
    'HW-91-MCMG',
    'HW-11-LIDA',
    'HW-95-NYRZ',
    'HW-41-TPRB',
    'HW-22-YEKS',
    'HW-79-ZVDI',
    'HW-24-JESJ',
    'HW-98-MGET',
    'HW-59-LLVU'
  ];

  function showToast(title, desc) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    const tEl = document.getElementById('toast-title');
    const dEl = document.getElementById('toast-desc');
    if (tEl) tEl.textContent = title;
    if (dEl) dEl.textContent = desc;
    toast.classList.remove('translate-y-28', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
    window.clearTimeout(window.__hpToastTimer);
    window.__hpToastTimer = window.setTimeout(() => {
      toast.classList.add('translate-y-28', 'opacity-0');
      toast.classList.remove('translate-y-0', 'opacity-100');
    }, 3500);
  }

  function fallbackCopy(code) {
    const el = document.createElement('textarea');
    el.value = code;
    el.setAttribute('readonly', '');
    el.style.position = 'absolute';
    el.style.left = '-9999px';
    document.body.appendChild(el);
    el.select();
    try {
      document.execCommand('copy');
      showToast('Code ' + code + ' copié !', 'Collez-le dans l’application Hello Watt.');
    } catch (e) {
      showToast('Code : ' + code, 'Sélectionnez et copiez ce code manuellement.');
    }
    document.body.removeChild(el);
  }

  window.copyCode = function (code) {
    if (!code) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(() => {
        showToast('Code ' + code + ' copié !', 'Collez-le lors de votre inscription Hello Watt.');
      }).catch(() => fallbackCopy(code));
    } else {
      fallbackCopy(code);
    }
  };

  window.pickRandomCode = function () {
    const idx = Math.floor(Math.random() * CODES.length);
    const chosen = CODES[idx];
    const display = document.getElementById('featured-code-value');
    const copyBtn = document.getElementById('featured-code-btn');
    if (display) display.textContent = chosen;
    if (copyBtn) copyBtn.setAttribute('data-code', chosen);
    showToast('Code sélectionné : ' + chosen, 'Cliquez sur Copier pour l’utiliser.');
    return chosen;
  };

  window.copyFeaturedCode = function () {
    const copyBtn = document.getElementById('featured-code-btn');
    const display = document.getElementById('featured-code-value');
    const code = (copyBtn && copyBtn.getAttribute('data-code')) || (display && display.textContent.trim()) || CODES[0];
    window.copyCode(code);
  };

  function initFeaturedRotation() {
    const display = document.getElementById('featured-code-value');
    const copyBtn = document.getElementById('featured-code-btn');
    if (!display || !copyBtn) return;
    const idx = Math.floor(Math.random() * CODES.length);
    const chosen = CODES[idx];
    display.textContent = chosen;
    copyBtn.setAttribute('data-code', chosen);
  }

  function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (btn && menu) {
      btn.addEventListener('click', () => {
        const isHidden = menu.classList.toggle('hidden');
        btn.setAttribute('aria-expanded', String(!isHidden));
      });
    }
  }

  function initSimulator() {
    const surf = document.getElementById('sim-surf');
    const heat = document.getElementById('sim-heating');
    const type = document.getElementById('sim-offer');
    if (!surf) return;

    function update() {
      const m2 = parseInt(surf.value, 10) || 80;
      const surfVal = document.getElementById('sim-surf-val');
      if (surfVal) surfVal.textContent = m2 + ' m²';

      const factor = heat && heat.value === 'elec' ? 1.0 : heat && heat.value === 'gaz' ? 0.85 : 0.7;
      const annualBill = Math.round((450 + m2 * 14) * factor);
      const lowSaving = Math.round(annualBill * 0.08);
      const highSaving = Math.round(annualBill * 0.18);

      let referralBonus = 1;
      let referralLabel = '1 € (appli + Linky)';
      if (type && type.value === 'contrat') {
        referralBonus = 10;
        referralLabel = '10 € (contrat élec/gaz via Hello Watt)';
      } else if (type && type.value === 'pac') {
        referralBonus = 200;
        referralLabel = '200 € de remise devis (pompe à chaleur)';
      } else if (type && type.value === 'solaire') {
        referralBonus = 200;
        referralLabel = '200 € de remise devis (panneaux solaires, offre filleul)';
      }

      const billEl = document.getElementById('sim-bill');
      const rangeEl = document.getElementById('sim-saving-range');
      const bonusEl = document.getElementById('sim-bonus');
      const totalEl = document.getElementById('sim-res');

      if (billEl) billEl.textContent = annualBill.toLocaleString('fr-FR') + ' € / an';
      if (rangeEl) rangeEl.textContent = lowSaving + ' € à ' + highSaving + ' € / an';
      if (bonusEl) bonusEl.textContent = referralLabel;
      if (totalEl) totalEl.textContent = (lowSaving + referralBonus) + ' € à ' + (highSaving + referralBonus) + ' €';
    }

    surf.addEventListener('input', update);
    if (heat) heat.addEventListener('change', update);
    if (type) type.addEventListener('change', update);
    update();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initFeaturedRotation();
    initSimulator();
    window.HELLO_WATT_CODES = CODES.slice();
  });
})();
