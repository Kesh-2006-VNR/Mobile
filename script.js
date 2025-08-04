const products = [
  {
    name: "Smartphone X10",
    price: 19999,
    image: "1.jpg",
    desc: "6.5-inch display, 128GB storage, 48MP camera"
  },
  {
    name: "Wireless Headphones",
    price: 2999,
    image: "YT.jpg",
    desc: "Bluetooth 5.0, 20hr battery life"
  },
  {
    name: "Smart Watch",
    price: 4999,
    image: "KR.jpg",
    desc: "Fitness tracking, call alerts, waterproof"
  },
  {
    name: "Laptop Pro 15",
    price: 58999,
    image: "Laptop-pic-scaled.jpg",
    desc: "15.6-inch, i5 processor, 8GB RAM"
  }
];

const cartCount = document.getElementById("cart-link");
let cart = [];

function renderProducts() {
  const list = document.getElementById("product-list");
  products.forEach((p, index) => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}" />
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <p><strong>₹${p.price}</strong></p>
      <button onclick="addToCart(${index})">Add to Cart</button>
    `;
    list.appendChild(div);
  });
}

function addToCart(index) {
  cart.push(products[index]);
  cartCount.textContent = `Cart (${cart.length})`;
  alert(`${products[index].name} added to cart!`);
}

renderProducts();