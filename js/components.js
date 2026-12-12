const headerHTML = `
<header class="site-header">
 <div class="container">
  <nav>
     <a href="index.html">Главная</a>
     <a href="products.html">Продукты</a>
     <a href="tools.html">Инструменты</a>
     <a href="membership.html">Членство</a>
     <a href="about.html">О студии</a>
     <a href="account.html">Аккаунт</a>
   </nav>
 </div>
</header>
`;
const footerHTML= `
<footer class="site-footer">
 <div class="container">
  <p>&copy;2026 CREATE MICRO STUDIO</p>
 </div>
</footer>
`;
function createProductCard(product) {
   return `
   <article class="card">
    <h3>${product.name}</h3>
    <p>${product.description}</p>
    <p class="price">${product.price}</p>
    <p class="status">${product.status}</p>
    <a class="button" href="product.html?id=${product.id}">Подробнее</a>
   </article>
   `;
}
function renderProducts(containerId, list) {
   const container = document.getElementById(containerId);
   if (!container)return;

   if (list.lenght ===0) {
      container.innerHTML = "<p class='status'>Ничего не найдено.</p>";
      return;
   }
   container.innerHTML = list.map(createProductCard).join("");
}
document.getElementById("site-header").innerHTML = headerHTML;
document.getElementById("site-footer").innerHTML = footerHTML;

renderProducts("featured-list", products.slice(0, 2));