const catalog = [
  {name:'All Purpose Flour',category:'all purpose',brand:'altahoona',image:'reference-product-1.jpg'},
  {name:'Noodle Flour',category:'specialty',brand:'hilal',image:'reference-product-2.jpg'},
  {name:'Khul 2',category:'bread',brand:'najm',image:'reference-product-3.jpg'},
  {name:'Khul 1',category:'bread',brand:'altahoona',image:'reference-product-4.jpg'},
  {name:'Harees',category:'semolina',brand:'hilal',image:'reference-product-5.jpg'},
  {name:'Hamour',category:'specialty',brand:'najm',image:'reference-product-6.jpg'},
  {name:'Ghazni 2',category:'bread',brand:'altahoona',image:'reference-product-7.jpg'},
  {name:'Ghazni 1',category:'bread',brand:'hilal',image:'reference-product-8.jpg'},
  {name:'F2',category:'specialty',brand:'shams',image:'reference-product-9.jpg'},
  {name:'Whole Wheat Flour',category:'bread',brand:'najm',image:'pr-bran.jpg'},
  {name:'Fine Semolina',category:'semolina',brand:'hilal',image:'pr-semolina.jpg'},
  {name:'Coarse Semolina',category:'semolina',brand:'altahoona',image:'pr-semolina.jpg'},
  {name:'Pastry Flour',category:'specialty',brand:'shams',image:'pr-flour.jpg'},
  {name:'Cake Flour',category:'specialty',brand:'najm',image:'pr-flour.jpg'},
  {name:'High Protein Flour',category:'bread',brand:'altahoona',image:'pr-flour.jpg'},
  {name:'Brown Bran',category:'specialty',brand:'hilal',image:'pr-bran.jpg'},
  {name:'Chappati Flour',category:'bread',brand:'shams',image:'pr-flour.jpg'},
  {name:'Pizza Flour',category:'specialty',brand:'najm',image:'pr-flour.jpg'},
  {name:'Fine Bran',category:'specialty',brand:'altahoona',image:'pr-bran.jpg'},
  {name:'Bakery Flour',category:'bread',brand:'hilal',image:'pr-flour.jpg'}
];

const categoryNames = {
  'all purpose':'All Purpose',
  bread:'Bread Flour',
  semolina:'Semolina',
  specialty:'Specialty'
};
const brandNames = {
  altahoona:'Al Tahoona',
  hilal:'Hilal',
  najm:'Najm',
  shams:'Shams'
};
const grid = document.querySelector('#grid');
const count = document.querySelector('#count');
const search = document.querySelector('#search');
const moreButton = document.querySelector('#more');
const pageSize = 9;
let shown = pageSize;

const selectedValues = selector => [...document.querySelectorAll(`${selector}:checked`)].map(input => input.value);

function getFilteredProducts() {
  const query = search.value.trim().toLocaleLowerCase();
  const categories = selectedValues('.category');
  const brands = selectedValues('.brand-filter');
  let products = catalog.filter(product => {
    const matchesQuery = !query || `${product.name} ${categoryNames[product.category]} ${brandNames[product.brand]}`.toLocaleLowerCase().includes(query);
    const matchesCategory = !categories.length || categories.includes(product.category);
    const matchesBrand = !brands.length || brands.includes(product.brand);
    return matchesQuery && matchesCategory && matchesBrand;
  });

  const sortOrder = document.querySelector('#sort').value;
  if (sortOrder === 'az') products = [...products].sort((a, b) => a.name.localeCompare(b.name));
  if (sortOrder === 'za') products = [...products].sort((a, b) => b.name.localeCompare(a.name));
  return products;
}

function renderProducts() {
  const products = getFilteredProducts();
  const visibleProducts = products.slice(0, shown);
  count.textContent = `Showing ${visibleProducts.length} of ${products.length} Products`;
  grid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <a href="product.html?name=${encodeURIComponent(product.name)}" aria-label="View ${product.name}">
        <div class="product-art"><img loading="lazy" src="assets/products/${product.image}" alt="${product.name} product bag"></div>
      </a>
      <div class="tags"><span class="tag">${brandNames[product.brand]}</span><span class="tag gold">${categoryNames[product.category]}</span></div>
      <h2>${product.name}</h2>
      <div class="card-actions">
        <a class="primary" href="product.html?name=${encodeURIComponent(product.name)}">More Details</a>
        <button type="button" data-quote="${product.name}">Get a Quote</button>
      </div>
    </article>`).join('');

  if (!products.length) {
    grid.innerHTML = '<p class="empty-state">No products match your search and filters. Try changing or clearing them.</p>';
  }
  moreButton.hidden = shown >= products.length;
}

function resetVisibleCount() {
  shown = pageSize;
  renderProducts();
}

document.querySelectorAll('.category, .brand-filter').forEach(input => input.addEventListener('change', resetVisibleCount));
search.addEventListener('input', resetVisibleCount);
document.querySelector('#apply').addEventListener('click', resetVisibleCount);
document.querySelector('#clear').addEventListener('click', () => {
  document.querySelectorAll('.filters input[type="checkbox"]').forEach(input => { input.checked = false; });
  search.value = '';
  document.querySelector('#sort').value = 'default';
  resetVisibleCount();
});
document.querySelector('#sort').addEventListener('change', resetVisibleCount);
moreButton.addEventListener('click', () => {
  shown += pageSize;
  renderProducts();
});
grid.addEventListener('click', event => {
  const quoteButton = event.target.closest('[data-quote]');
  if (quoteButton) location.href = `product.html?name=${encodeURIComponent(quoteButton.dataset.quote)}&quote=1`;
});

renderProducts();
