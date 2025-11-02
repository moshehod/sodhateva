document.addEventListener('DOMContentLoaded', function () {
  // ===== Modal Handler =====
  const productModal = document.getElementById('productModal');

  if (productModal) {
    productModal.addEventListener('show.bs.modal', function (event) {
      const opener = event.relatedTarget;
      const productItem = opener.closest('.cat-item');

      if (!productItem) {
        console.error("Could not find .cat-item in hierarchy.");
        return;
      }

      const productId = productItem.id;
      const product = window.productData[productId];

      const modalTitle = productModal.querySelector('.modal-title');
      const modalImage = productModal.querySelector('#modalProductImage');
      const modalDescription = productModal.querySelector('#modalProductDescription');
      const modalComponents = productModal.querySelector('#modalProductComponents');

      if (product && modalTitle && modalImage && modalDescription && modalComponents) {
        modalTitle.textContent = product.title;
        modalImage.src = product.image;
        modalImage.alt = product.title;
        modalDescription.textContent = product.description;
        modalComponents.textContent = product.Components;
      } else {
        modalTitle.textContent = "שגיאה";
        modalImage.src = "";
        modalDescription.textContent = "פרטי המוצר אינם זמינים כרגע.";
        modalComponents.textContent = "";
        console.error("Missing product data or modal elements for ID:", productId);
      }
    });
  }

  // ===== Active Nav Link Highlighting =====
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const currentPath = window.location.pathname;

  navLinks.forEach(link => {
    const linkPath = new URL(link.href).pathname;
    if (linkPath === currentPath) {
      link.classList.add('active');
    }
  });
});

