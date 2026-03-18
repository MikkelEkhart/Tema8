// 1. Fat i HTML-elementerne
const listContainer = document.querySelector("#product-list-container");
const categoryTitle = document.querySelector("#category-title");

// 2. Fang kategorien fra linket i toppen af browseren (URL'en)
const params = new URLSearchParams(window.location.search);
const category = params.get("category");

// 3. Byg den rigtige URL til DummyJSON
let fetchUrl = "https://dummyjson.com/products"; // Standard: Hent alle produkter
if (category) {
  fetchUrl = `https://dummyjson.com/products/category/${category}`;

  // Gør overskriften pæn: Skifter bindestreg ud med mellemrum ("mens-shirts" -> "mens shirts")
  categoryTitle.textContent = category.replace("-", " ");
}

// 4. Hent data fra API'et
function getProducts() {
  fetch(fetchUrl)
    .then((res) => res.json())
    .then((data) => showProducts(data.products));
}

// 5. Vis produkterne på siden
function showProducts(products) {
  listContainer.innerHTML = ""; // Sikrer at boksen er tom inden vi starter

  products.forEach((product) => {
    // Bemærk: Vi bruger de CSS klasser vi allerede har lavet (.product-card, .product-info osv.)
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

// 6. Sæt det hele i gang
getProducts();
