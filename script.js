document.addEventListener('DOMContentLoaded', function () {
  const filterButtons = document.querySelectorAll('.btn-filter-ss');
  const catalogItems = Array.from(document.querySelectorAll('.catalog-item'));
  const navCollapseEl = document.getElementById('navbarNav');
  const ANIMATION_MS = 340;

  catalogItems.forEach(function (item) {
    item.style.transitionDelay = '0px';
    item.classList.add('is-visible');
  });

  if (navCollapseEl) {
    navCollapseEl.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        if (navCollapseEl.classList.contains('show') && window.bootstrap && window.bootstrap.Collapse) {
          const instance = window.bootstrap.Collapse.getInstance(navCollapseEl) || new window.bootstrap.Collapse(navCollapseEl, { toggle: false });
          instance.hide();
        }
      });
    });
  }

  function capturePositions(items) {
    const positions = new Map();
    items.forEach(function (item) {
      if (!item.classList.contains('is-collapsed') && !item.classList.contains('is-fading-out')) {
        positions.set(item, item.getBoundingClientRect());
      }
    });
    return positions;
  }

  function playFlip(positions) {
    positions.forEach(function (prevRect, item) {
      if (item.classList.contains('is-collapsed')) return;
      const nextRect = item.getBoundingClientRect();
      const dx = prevRect.left - nextRect.left;
      const dy = prevRect.top - nextRect.top;

      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;

      item.style.transition = 'none';
      item.style.transform = `translate3d(${dx}px, ${dy}px, 0px)`;

      requestAnimationFrame(function () {
        item.style.transition = '';
        item.style.transform = '';
      });
    });
  }

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const selectedCategory = button.getAttribute('data-category');

      filterButtons.forEach(function (btn) {
        btn.classList.remove('is-active');
      });
      button.classList.add('is-active');

      const prevPositions = capturePositions(catalogItems);
      let visibleIndex = 0;

      catalogItems.forEach(function (item) {
        const itemCategory = item.getAttribute('data-category');
        const shouldShow = selectedCategory === 'all' || itemCategory === selectedCategory;

        clearTimeout(item._hideTimer);

        if (shouldShow) {
          const delay = Math.min(visibleIndex * 45, 240);
          visibleIndex += 1;

          item.classList.remove('is-collapsed');
          item.classList.remove('is-fading-out');
          item.style.transitionDelay = `${delay}ms`;

          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              item.classList.add('is-visible');
            });
          });
        } else {
          item.style.transitionDelay = '0px';
          item.classList.remove('is-visible');
          item.classList.add('is-fading-out');

          item._hideTimer = setTimeout(function () {
            item.classList.add('is-collapsed');
            playFlip(prevPositions);
          }, ANIMATION_MS);
        }
      });

      requestAnimationFrame(function () {
        playFlip(prevPositions);
      });
    });
  });
});
