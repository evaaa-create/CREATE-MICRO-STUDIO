function renderProductDetail(){
    const container = document.getElementById("product-detail");
    if (!container)return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const product = products.find(function(item) {
        return item.id === id;
    });
    if (!product) {
        container.innerHTML ="<p> t(catalog.notFound)</p>";
        return;
    }
    document.title = product.name;
    container.innerHTML = `
    <h1>${product.name}</h1>
    <p class="status">${product.category}  ${product.status}</p>
    <p>${product.details}</p>
    <p class="price">${product.price}</p>
    <button class="button" disabled>t("catalog.getAccess")</button>
    `;
}
function filterProducts() {
  const searchValue = document.getElementById("search-input").value.toLowerCase();
  const categoryValue = document.getElementById("category-select").value;

  const result = products.filter(function (item) {
    const matchesSearch = item.name.toLowerCase().includes(searchValue);
    const matchesCategory = categoryValue === "all" || item.category === categoryValue;
    return matchesSearch && matchesCategory;
  });

  renderProducts("product-list", result);
}

function setupCatalog() {
  const searchInput = document.getElementById("search-input");
  const categorySelect = document.getElementById("category-select");
  if (!searchInput || !categorySelect) return;

  searchInput.addEventListener("input", filterProducts);
  categorySelect.addEventListener("change", filterProducts);
  filterProducts();
}

renderProductDetail();
setupCatalog();