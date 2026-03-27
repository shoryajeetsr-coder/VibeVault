const API = "https://fakestoreapi.com/products";

let allProducts = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];


async function fetchProducts() {
  const res = await fetch(API);
  const data = await res.json();
  allProducts = data;
  renderProducts(allProducts);
}
fetchProducts();


function renderProducts(data) {
  const container = document.getElementById("productGrid");
  container.innerHTML = "";

  data.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.image}" />
        <h4>${p.title}</h4>
        <p>${p.category}</p>
        <p class="price">$${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}


function addToCart(id) {
  const product = allProducts.find(p => p.id === id);
  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function removeFromCart(index) {
  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cartCount").innerText = cart.length;
}


function openCart() {
  document.getElementById("cartModal").style.display = "flex";
  renderCart();
}

function closeCart() {
  document.getElementById("cartModal").style.display = "none";
}

function renderCart() {
  const container = document.getElementById("cartItems");
  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = "<p>Cart is empty</p>";
    return;
  }

  cart.forEach((item, index) => {
    container.innerHTML += `
      <div class="cart-card">
        <img src="${item.image}" />
        <h4>${item.title}</h4>
        <p>$${item.price}</p>
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
  });
}


function searchProducts(value) {
  const filtered = allProducts.filter(p =>
    p.title.toLowerCase().includes(value.toLowerCase())
  );
  renderProducts(filtered);
}


function sortProducts(type) {
  let sorted = [...allProducts];

  if (type === "low") {
    sorted.sort((a, b) => a.price - b.price);
  } else {
    sorted.sort((a, b) => b.price - a.price);
  }

  renderProducts(sorted);
}


function filterCategory(cat) {
  if (cat === "all") {
    renderProducts(allProducts);
  } else {
    const filtered = allProducts.filter(p => p.category === cat);
    renderProducts(filtered);
  }
}


function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("active");
}


document.addEventListener("click", function (e) {
  const sidebar = document.getElementById("sidebar");
  const button = document.querySelector(".category-btn");

  if (
    sidebar.classList.contains("active") &&
    !sidebar.contains(e.target) &&
    !button.contains(e.target)
  ) {
    sidebar.classList.remove("active");
  }
});


updateCartCount();