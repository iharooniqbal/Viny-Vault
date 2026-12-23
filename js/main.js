document.addEventListener('DOMContentLoaded', () => {
  VV.router.register('dashboard', el => VV.modules.dashboard.render(el));
  VV.router.register('items', el => VV.modules.items.render(el));
  VV.router.register('logs', el => VV.modules.logs.render(el));
  VV.router.register('settings', el => VV.modules.settings.render(el));
  VV.app.init();
});
