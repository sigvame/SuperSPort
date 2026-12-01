document.addEventListener('DOMContentLoaded', function () {
    const filterButtons = document.querySelectorAll('.btn-filter-ss');
    const catalogItems = document.querySelectorAll('.catalog-item');
    const ANIMATION_MS = 220;

    catalogItems.forEach(function (item) {
      item.classList.add('is-visible');
    });

    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        const selectedCategory = button.getAttribute('data-category');

        filterButtons.forEach(function (btn) {
          btn.classList.remove('is-active');
        });
        button.classList.add('is-active');

        catalogItems.forEach(function (item) {
          const itemCategory = item.getAttribute('data-category');
          const shouldShow = selectedCategory === 'all' || itemCategory === selectedCategory;

          clearTimeout(item._hideTimer);

          if (shouldShow) {
            item.classList.remove('is-collapsed');
            requestAnimationFrame(function () {
              requestAnimationFrame(function () {
                item.classList.remove('is-fading-out');
                item.classList.add('is-visible');
              });
            });
          } else {
            item.classList.remove('is-visible');
            item.classList.add('is-fading-out');
            item._hideTimer = setTimeout(function () {
              item.classList.add('is-collapsed');
            }, ANIMATION_MS);
          }
        });
      });
    });
  });