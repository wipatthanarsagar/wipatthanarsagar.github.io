(() => {
  'use strict';

  const HUB_CONFIG = {
    channels: {
      'tiktok-account': {
        label: 'TikTok · အကောင့်',
        url: 'https://www.tiktok.com/@wipatthanarsagar?_r=1&_t=ZS-99oVGrDu648',
        qrWebp: ''
      },
      'youtube-channel': {
        label: 'YouTube · ချန်နယ်',
        url: 'https://youtube.com/@wipatthanarsagar?si=Owclg8kcN0oYGdr7',
        qrWebp: ''
      },
      'telegram-channel': {
        label: 'Telegram · ချန်နယ်',
        url: 'https://t.me/wipatthanarsagar',
        qrWebp: ''
      },
      'telegram-group': {
        label: 'Telegram · အဖွဲ့',
        url: 'https://t.me/wipatthanarsagarcommunity',
        qrWebp: ''
      },
      'telegram-account': {
        label: 'Telegram · အကောင့်',
        url: 'https://t.me/PhyoKyawHtat',
        qrWebp: ''
      },
      'viber-channel': {
        label: 'Viber · ချန်နယ်',
        url: 'https://invite.viber.com/?g2=AQA7PqGPA548LlTqfmPfwzlOOhgOMTw%2BE76FfEJOz7%2B4BS%2Bj%2F9B4OtYtk0mIDYok',
        qrWebp: ''
      },
      'viber-group': {
        label: 'Viber · အဖွဲ့',
        url: 'https://invite.viber.com/?g2=AQApd3XSF9rL8lUBCh1acjSKoxJ7R3gBPle%2FU8E6RNfLO0Wj99LapV7dVI3nOnwt',
        qrWebp: ''
      },
      'facebook-page': {
        label: 'Facebook · ပေ့',
        url: 'https://www.facebook.com/share/1GGdiTWtre/',
        qrWebp: ''
      },
      'facebook-account': {
        label: 'Facebook · အကောင့်',
        url: 'https://www.facebook.com/share/16rVjC1mpj/',
        qrWebp: ''
      }
    },
    websites: {
      'primary-website': {
        label: 'Primary Website',
        url: 'https://wipatthanarsagar.github.io',
        logoWebp: 'https://wipatthanarsagar.github.io/wipatthanarsagarlogo1.webp'
      },
      'mirror-website': {
        label: 'Mirror Website',
        url: 'https://hokehmanakyoeshi.github.io',
        logoWebp: ''
      }
    },
    contacts: {
      phone: { label: 'ဖုန်းနံပါတ်', value: '09884664647' },
      email: { label: 'အီးမေးလ်', value: 'wipatthanarsagar@gmail.com' }
    }
  };

  const hubSection = document.querySelector('.footer-hub');
  const svg = document.getElementById('directoryHubSvg');
  const modal = document.getElementById('qrModal');
  const modalTitle = document.getElementById('qrModalTitle');
  const modalSub = document.getElementById('qrModalSub');
  const modalImg = document.getElementById('qrModalImg');
  const modalFallback = document.getElementById('qrModalFallback');
  const modalOpenLink = document.getElementById('qrModalOpenLink');
  const modalCopyLink = document.getElementById('qrModalCopyLink');
  const toast = document.getElementById('hubToast');

  let toastTimer = null;
  let activeUrl = '';

  function syncHubTheme() {
    if (!hubSection) return;
    const body = document.body;
    if (body.classList.contains('dark-mode')) {
      hubSection.dataset.theme = 'dark';
    } else if (body.classList.contains('reading-mode')) {
      hubSection.dataset.theme = 'reading';
    } else {
      hubSection.dataset.theme = 'light';
    }
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2000);
  }

  async function copyText(text, label) {
    if (!text) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(`${label} ကူးယူပြီးပါပြီ`);
    } catch {
      showToast('ကူးယူ၍ မရပါ');
    }
  }

  function applyMediaConfig() {
    if (!svg) return;

    svg.querySelectorAll('image[data-qr-img]').forEach((imgEl) => {
      const key = imgEl.getAttribute('data-qr-img');
      const src = HUB_CONFIG.channels[key]?.qrWebp || '';
      if (src) {
        imgEl.setAttribute('href', src);
        imgEl.setAttributeNS('http://www.w3.org/1999/xlink', 'href', src);
      }
    });

    svg.querySelectorAll('image[data-logo-img]').forEach((imgEl) => {
      const key = imgEl.getAttribute('data-logo-img');
      const src = HUB_CONFIG.websites[key]?.logoWebp || '';
      const fallbackText = svg.querySelector(`[data-logo-fallback="${key}"]`);
      if (src) {
        imgEl.setAttribute('href', src);
        imgEl.setAttributeNS('http://www.w3.org/1999/xlink', 'href', src);
        if (fallbackText) fallbackText.style.display = 'none';
      }
    });
  }

  function openQrModal(key) {
    const ch = HUB_CONFIG.channels[key];
    if (!ch || !modal) return;

    activeUrl = ch.url;
    modalTitle.textContent = ch.label;
    modalSub.textContent = ch.url;
    modalOpenLink.href = ch.url;

    if (ch.qrWebp) {
      modalImg.src = ch.qrWebp;
      modalImg.alt = `${ch.label} QR Code`;
      modalImg.hidden = false;
      modalFallback.hidden = true;
    } else {
      modalImg.removeAttribute('src');
      modalImg.hidden = true;
      modalFallback.hidden = false;
    }

    modal.hidden = false;
  }

  function closeQrModal() {
    if (!modal) return;
    modal.hidden = true;
  }

  function openLinkByKey(key) {
    const target = HUB_CONFIG.channels[key] || HUB_CONFIG.websites[key];
    if (!target || !target.url) return;
    window.open(target.url, '_blank', 'noopener,noreferrer');
  }

  function handleSvgActivation(target) {
    const qrHit = target.closest('.hub-qr-hit');
    if (qrHit) {
      openQrModal(qrHit.getAttribute('data-qr-key'));
      return;
    }

    const openHit = target.closest('.hub-open-hit');
    if (openHit) {
      openLinkByKey(openHit.getAttribute('data-link-key'));
      return;
    }

    const copyHit = target.closest('.hub-copy-hit');
    if (copyHit) {
      const key = copyHit.getAttribute('data-copy-key');
      const item = HUB_CONFIG.contacts[key];
      if (item) copyText(item.value, item.label);
    }
  }

  if (svg) {
    svg.addEventListener('click', (e) => handleSvgActivation(e.target));
    svg.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleSvgActivation(e.target);
      }
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target.closest('[data-qr-close="true"]')) {
        closeQrModal();
      }
    });
  }

  if (modalCopyLink) {
    modalCopyLink.addEventListener('click', () => copyText(activeUrl, 'လင့်ခ်'));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeQrModal();
    }
  });

  // Tap feedback for HTML & SVG action triggers
  document.addEventListener('pointerdown', (e) => {
    const el = e.target.closest('button, a, .hub-qr-hit, .hub-open-hit, .hub-copy-hit');
    if (el) el.classList.add('is-pressed');
  }, { passive: true });

  ['pointerup', 'pointercancel', 'pointerleave'].forEach((evt) => {
    document.addEventListener(evt, (e) => {
      const el = e.target.closest('button, a, .hub-qr-hit, .hub-open-hit, .hub-copy-hit');
      if (el) el.classList.remove('is-pressed');
    }, { passive: true });
  });

  // Watch darkmode.js class changes on <body>
  const themeObserver = new MutationObserver(syncHubTheme);
  themeObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

  syncHubTheme();
  applyMediaConfig();
})();
