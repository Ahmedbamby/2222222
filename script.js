(() => {
  'use strict';

  document.querySelectorAll('[data-contact]').forEach((link) => {
    link.addEventListener('click', () => {
      if (typeof window.ttq?.track === 'function') {
        window.ttq.track('Contact', {
          content_name: 'طلب تواصل - صيانة وتنظيف الأفران',
          contact_method: link.dataset.contact
        });
      }
    });
  });
})();
