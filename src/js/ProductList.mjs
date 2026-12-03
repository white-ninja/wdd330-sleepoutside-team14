
import { getImageUrl, renderListWithTemplate } from './utils.mjs';

function productCardTemplate(product) {
  const imageUrl = product.Images?.PrimaryMedium;
  const fallbackImageUrl = getImageUrl(
    '/images/noun_Tent_2517.svg',
    import.meta.env.BASE_URL,
  );

  return `<li class="product-card">
    <a href="../product_pages/index.html?product=${encodeURIComponent(product.Id)}">
      <img src="${imageUrl || fallbackImageUrl}" alt="${product.Name}" />
      <h3 class="card__brand">${product.Brand.Name}</h3>
      <h2 class="card__name">${product.NameWithoutBrand}</h2>
      <p class="product-card__price">$${product.FinalPrice}</p>
    </a>
  </li>`;
}

export default class ProductList {
  constructor(category, dataSource, listElement) {
    this.category = category;
    this.dataSource = dataSource;
    this.listElement = listElement;
    this.products = [];
  }

  async init() {
    try {
      this.products = await this.dataSource.getData(this.category);
      this.renderList(this.products);

      // Enable product sorting.
      const sortSelect = document.querySelector('#sort-products');

      if (sortSelect) {
        this.sortProducts(sortSelect.value);

        sortSelect.addEventListener('change', () => {
          this.sortProducts(sortSelect.value);
        });
      }
    } catch (error) {
      console.error('Unable to load products:', error);
      this.listElement.innerHTML =
        '<li class="product-list__message" role="alert">Products could not be loaded. Please try again later.</li>';
    }
  }

  sortProducts(sortBy) {
    // Copy the original list to preserve its default order.
    const sortedProducts = [...this.products];

    const getName = (product) =>
      product.NameWithoutBrand || product.Name || '';

    switch (sortBy) {
      case 'name-asc':
        sortedProducts.sort((a, b) =>
          getName(a).localeCompare(getName(b)),
        );
        break;

      case 'name-desc':
        sortedProducts.sort((a, b) =>
          getName(b).localeCompare(getName(a)),
        );
        break;

      case 'price-asc':
        sortedProducts.sort(
          (a, b) => Number(a.FinalPrice) - Number(b.FinalPrice),
        );
        break;

      case 'price-desc':
        sortedProducts.sort(
          (a, b) => Number(b.FinalPrice) - Number(a.FinalPrice),
        );
        break;

      default:
        break;
    }

    this.renderList(sortedProducts);
  }

  renderList(list) {
    renderListWithTemplate(
      productCardTemplate,
      this.listElement,
      list,
      'afterbegin',
      true,
    );

    this.listElement.querySelectorAll('img').forEach((image) => {
      image.addEventListener(
        'error',
        () => {
          image.src = getImageUrl(
            '/images/noun_Tent_2517.svg',
            import.meta.env.BASE_URL,
          );
          image.alt = 'Tent';
        },
        { once: true },
      );
    });
  }
}
