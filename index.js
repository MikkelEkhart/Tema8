const mensDropdown = document.querySelector("#mens-dropdown");
const womensDropdown = document.querySelector("#womens-dropdown");

const fetchUrlCategories = "https://dummyjson.com/products/categories";

function getCategories() {
  fetch(fetchUrlCategories)
    .then((res) => res.json())
    .then((categories) => showCategories(categories));
}

function showCategories(categories) {
  const mensCategories = categories.filter((category) =>
    category.slug.startsWith("mens-"),
  );
  const womensCategories = categories.filter((category) =>
    category.slug.startsWith("womens-"),
  );

  mensCategories.forEach((category) => {
    mensDropdown.innerHTML += `
      <option value="${category.slug}">${category.name}</option>
    `;
  });

  womensCategories.forEach((category) => {
    womensDropdown.innerHTML += `
      <option value="${category.slug}">${category.name}</option>
    `;
  });
}

mensDropdown.addEventListener("change", (event) => {
  const valgtKategori = event.target.value;
  if (valgtKategori !== "") {
    window.location.href = `productlist.html?category=${valgtKategori}`;
  }
});

womensDropdown.addEventListener("change", (event) => {
  const valgtKategori = event.target.value;
  if (valgtKategori !== "") {
    window.location.href = `productlist.html?category=${valgtKategori}`;
  }
});

getCategories();
