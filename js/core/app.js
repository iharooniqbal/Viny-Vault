const VV = window.VV || {};
VV.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    VV.router.init();
  },
  applyTheme() {
    let t = VV.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = VV.storage.getSettings(); s.theme = theme; VV.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    VV.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo data for VinylVault' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    VV.storage.saveLogs([
      { id: 'l1', title: 'Sample log entry', date: new Date().toISOString().slice(0,10), notes: 'Loaded from sample' }
    ]);
    VV.utils.toast('Sample data loaded', 'success');
    VV.router.navigate('dashboard');
  }
};
window.VV = VV;
