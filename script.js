// script.js

window.onload = function () {
  const products = [
    {
      name: 'Wireless Headphones',
      description: 'Noise-cancelling over-ear headphones.',
      image: '1.jpg'
    },
    {
      name: 'Smartphone',
      description: 'Latest 5G smartphone with AMOLED display.',
      image: 'KR.jpg'
    },
    {
      name: 'Gaming Laptop',
      description: 'High performance RTX-powered gaming laptop.',
      image: 'YT.jpg'
    }
  ];

  const productList = document.getElementById("product-list");
  const cartLink = document.getElementById("cart-link");

  // Get cart from localStorage
  let cart = JSON.parse(localStorage.getItem("electroCartItems")) || [];

  function updateCartUI() {
    if (cartLink) {
      cartLink.innerHTML = `Cart (${cart.length})`;
    }
  }

  function addToCart(product) {
    cart.push(product);
    localStorage.setItem("electroCartItems", JSON.stringify(cart));
    updateCartUI();
  }

  function createProductCard(product) {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <button>Add to Cart</button>
    `;
    const button = div.querySelector("button");
    button.addEventListener("click", () => addToCart(product));
    return div;
  }

  if (productList) {
    products.forEach((product) => {
      const card = createProductCard(product);
      productList.appendChild(card);
    });
  }

  updateCartUI();
};
