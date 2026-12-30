// WebP progressive enhancement: swap jpg poster to webp when supported,
// keeping JPEG fallback for older browsers (dual data-src pattern).
(function () {
  'use strict';
  var el = document.createElement('canvas');
  var supports = el.toDataURL('image/webp').indexOf('data:image/webp') === 0;
  if (!supports) return;
  document.querySelectorAll('img[data-src]').forEach(function (img) {
    img.src = img.getAttribute('data-src');
  });
})();
