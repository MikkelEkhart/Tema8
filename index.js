// 1. Fat i begge dropdown-menuer fra HTML'en
const mensDropdown = document.querySelector("#mens-dropdown");
const womensDropdown = document.querySelector("#womens-dropdown");

const fetchUrlCategories = "https://dummyjson.com/products/categories";

function getCategories() {
  fetch(fetchUrlCategories)
    .then((res) => res.json())
    .then((categories) => showCategories(categories));
}

function showCategories(categories) {
  // 2. Vi filtrerer listen i to nye lister
  // DummyJSONs 'slugs' ser sådan ud: "mens-shirts", "womens-dresses" osv.
  const mensCategories = categories.filter((category) =>
    category.slug.startsWith("mens-"),
  );
  const womensCategories = categories.filter((category) =>
    category.slug.startsWith("womens-"),
  );

  // 3. Vi bygger dropdown for Mænd
  mensCategories.forEach((category) => {
    // Et lille trick: category.name hedder f.eks. "Mens Shirts".
    // Vi sætter det bare direkte ind.
    mensDropdown.innerHTML += `
      <option value="${category.slug}">${category.name}</option>
    `;
  });

  // 4. Vi bygger dropdown for Kvinder
  womensCategories.forEach((category) => {
    womensDropdown.innerHTML += `
      <option value="${category.slug}">${category.name}</option>
    `;
  });
}

// 5. Lytter efter når brugeren vælger noget i Mænd-menuen
mensDropdown.addEventListener("change", (event) => {
  const valgtKategori = event.target.value;
  if (valgtKategori !== "") {
    window.location.href = `productlist.html?category=${valgtKategori}`;
  }
});

// 6. Lytter efter når brugeren vælger noget i Kvinder-menuen
womensDropdown.addEventListener("change", (event) => {
  const valgtKategori = event.target.value;
  if (valgtKategori !== "") {
    window.location.href = `productlist.html?category=${valgtKategori}`;
  }
});

getCategories();
