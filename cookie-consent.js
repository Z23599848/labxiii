(function() {
  const CONSENT_KEY = 'labxiii_cookie_consent';
  const CONSENT_VERSION = '1.0';
  const EXPIRY_DAYS = 180;

  function injectStyles() {
    if (document.getElementById('labxiii-cookie-styles')) return;
    const style = document.createElement('style');
    style.id = 'labxiii-cookie-styles';
    style.textContent = 
      #labxiii-cookie-banner, #labxiii-cookie-modal, #labxiii-cookie-badge {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        -webkit-font-smoothing: antialiased;
        box-sizing: border-box;
      }
      #labxiii-cookie-banner *, #labxiii-cookie-modal *, #labxiii-cookie-badge * {
        box-sizing: border-box;
      }
      .lx-banner-wrap {
        position: fixed;
        bottom: 16px;
        left: 16px;
        right: 16px;
        z-index: 999999;
        max-width: 580px;
        margin-left: auto;
      }
      .lx-banner-card {
        background: rgba(12, 14, 20, 0.97);
        backdrop-filter: blur(24px);
        -webkit-backdrop-filter: blur(24px);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 18px;
        padding: 20px;
        color: #e2e8f0;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.75);
      }
      .lx-badge {
        font-family: monospace;
        font-size: 10px;
        padding: 2px 8px;
        border-radius: 9999px;
        background: rgba(6, 78, 59, 0.7);
        border: 1px solid rgba(16, 185, 129, 0.4);
        color: #34d399;
        text-transform: uppercase;
        font-weight: 600;
      }
      .lx-btn {
        padding: 10px 16px;
        font-size: 13px;
        font-weight: 600;
        border-radius: 12px;
        cursor: pointer;
        transition: all 0.2s ease;
        border: 1px solid transparent;
        text-align: center;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .lx-btn-primary {
        background: #10a37f;
        color: #ffffff;
        box-shadow: 0 4px 14px rgba(16, 163, 127, 0.35);
      }
      .lx-btn-primary:hover {
        background: #0e8c6c;
      }
      .lx-btn-secondary {
        background: rgba(255, 255, 255, 0.06);
        color: #cbd5e1;
        border-color: rgba(255, 255, 255, 0.12);
      }
      .lx-btn-secondary:hover {
        background: rgba(255, 255, 255, 0.12);
        color: #ffffff;
      }
      .lx-btn-reject {
        background: #181920;
        color: #e2e8f0;
        border-color: rgba(255, 255, 255, 0.18);
      }
      .lx-btn-reject:hover {
        background: #232530;
        border-color: rgba(255, 255, 255, 0.3);
      }
      .lx-modal-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.85);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        z-index: 1000000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
      }
      .lx-modal-card {
        background: #0e1017;
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 20px;
        max-width: 600px;
        width: 100%;
        padding: 24px;
        color: #e2e8f0;
        box-shadow: 0 25px 60px rgba(0,0,0,0.85);
      }
      .lx-category-row {
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 14px;
        padding: 14px 16px;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 12px;
      }
      .lx-toggle-switch {
        position: relative;
        display: inline-block;
        width: 44px;
        height: 24px;
        flex-shrink: 0;
        margin-top: 2px;
      }
      .lx-toggle-switch input {
        opacity: 0;
        width: 0;
        height: 0;
      }
      .lx-slider {
        position: absolute;
        cursor: pointer;
        top: 0; left: 0; right: 0; bottom: 0;
        background-color: #334155;
        transition: .3s;
        border-radius: 24px;
      }
      .lx-slider:before {
        position: absolute;
        content: "";
        height: 18px;
        width: 18px;
        left: 3px;
        bottom: 3px;
        background-color: white;
        transition: .3s;
        border-radius: 50%;
      }
      input:checked + .lx-slider {
        background-color: #10a37f;
      }
      input:checked + .lx-slider:before {
        transform: translateX(20px);
      }
      input:disabled + .lx-slider {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .lx-floating-badge {
        position: fixed;
        bottom: 16px;
        left: 16px;
        z-index: 99998;
        background: rgba(15, 17, 23, 0.92);
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 9999px;
        padding: 8px 14px;
        color: #94a3b8;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.5);
        font-size: 12px;
        font-weight: 500;
        backdrop-filter: blur(12px);
        transition: all 0.2s ease;
      }
      .lx-floating-badge:hover {
        background: #1e2230;
        color: #ffffff;
        border-color: rgba(255, 255, 255, 0.3);
      }
    ;
    document.head.appendChild(style);
  }

  function getConsent() {
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (data && data.version === CONSENT_VERSION && data.expiresAt > Date.now()) {
        return data;
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  function saveConsent(preferences) {
    const data = {
      version: CONSENT_VERSION,
      timestamp: new Date().toISOString(),
      expiresAt: Date.now() + (EXPIRY_DAYS * 24 * 60 * 60 * 1000),
      necessary: true,
      analytics: !!preferences.analytics,
      functional: !!preferences.functional,
      marketing: !!preferences.marketing
    };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(data));
      const date = new Date(data.expiresAt);
      document.cookie = ${CONSENT_KEY}=; expires=; path=/; SameSite=Lax; Secure;
    } catch (e) {
      console.error('Error saving cookie consent:', e);
    }

    window.dispatchEvent(new CustomEvent('labxiii_consent_updated', { detail: data }));
    hideBanner();
    hideModal();
    showFloatingBadge();
  }

  function hideBanner() {
    const el = document.getElementById('labxiii-cookie-banner');
    if (el) el.remove();
  }

  function hideModal() {
    const el = document.getElementById('labxiii-cookie-modal');
    if (el) el.remove();
  }

  function acceptAll() {
    saveConsent({ analytics: true, functional: true, marketing: true });
  }

  function rejectNonEssential() {
    saveConsent({ analytics: false, functional: false, marketing: false });
  }

  function saveCustomPreferences() {
    const analytics = document.getElementById('labxiii-cookie-opt-analytics')?.checked || false;
    const functional = document.getElementById('labxiii-cookie-opt-functional')?.checked || false;
    const marketing = document.getElementById('labxiii-cookie-opt-marketing')?.checked || false;
    saveConsent({ analytics, functional, marketing });
  }

  function showBanner() {
    if (document.getElementById('labxiii-cookie-banner')) return;
    injectStyles();

    const banner = document.createElement('div');
    banner.id = 'labxiii-cookie-banner';
    banner.className = 'lx-banner-wrap';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie Consent');
    banner.innerHTML = 
      <div class="lx-banner-card">
        <div style="display: flex; align-items: flex-start; gap: 14px; margin-bottom: 14px;">
          <div style="width: 36px; height: 36px; border-radius: 10px; background: rgba(16, 163, 127, 0.15); border: 1px solid rgba(16, 163, 127, 0.35); display: flex; align-items: center; justify-content: center; flex-shrink: 0; color: #10a37f; margin-top: 2px;">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
            </svg>
          </div>
          <div style="flex: 1;">
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <span style="font-size: 14px; font-weight: 700; color: #ffffff;">Privacy &amp; Cookie Notice</span>
              <span class="lx-badge">UK PECR / GDPR</span>
            </div>
            <p style="font-size: 12px; line-height: 1.5; color: #94a3b8; margin: 6px 0 0 0;">
              LabXIII Ltd uses strictly necessary cookies for authentication sessions and cyber security. With your consent, we also use non-essential cookies to analyze platform usage and store preferences. Under UK PECR regulations, you may reject all non-essential cookies.
            </p>
            <div style="margin-top: 6px;">
              <a href="/privacy" style="font-size: 11px; color: #34d399; text-decoration: underline; text-underline-offset: 2px;">Read our UK Privacy Notice &rarr;</a>
            </div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; pt: 12px; border-top: 1px solid rgba(255, 255, 255, 0.08); padding-top: 12px;">
          <button id="labxiii-cookie-reject-btn" type="button" class="lx-btn lx-btn-reject">
            Reject Non-Essential
          </button>
          <button id="labxiii-cookie-manage-btn" type="button" class="lx-btn lx-btn-secondary">
            Manage Preferences
          </button>
          <button id="labxiii-cookie-accept-btn" type="button" class="lx-btn lx-btn-primary">
            Accept All
          </button>
        </div>
      </div>
    ;

    document.body.appendChild(banner);

    document.getElementById('labxiii-cookie-accept-btn').addEventListener('click', acceptAll);
    document.getElementById('labxiii-cookie-reject-btn').addEventListener('click', rejectNonEssential);
    document.getElementById('labxiii-cookie-manage-btn').addEventListener('click', openPreferences);
  }

  function openPreferences() {
    hideBanner();
    if (document.getElementById('labxiii-cookie-modal')) return;
    injectStyles();

    const current = getConsent() || { necessary: true, analytics: false, functional: false, marketing: false };

    const modal = document.createElement('div');
    modal.id = 'labxiii-cookie-modal';
    modal.className = 'lx-modal-overlay';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Cookie Preferences');
    modal.innerHTML = 
      <div class="lx-modal-card">
        <div style="display: flex; align-items: center; justify-content: space-between; padding-bottom: 16px; border-bottom: 1px solid rgba(255, 255, 255, 0.1);">
          <div>
            <h2 style="font-size: 16px; font-weight: 700; color: #ffffff; margin: 0;">Cookie &amp; Tracking Preferences</h2>
            <p style="font-size: 11px; color: #94a3b8; margin: 3px 0 0 0;">In accordance with UK PECR and the Data Protection Act 2018</p>
          </div>
          <button id="labxiii-cookie-close-modal" type="button" style="background: none; border: none; color: #94a3b8; cursor: pointer; padding: 4px;" aria-label="Close">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div style="margin: 16px 0; max-height: 55vh; overflow-y: auto; padding-right: 4px;">
          <!-- Necessary Cookies -->
          <div class="lx-category-row">
            <div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 13px; font-weight: 600; color: #ffffff;">Strictly Necessary Cookies</span>
                <span style="font-size: 9px; font-family: monospace; background: #262a36; color: #94a3b8; padding: 2px 6px; border-radius: 4px; font-weight: 700;">ALWAYS ACTIVE</span>
              </div>
              <p style="font-size: 11px; color: #94a3b8; margin: 4px 0 0 0; line-height: 1.4;">
                Required for TLS authentication sessions, CSRF security, and recording your cookie preferences. Exempt from consent under UK PECR Regulation 6(4).
              </p>
            </div>
            <label class="lx-toggle-switch">
              <input type="checkbox" checked disabled>
              <span class="lx-slider"></span>
            </label>
          </div>

          <!-- Analytical Cookies -->
          <div class="lx-category-row">
            <div>
              <span style="font-size: 13px; font-weight: 600; color: #ffffff;">Analytical &amp; Performance Cookies</span>
              <p style="font-size: 11px; color: #94a3b8; margin: 4px 0 0 0; line-height: 1.4;">
                Provide anonymous traffic aggregation, load times, and diagnostic metrics to optimize infrastructure performance.
              </p>
            </div>
            <label class="lx-toggle-switch">
              <input id="labxiii-cookie-opt-analytics" type="checkbox" >
              <span class="lx-slider"></span>
            </label>
          </div>

          <!-- Functional Cookies -->
          <div class="lx-category-row">
            <div>
              <span style="font-size: 13px; font-weight: 600; color: #ffffff;">Functional &amp; UI Preference Cookies</span>
              <p style="font-size: 11px; color: #94a3b8; margin: 4px 0 0 0; line-height: 1.4;">
                Remember your custom console UI state, code editor themes, and chosen terminal views across sessions.
              </p>
            </div>
            <label class="lx-toggle-switch">
              <input id="labxiii-cookie-opt-functional" type="checkbox" >
              <span class="lx-slider"></span>
            </label>
          </div>

          <!-- Marketing Cookies -->
          <div class="lx-category-row">
            <div>
              <span style="font-size: 13px; font-weight: 600; color: #ffffff;">Marketing &amp; Announcements</span>
              <p style="font-size: 11px; color: #94a3b8; margin: 4px 0 0 0; line-height: 1.4;">
                Deliver relevant technical releases, hardware availability updates, and research paper notifications.
              </p>
            </div>
            <label class="lx-toggle-switch">
              <input id="labxiii-cookie-opt-marketing" type="checkbox" >
              <span class="lx-slider"></span>
            </label>
          </div>
        </div>

        <div style="padding-top: 14px; border-top: 1px solid rgba(255, 255, 255, 0.1); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
          <button id="labxiii-cookie-modal-reject" type="button" class="lx-btn lx-btn-reject" style="font-size: 12px;">
            Reject Non-Essential
          </button>
          <div style="display: flex; gap: 8px;">
            <button id="labxiii-cookie-modal-save" type="button" class="lx-btn lx-btn-secondary" style="font-size: 12px;">
              Save Preferences
            </button>
            <button id="labxiii-cookie-modal-accept" type="button" class="lx-btn lx-btn-primary" style="font-size: 12px;">
              Accept All
            </button>
          </div>
        </div>
      </div>
    ;

    document.body.appendChild(modal);

    document.getElementById('labxiii-cookie-close-modal').addEventListener('click', () => {
      hideModal();
      if (!getConsent()) showBanner();
    });
    document.getElementById('labxiii-cookie-modal-save').addEventListener('click', saveCustomPreferences);
    document.getElementById('labxiii-cookie-modal-reject').addEventListener('click', rejectNonEssential);
    document.getElementById('labxiii-cookie-modal-accept').addEventListener('click', acceptAll);
  }

  function showFloatingBadge() {
    if (document.getElementById('labxiii-cookie-badge')) return;
    injectStyles();

    const badge = document.createElement('button');
    badge.id = 'labxiii-cookie-badge';
    badge.type = 'button';
    badge.className = 'lx-floating-badge';
    badge.setAttribute('title', 'Manage Cookie Preferences');
    badge.setAttribute('aria-label', 'Manage Cookie Preferences');
    badge.innerHTML = 
      <svg width="15" height="15" fill="none" stroke="#10a37f" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
      </svg>
      <span>Cookie Settings</span>
    ;
    badge.addEventListener('click', openPreferences);
    document.body.appendChild(badge);
  }

  window.LabXIIICookies = {
    getConsent: getConsent,
    openPreferences: openPreferences,
    acceptAll: acceptAll,
    rejectNonEssential: rejectNonEssential
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    const consent = getConsent();
    if (!consent) {
      showBanner();
    } else {
      showFloatingBadge();
    }
  }
})();