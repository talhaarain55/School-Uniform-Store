document.addEventListener('DOMContentLoaded', function () {
  const filterLinks = document.querySelectorAll('.filter-link');
  const products = document.querySelectorAll('.product-card');

  filterLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const filter = this.dataset.filter;

      if (filter === 'all') {
        products.forEach(product => {
          product.style.display = 'block';
          product.classList.add('fade-in');
        });
        return;
      }

      const [type, value] = filter.split('-');

      products.forEach(product => {
        const productValue = product.dataset[type];
        if (productValue === value) {
          product.style.display = 'block';
          product.classList.add('fade-in');
        } else {
          product.style.display = 'none';
        }
      });
    });
  });
});
