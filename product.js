const productContainer = document.querySelector("#single-product-container");

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const fetchUrl = `https://dummyjson.com/products/${productId}`;

function getProduct() {
  fetch(fetchUrl)
    .then((res) => res.json())
    .then((product) => showProduct(product));
}

function showProduct(product) {
  productContainer.innerHTML = `
    <div class="product-image">
      <img src="${product.images[0]}" alt="${product.title}">
    </div>
    
    <div class="product-details">
      <h1>${product.title}</h1>
      <p class="price">${product.price} DKK</p>
      
      <p class="description">${product.description}</p>
      
      <p class="stock-status" style="margin-bottom: 2rem; font-size: 0.85rem; opacity: 0.6;">
        Lagerstatus: ${product.availabilityStatus}
      </p>

      <button class="btn" onclick="addToCart()">Læg i kurv</button>
    </div>
  `;
}

getProduct();
