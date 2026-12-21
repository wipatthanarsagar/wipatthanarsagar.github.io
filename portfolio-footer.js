(() => {
  'use strict';

  const LOGO_URL = 'https://wipatthanarsagar.github.io/wipatthanarsagarlogo1.webp';

  const QUICK_DOCS = [
    {
      title: 'ဝိပဿနာစကား စာမူ',
      sub: 'ဖတ်ရှုရန်',
      url: 'paper.html'
    },
    {
      title: 'ပဋိသမ္ဘိဒါမဂ် မြန်မာပြန်',
      sub: 'ဖတ်ရှုရန်',
      url: 'pati.html'
    }
  ];

  const HUB_CONFIG = {
    headerTitle: 'ဝိပဿနာစကား',
    headerSub: 'wipatthanarsagar · 9 Channels',
    headerLogo: LOGO_URL,
    soloChannels: [
      {
        key: 'tiktok-account',
        brand: 'TIKTOK',
        role: 'အကောင့်',
        color: '#1C1E26',
        icon: 'tiktok',
        url: 'https://www.tiktok.com/@wipatthanarsagar?_r=1&_t=ZS-99oVGrDu648',
        qrWebp: 'tiktok.webp'
      },
      {
        key: 'youtube-channel',
        brand: 'YOUTUBE',
        role: 'ချန်နယ်',
        color: '#FF0033',
        icon: 'youtube',
        url: 'https://youtube.com/@wipatthanarsagar?si=Owclg8kcN0oYGdr7',
        qrWebp: 'youtube.webp'
      }
    ],
    groups: [
      {
        brand: 'TELEGRAM',
        color: '#0088CC',
        icon: 'telegram',
        items: [
          { key: 'telegram-channel', title: 'ချန်နယ်', url: 'https://t.me/wipatthanarsagar', qrWebp: 'telegram-channel.webp' },
          { key: 'telegram-group', title: 'အဖွဲ့', url: 'https://t.me/wipatthanarsagarcommunity', qrWebp: 'telegram-group.webp' },
          { key: 'telegram-account', title: 'အကောင့်', url: 'https://t.me/PINNYARWARA', qrWebp: 'telegram-account.webp' }
        ]
      },
      {
        brand: 'VIBER',
        color: '#7360F2',
        icon: 'viber',
        items: [
          { key: 'viber-channel', title: 'ချန်နယ်', url: 'https://invite.viber.com/?g2=AQA7PqGPA548LlTqfmPfwzlOOhgOMTw%2BE76FfEJOz7%2B4BS%2Bj%2F9B4OtYtk0mIDYok', qrWebp: 'viber-channel.webp' },
          { key: 'viber-group', title: 'အဖွဲ့', url: 'https://invite.viber.com/?g2=AQApd3XSF9rL8lUBCh1acjSKoxJ7R3gBPle%2FU8E6RNfLO0Wj99LapV7dVI3nOnwt', qrWebp: 'viber-group.webp' }
        ]
      },
      {
        brand: 'FACEBOOK',
        color: '#1877F2',
        icon: 'facebook',
        items: [
          { key: 'facebook-page', title: 'ဖေ့ဘွတ် ပေ့', url: 'https://www.facebook.com/share/1GGdiTWtre/', qrWebp: 'facebook-page.webp' },
          { key: 'facebook-account', title: 'ဖေ့ဘွတ် အကောင့်', url: 'https://www.facebook.com/share/16rVjC1mpj/', qrWebp: 'facebook-account.webp' }
        ]
      }
    ],
    websites: [
      { key: 'primary-website', label: 'PRIMARY WEBSITE', value: 'wipatthanarsagar.github.io', url: 'https://wipatthanarsagar.github.io', logoWebp: LOGO_URL },
      { key: 'mirror-website', label: 'MIRROR WEBSITE', value: 'hokehmanakyoeshi.github.io', url: 'https://hokehmanakyoeshi.github.io', logoWebp: 'hoke-logo-webp.webp' }
    ],
    contacts: [
      { key: 'phone', label: 'PHONE NUMBER', value: '၀၉ ၈၈၄ ၆၆၄ ၆၄၇ · 09 884 664 647', copyValue: '09884664647', icon: '☎' },
      { key: 'email', label: 'EMAIL ADDRESS', value: 'wipatthanarsagar@gmail.com', copyValue: 'wipatthanarsagar@gmail.com', icon: '@' }
    ]
  };

  function iconSvg(type) {
    if (type === 'tiktok') {
      return '<svg width="14" height="14" viewBox="0 0 16 16" fill="#fff"><path d="M9.6 1.5h2c.2 1.2 1.1 2.1 2.3 2.3v2c-1 0-1.9-.3-2.5-.9v3.8c0 2-1.6 3.5-3.6 3.5S4.2 10.6 4.2 8.6c0-1.9 1.5-3.4 3.4-3.5v2c-.8.1-1.4.7-1.4 1.5 0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5V1.5z"/></svg>';
    }
    if (type === 'youtube') {
      return '<svg width="14" height="14" viewBox="0 0 16 16" fill="#fff"><polygon points="6,4.5 12,8 6,11.5"/></svg>';
    }
    if (type === 'telegram') {
      return '<svg width="14" height="14" viewBox="0 0 16 16" fill="#fff"><path d="M13.8 2.4L2.2 6.9c-.7.3-.7 1 0 1.3l2.8.9 1.1 3.4c.2.6.9.8 1.4.3l1.6-1.6 2.9 2.1c.6.4 1.3 0 1.5-.7L15.2 3.3c.1-.7-.6-1.2-1.4-.9z"/></svg>';
    }
    if (type === 'viber') {
      return '<svg width="14" height="14" viewBox="0 0 16 16" fill="#fff"><path d="M4.6 2.4C3.5 2.4 2.6 3.3 2.6 4.4c0 5.3 3.7 9 9 9 1.1 0 2-.9 2-2V9.7c0-.5-.4-.9-.9-.9l-1.9-.4c-.4-.1-.8.1-1 .5l-.5 1c-1.4-.6-2.6-1.8-3.2-3.2l1-.5c.4-.2.6-.6.5-1l-.4-1.9c-.1-.5-.5-.9-.9-.9H4.6z"/></svg>';
    }
    return '<svg width="14" height="14" viewBox="0 0 16 16" fill="#fff"><path d="M9.4 14V8.4h1.9l.3-2.2H9.4V4.8c0-.7.2-1.2 1.2-1.2h1.2V1.6c-.2 0-.9-.1-1.7-.1-1.7 0-2.9 1-2.9 3v1.7H5.3v2.2h2V14h2.1z"/></svg>';
  }

  function renderQrThumb(item) {
    if (item.qrWebp) {
      return `<img src="${item.qrWebp}" alt="${item.title || item.brand} QR">`;
    }
    return '<span class="hub-qr-placeholder">QR</span>';
  }

  function buildPortfolioFooter() {
    const root = document.getElementById('portfolioFooterRoot');
    if (!root) return;

    const docsHtml = QUICK_DOCS.map((doc) => `
      <article class="hub-card">
        <div class="hub-brand-row">
          <span class="hub-brand-badge" style="background:#C49102;color:#000;font-weight:700;">📖</span>
          <div>
            <div class="hub-brand-name">${doc.title}</div>
            <div class="hub-brand-role">${doc.sub}</div>
          </div>
        </div>
        <div class="hub-actions">
          <a href="${doc.url}" class="hub-open-btn">ဖတ်ရှုရန်</a>
        </div>
      </article>
    `).join('');

    const soloHtml = HUB_CONFIG.soloChannels.map((ch) => `
      <article class="hub-card">
        <div class="hub-brand-row">
          <span class="hub-brand-badge" style="background:${ch.color}">${iconSvg(ch.icon)}</span>
          <div>
            <div class="hub-brand-name">${ch.brand}</div>
            <div class="hub-brand-role">${ch.role}</div>
          </div>
        </div>
        <div class="hub-actions">
          <button type="button" class="hub-qr-btn" data-qr-key="${ch.key}" aria-label="${ch.brand} QR">
            ${renderQrThumb(ch)}
          </button>
          <a href="${ch.url}" target="_blank" rel="noopener noreferrer" class="hub-open-btn">ဖွင့်ရန်</a>
        </div>
      </article>
    `).join('');

    const groupsHtml = HUB_CONFIG.groups.map((grp) => {
      const countClass = grp.items.length === 3 ? 'hub-group-items hub-group-items--3' : 'hub-group-items';
      const itemsHtml = grp.items.map((item) => `
        <div class="hub-sub-card">
          <span class="hub-sub-title">${item.title}</span>
          <div class="hub-actions">
            <button type="button" class="hub-qr-btn" data-qr-key="${item.key}" aria-label="${grp.brand} ${item.title} QR">
              ${renderQrThumb(item)}
            </button>
            <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="hub-open-btn">ဖွင့်ရန်</a>
          </div>
        </div>
      `).join('');
      return `
        <section class="hub-group">
          <div class="hub-group-head">
            <div class="hub-brand-row">
              <span class="hub-brand-badge" style="background:${grp.color}">${iconSvg(grp.icon)}</span>
              <span class="hub-brand-name">${grp.brand}</span>
            </div>
            <span class="hub-group-count">${grp.items.length} LINKS</span>
          </div>
          <div class="${countClass}">${itemsHtml}</div>
        </section>
      `;
    }).join('');

    const webHtml = HUB_CONFIG.websites.map((site) => {
      const iconHtml = site.logoWebp
        ? `<img class="hub-meta-icon" src="${site.logoWebp}" alt="${site.label}">`
        : `<span class="hub-meta-icon">W</span>`;
      return `
        <div class="hub-meta-card">
          <div class="hub-meta-left">
            ${iconHtml}
            <div class="hub-meta-text">
              <div class="hub-meta-label">${site.label}</div>
              <div class="hub-meta-value">${site.value}</div>
            </div>
          </div>
          <a href="${site.url}" target="_blank" rel="noopener noreferrer" class="hub-open-btn">ဖွင့်ရန်</a>
        </div>
      `;
    }).join('');

    const contactHtml = HUB_CONFIG.contacts.map((c) => `
      <div class="hub-meta-card">
        <div class="hub-meta-left">
          <span class="hub-meta-icon">${c.icon}</span>
          <div class="hub-meta-text">
            <div class="hub-meta-label">${c.label}</div>
            <div class="hub-meta-value">${c.value}</div>
          </div>
        </div>
        <button type="button" class="hub-copy-btn" data-copy-value="${c.copyValue}" data-copy-label="${c.label}">ကူးယူ</button>
      </div>
    `).join('');

    root.innerHTML = `
      <h2 class="section-title">ထပ်ကြည့်ရန်</h2>
      <div class="hub-grid-2">${docsHtml}</div>
      <div class="hub-header" style="margin-top: 24px;">
        <img class="hub-header-logo" src="${HUB_CONFIG.headerLogo}" alt="${HUB_CONFIG.headerTitle}">
        <div>
          <h2 class="hub-header-title">${HUB_CONFIG.headerTitle}</h2>
          <p class="hub-header-sub">${HUB_CONFIG.headerSub}</p>
        </div>
      </div>
      <div class="hub-grid-2">${soloHtml}</div>
      ${groupsHtml}
      <div class="hub-meta-grid">${webHtml}${contactHtml}</div>
      <p class="hub-footer-note">ဝိပဿနာစကား · Direct &amp; Channel Directory</p>
    `;

    if (!document.getElementById('qrModal')) {
      const modalWrap = document.createElement('div');
      modalWrap.innerHTML = `
        <div id="qrModal" class="qr-modal" hidden role="dialog" aria-modal="true" aria-labelledby="qrModalTitle">
          <div class="qr-modal-backdrop" data-qr-close="true"></div>
          <div class="qr-modal-card">
            <div class="qr-modal-head">
              <div>
                <h3 id="qrModalTitle" class="qr-modal-title">QR Code</h3>
                <p id="qrModalSub" class="qr-modal-sub"></p>
              </div>
              <button type="button" class="qr-modal-close" data-qr-close="true" aria-label="ပိတ်ရန်">✕</button>
            </div>
            <div class="qr-modal-stage">
              <img id="qrModalImg" src="" alt="QR Code">
              <p id="qrModalFallback" class="qr-modal-fallback" hidden>QR .webp ဖိုင်မထည့်ရသေးပါ (portfolio-footer.js ထဲ ထည့်ပါ)</p>
            </div>
            <div class="qr-modal-actions">
              <a id="qrModalOpenLink" href="#" target="_blank" rel="noopener noreferrer" class="qr-btn-primary">လင့်ခ်ဖွင့်ရန်</a>
              <button type="button" id="qrModalCopyLink" class="qr-btn-secondary">လင့်ခ်ကူးယူ</button>
            </div>
          </div>
        </div>
        <div id="hubToast" class="hub-toast" role="status" aria-live="polite" hidden></div>
      `;
      document.body.appendChild(modalWrap);
    }

    const itemMap = new Map();
    HUB_CONFIG.soloChannels.forEach((ch) => itemMap.set(ch.key, { title: `${ch.brand} · ${ch.role}`, url: ch.url, qrWebp: ch.qrWebp }));
    HUB_CONFIG.groups.forEach((grp) => {
      grp.items.forEach((item) => itemMap.set(item.key, { title: `${grp.brand} · ${item.title}`, url: item.url, qrWebp: item.qrWebp }));
    });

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

    function showToast(msg) {
      if (!toast) return;
      toast.textContent = msg;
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

    root.addEventListener('click', (e) => {
      const qrBtn = e.target.closest('[data-qr-key]');
      if (qrBtn) {
        const entry = itemMap.get(qrBtn.getAttribute('data-qr-key'));
        if (!entry || !modal) return;
        activeUrl = entry.url;
        modalTitle.textContent = entry.title;
        modalSub.textContent = entry.url;
        modalOpenLink.href = entry.url;
        if (entry.qrWebp) {
          modalImg.src = entry.qrWebp;
          modalImg.hidden = false;
          modalFallback.hidden = true;
        } else {
          modalImg.removeAttribute('src');
          modalImg.hidden = true;
          modalFallback.hidden = false;
        }
        modal.hidden = false;
        return;
      }
      const copyBtn = e.target.closest('[data-copy-value]');
      if (copyBtn) {
        copyText(copyBtn.getAttribute('data-copy-value'), copyBtn.getAttribute('data-copy-label') || 'အချက်အလက်');
      }
    });

    modal.addEventListener('click', (e) => {
      if (e.target.closest('[data-qr-close="true"]')) modal.hidden = true;
    });
    modalCopyLink.addEventListener('click', () => copyText(activeUrl, 'လင့်ခ်'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) modal.hidden = true;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildPortfolioFooter);
  } else {
    buildPortfolioFooter();
  }
})();
