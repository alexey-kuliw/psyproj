const CONSENT_KEY = 'cookie_consent_status';

function readConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch (e) {
    return null;
  }
}

function landing() {
  return {
    lang: 'uk',
    mobileOpen: false,
    contact: window.CONTACT,
    consentOpen: !readConsent(),
    tx(key) {
      return window.DICT[this.lang][key];
    },
    setConsent(status) {
      try {
        localStorage.setItem(CONSENT_KEY, status);
      } catch (e) {}
      gtag('consent', 'update', { analytics_storage: status });
      this.consentOpen = false;
    },
    openConsent() {
      this.consentOpen = true;
      this.$nextTick(() => this.$refs.consentAccept.focus());
    },
  };
}
