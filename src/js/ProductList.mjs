import renderBreadcrumb from './Breadcrumb.mjs';
import { getImageUrl, renderListWithTemplate } from './utils.mjs';

function productCardTemplate(product, category) {
  const imageUrl = product.Images?.PrimaryMedium;
  const fallbackImageUrl = getImageUrl(
    '/images/noun_Tent_2517.svg',
    import.meta.env.BASE_URL,
  );
  return `<li class="product-card">
 <a href="../product_pages/index.html?product=${encodeURIComponent(product.Id)}&amp;category=${encodeURIComponent(category)}">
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
  }

  async init() {
    try {
      const products = await this.dataSource.getData(this.category);
      this.renderList(products);
      renderBreadcrumb(this.category, products.length);
    } catch (error) {
      console.error('Unable to load products:', error);
      this.listElement.innerHTML =
        '<li class="product-list__message" role="alert">Products could not be loaded. Please try again later.</li>';
    }
  }

  renderList(list) {
    renderListWithTemplate(
      (product) => productCardTemplate(product, this.category),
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
