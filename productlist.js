const listContainer = document.querySelector("#product-list-container");
const categoryTitle = document.querySelector("#category-title");

const params = new URLSearchParams(window.location.search);
const category = params.get("category");

let fetchUrl = "https://dummyjson.com/products";
if (category) {
  fetchUrl = `https://dummyjson.com/products/category/${category}`;

  categoryTitle.textContent = category.replace("-", " ");
}

function getProducts() {
  fetch(fetchUrl)
    .then((res) => res.json())
    .then((data) => showProducts(data.products));
}

function showProducts(products) {
  listContainer.innerHTML = "";

  products.forEach((product) => {
    listContainer.innerHTML += `
        <article class="product-card">
            <a href="product.html?id=${product.id}">
                <img src="${product.images[0]}" alt="${product.title}">
            </a>
            <div class="product-info">
                <h3>${product.title}</h3>
                <p>${product.price} DKK</p>
                <a href="product.html?id=${product.id}" class="btn-link">Se mere</a>
            </div>
        </article>
        `;
  });
}

getProducts();
