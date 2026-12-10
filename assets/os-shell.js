/**
 * AAYUSH_ACHARYA_OS — Shared Ecosystem Topbar & Cmd+K Command Palette
 * Renders the unified OS node switcher (for subdomains) and glassmorphic
 * Spotlight-style launcher (Cmd/Ctrl+K) across aayush.com.au properties.
 */
(function () {
  if (window.__aayushOsShellLoaded) return;
  window.__aayushOsShellLoaded = true;

  const moduleName = (document.body && document.body.getAttribute('data-os-module')) || 'HUB';
  const isHub = moduleName === 'HUB';

  const NODES = [
    { id: 'HUB', label: 'Hub', title: 'AAYUSH_ACHARYA_OS', sub: 'Main portfolio & digital hub', url: 'https://aayush.com.au', group: 'OS Nodes' },
    { id: 'PROJECTS', label: 'Projects', title: 'IT Projects Portfolio', sub: 'M365, Entra ID, VLAN, DNS labs', url: 'https://projects.aayush.com.au', group: 'OS Nodes' },
    { id: 'KB', label: 'KB', title: 'IT Knowledge Base', sub: '153 L1/L2 troubleshooting articles', url: 'https://kb.aayush.com.au', group: 'OS Nodes' },
    { id: 'UNI', label: 'Uni', title: 'BCA Study Portal', sub: 'MUJ coursework 2026–2029', url: 'https://uni.aayush.com.au', group: 'OS Nodes' },
    { id: 'JOB_PREP', label: 'Job-Prep', title: 'IT Interview Prep', sub: 'Technical revision & commands', url: 'https://job-prep.aayush.com.au', group: 'OS Nodes' },
    { id: 'AWS', label: 'ACWS', title: 'Aayush Cloud and Web Services', sub: 'Sydney local business web studio', url: 'https://acws.com.au', group: 'OS Nodes' },
  ];

  const ITEMS = [
    ...NODES.map((n) => ({
      group: n.group,
      title: n.title,
      sub: `${n.url.replace('https://', '')} — ${n.sub}`,
      badge: n.label.toUpperCase(),
      action: () => window.open(n.url, n.id === moduleName ? '_self' : '_blank', 'noopener'),
    })),
    {
      group: 'Labs & Credentials',
      title: 'M365 Modern Workplace Lab',
      sub: 'Entra ID, Intune MDM, Exchange Online',
      badge: 'LAB',
      action: () => window.open('https://projects.aayush.com.au/m365-tenant.html', '_blank', 'noopener'),
    },
    {
      group: 'Labs & Credentials',
      title: 'Multi-VLAN 802.1Q Network Design',
      sub: 'Inter-VLAN routing & L3 switching',
      badge: 'LAB',
      action: () => window.open('https://projects.aayush.com.au/vlan-design.html', '_blank', 'noopener'),
    },
    {
      group: 'Labs & Credentials',
      title: 'Virtual AD & Site-to-Site VPN',
      sub: 'Azure VMs, GPOs, hybrid identity',
      badge: 'LAB',
      action: () => window.open('https://projects.aayush.com.au/virtual-ad-vpn.html', '_blank', 'noopener'),
    },
    {
      group: 'Labs & Credentials',
      title: 'Certifications & Skills Vault',
      sub: 'Microsoft & IT credentials on aayush.com.au',
      badge: 'CERTS',
      action: () => window.open('https://aayush.com.au/#skills', '_blank', 'noopener'),
    },
    {
      group: 'Quick Actions',
      title: 'Copy Email (aayush.acharya@outlook.com.au)',
      sub: 'Copy portfolio contact email to clipboard',
      badge: 'COPY',
      copy: 'aayush.acharya@outlook.com.au',
    },
    {
      group: 'Quick Actions',
      title: 'Copy Phone (0434 201 889)',
      sub: 'Copy Sydney mobile number to clipboard',
      badge: 'COPY',
      copy: '0434201889',
    },
    {
      group: 'Quick Actions',
      title: 'Open LinkedIn Profile',
      sub: 'linkedin.com/in/aayushacharya',
      badge: 'LINK',
      action: () => window.open('https://www.linkedin.com/in/aayushacharya/', '_blank', 'noopener'),
    },
    {
      group: 'Quick Actions',
      title: 'Open GitHub Profile',
      sub: 'github.com/hi-its-aayush',
      badge: 'LINK',
      action: () => window.open('https://github.com/hi-its-aayush', '_blank', 'noopener'),
    },
  ];

  // Inject self-contained OS Bar & Spotlight Palette styles
  const style = document.createElement('style');
  style.textContent = `
    .os-bar {
      position: relative;
      z-index: 1100;
      background: #0e0e0e;
      border-bottom: 1px solid #30363D;
      font-family: 'JetBrains Mono', monospace;
      color: #e5e2e1;
      font-size: 12px;
    }
    .os-bar-inner {
      max-width: 1440px;
      margin: 0 auto;
      padding: 8px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .os-bar-left {
      display: flex;
      align-items: center;
      gap: 10px;
      white-space: nowrap;
    }
    .os-brand-title {
      color: #22C55E;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .os-status {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #22C55E;
      font-size: 11px;
      border: 1px solid rgba(34, 197, 94, 0.35);
      background: rgba(34, 197, 94, 0.08);
      padding: 2px 8px;
      border-radius: 2px;
    }
    .os-status-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #22C55E;
      animation: os-pulse 2s infinite;
    }
    @keyframes os-pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    .os-nodes {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .os-node-link {
      color: #8B949E;
      text-decoration: none;
      padding: 3px 8px;
      border: 1px solid transparent;
      border-radius: 2px;
      transition: color 0.15s, border-color 0.15s, background 0.15s;
    }
    .os-node-link:hover {
      color: #e5e2e1;
      border-color: #30363D;
      background: #201f1f;
    }
    .os-node-link.active {
      color: #22C55E;
      border-color: rgba(34, 197, 94, 0.4);
      background: rgba(34, 197, 94, 0.08);
    }
    .os-cmd-trigger {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      color: #e5e2e1;
      background: #1c1b1b;
      border: 1px solid #30363D;
      padding: 4px 9px;
      border-radius: 2px;
      cursor: pointer;
      transition: border-color 0.15s, box-shadow 0.15s;
    }
    .os-cmd-trigger:hover {
      border-color: #22C55E;
      box-shadow: 0 0 12px rgba(34, 197, 94, 0.15);
    }
    .os-kbd {
      color: #22C55E;
      font-weight: 700;
    }

    /* Spotlight Command Palette */
    .os-pal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(8, 8, 8, 0.72);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      display: none;
      align-items: flex-start;
      justify-content: center;
      padding: 12vh 16px 16px;
      font-family: 'JetBrains Mono', monospace;
    }
    .os-pal-backdrop.open {
      display: flex;
    }
    .os-pal-modal {
      width: 100%;
      max-width: 620px;
      background: rgba(25, 25, 25, 0.94);
      border: 1px solid #30363D;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65), 0 0 24px rgba(34, 197, 94, 0.12);
      border-radius: 2px;
      overflow: hidden;
    }
    .os-pal-head {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 14px;
      border-bottom: 1px solid #30363D;
      background: #131313;
    }
    .os-pal-prompt {
      color: #22C55E;
      font-weight: 700;
      font-size: 13px;
    }
    .os-pal-input {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      color: #e5e2e1;
      font-family: 'JetBrains Mono', monospace;
      font-size: 14px;
    }
    .os-pal-input::placeholder {
      color: #8B949E;
    }
    .os-pal-esc {
      font-size: 11px;
      color: #8B949E;
      border: 1px solid #30363D;
      padding: 2px 6px;
      cursor: pointer;
    }
    .os-pal-list {
      max-height: 360px;
      overflow-y: auto;
      padding: 6px;
    }
    .os-pal-group {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: #8B949E;
      padding: 8px 10px 4px;
    }
    .os-pal-item {
      width: 100%;
      text-align: left;
      background: transparent;
      border: 1px solid transparent;
      padding: 9px 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      cursor: pointer;
      font-family: 'JetBrains Mono', monospace;
      color: #e5e2e1;
    }
    .os-pal-item:hover,
    .os-pal-item.selected {
      background: #201f1f;
      border-color: rgba(34, 197, 94, 0.45);
    }
    .os-pal-title {
      font-size: 13px;
      font-weight: 600;
      display: block;
    }
    .os-pal-sub {
      font-size: 11px;
      color: #8B949E;
      display: block;
      margin-top: 2px;
    }
    .os-pal-badge {
      font-size: 10px;
      color: #adc6ff;
      border: 1px solid #30363D;
      padding: 2px 7px;
      white-space: nowrap;
    }
    .os-pal-foot {
      padding: 8px 14px;
      border-top: 1px solid #30363D;
      background: #0e0e0e;
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      color: #8B949E;
    }
    .os-toast {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 10000;
      background: #131313;
      color: #22C55E;
      border: 1px solid #22C55E;
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px;
      padding: 8px 14px;
      box-shadow: 0 0 20px rgba(34, 197, 94, 0.18);
      display: none;
    }
    .os-toast.show {
      display: block;
    }
    @media (max-width: 720px) {
      .os-nodes { display: none; }
    }
  `;
  document.head.appendChild(style);

  // Inject Unified OS Topbar on subdomains (Hub uses its existing navbar + ⌘K button)
  if (!isHub) {
    const bar = document.createElement('div');
    bar.className = 'os-bar';
    bar.innerHTML = `
      <div class="os-bar-inner">
        <div class="os-bar-left">
          <a href="https://aayush.com.au" class="os-brand-title">AAYUSH_ACHARYA_OS // ${moduleName}</a>
          <span class="os-status"><span class="os-status-dot"></span>ONLINE</span>
        </div>
        <div class="os-nodes" aria-label="OS Ecosystem Nodes">
          ${NODES.map((n) => `<a href="${n.url}" class="os-node-link${n.id === moduleName ? ' active' : ''}">${n.label}</a>`).join('')}
        </div>
        <button type="button" class="os-cmd-trigger" id="osCmdOpen" aria-label="Open Command Palette">
          <span>Search / Jump</span>
          <span class="os-kbd">⌘K</span>
        </button>
      </div>
    `;
    document.body.insertBefore(bar, document.body.firstChild);
  } else {
    const nav = document.querySelector('header nav');
    if (nav) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'os-cmd-trigger';
      btn.id = 'osCmdOpen';
      btn.setAttribute('aria-label', 'Open Command Palette');
      btn.innerHTML = '<span>Jump</span><span class="os-kbd">⌘K</span>';
      nav.appendChild(btn);
    }
  }

  // Build Spotlight Command Palette modal
  const backdrop = document.createElement('div');
  backdrop.className = 'os-pal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', 'AAYUSH_ACHARYA_OS Command Palette');
  backdrop.innerHTML = `
    <div class="os-pal-modal">
      <div class="os-pal-head">
        <span class="os-pal-prompt">root@aayush:~$</span>
        <input type="text" class="os-pal-input" id="osPalInput" placeholder="Jump to subdomain, lab, cert, or copy contact..." autocomplete="off" />
        <span class="os-pal-esc" id="osPalEsc">ESC</span>
      </div>
      <div class="os-pal-list" id="osPalList"></div>
      <div class="os-pal-foot">
        <span>↑↓ navigate · ↵ open / copy</span>
        <span>AAYUSH_ACHARYA_OS</span>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const toast = document.createElement('div');
  toast.className = 'os-toast';
  toast.setAttribute('role', 'status');
  document.body.appendChild(toast);

  const input = document.getElementById('osPalInput');
  const listEl = document.getElementById('osPalList');
  const openBtn = document.getElementById('osCmdOpen');
  const escBtn = document.getElementById('osPalEsc');

  let filtered = ITEMS.slice();
  let selectedIdx = 0;

  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  };

  const runItem = (item) => {
    closePalette();
    if (item.copy) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(item.copy).then(() => showToast(`Copied: ${item.copy}`));
      } else {
        showToast(item.copy);
      }
      return;
    }
    if (item.action) item.action();
  };

  const renderList = () => {
    const q = (input.value || '').trim().toLowerCase();
    filtered = ITEMS.filter(
      (i) => i.title.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
    if (selectedIdx >= filtered.length) selectedIdx = 0;

    if (!filtered.length) {
      listEl.innerHTML = '<div class="os-pal-group">No matching OS nodes or actions</div>';
      return;
    }

    let lastGroup = '';
    listEl.innerHTML = filtered
      .map((item, idx) => {
        const groupHeader = item.group !== lastGroup ? `<div class="os-pal-group">${item.group}</div>` : '';
        lastGroup = item.group;
        return `${groupHeader}<button type="button" class="os-pal-item${idx === selectedIdx ? ' selected' : ''}" data-idx="${idx}">
          <span><span class="os-pal-title">${item.title}</span><span class="os-pal-sub">${item.sub}</span></span>
          <span class="os-pal-badge">${item.badge}</span>
        </button>`;
      })
      .join('');

    listEl.querySelectorAll('.os-pal-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-idx'));
        if (!Number.isNaN(idx) && filtered[idx]) runItem(filtered[idx]);
      });
    });
  };

  const openPalette = () => {
    backdrop.classList.add('open');
    input.value = '';
    selectedIdx = 0;
    renderList();
    setTimeout(() => input.focus(), 20);
  };

  const closePalette = () => {
    backdrop.classList.remove('open');
  };

  if (openBtn) openBtn.addEventListener('click', openPalette);
  if (escBtn) escBtn.addEventListener('click', closePalette);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closePalette();
  });

  input.addEventListener('input', () => {
    selectedIdx = 0;
    renderList();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.classList.contains('open')) closePalette();
      else openPalette();
      return;
    }
    if (!backdrop.classList.contains('open')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closePalette();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length) {
        selectedIdx = (selectedIdx + 1) % filtered.length;
        renderList();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length) {
        selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
        renderList();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[selectedIdx]) runItem(filtered[selectedIdx]);
    }
  });
})();
