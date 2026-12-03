/* ==========================================================================
       4. TOASTS, MODALS & HASH ROUTER
       ========================================================================== */
    function showToast(message, type = 'info') {
      const root = document.getElementById('toast-root');
      if (!root) return;
      const toast = document.createElement('div');
      toast.className = 'toast ' + type;
      toast.innerHTML = `<span>${escapeHTML(message)}</span><button type="button" class="btn-ghost btn-sm" style="padding:2px 6px;" data-action="dismiss-toast">${Icons.close}</button>`;
      root.appendChild(toast);
      setTimeout(() => { if (toast.parentNode) toast.remove(); }, 4000);
    }

    function openModal(html) {
      const root = document.getElementById('modal-root');
      if (!root) return;
      root.innerHTML = `<div class="modal-backdrop" data-action="backdrop-close"><div class="modal-box" role="dialog" aria-modal="true">${html}</div></div>`;
    }

    function closeModal() {
      const root = document.getElementById('modal-root');
      if (root) root.innerHTML = '';
    }

    function navigate(hash) {
      if (!hash.startsWith('#')) hash = '#' + hash;
      State.mobileMenuOpen = false;
      if (window.location.hash === hash) {
        renderApp();
      } else {
        window.location.hash = hash;
      }
    }

    function parseRoute() {
      const raw = (window.location.hash || '#home').replace(/^#/, '');
      const parts = raw.split('?');
      const path = parts[0] || 'home';
      const segments = path.split('/').filter(Boolean);
      const params = {};
      if (parts[1]) {
        new URLSearchParams(parts[1]).forEach((v, k) => { params[k] = v; });
      }
      return { path, segments, params };
    }
