const products = [
  {
    id: 1,
    name: "Aurelia Classic",
    cat: "Sunglasses",
    price: 1899,
    img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80",
    desc: "A timeless silhouette with a refined everyday finish."
  },
  {
    id: 2,
    name: "The Modernist",
    cat: "Eyeglasses",
    price: 1499,
    img: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=700&q=80",
    desc: "A clean, versatile frame for a contemporary look."
  },
  {
    id: 3,
    name: "Noir Edge",
    cat: "Premium",
    price: 2499,
    img: "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=700&q=80",
    desc: "A bold statement frame with understated elegance."
  },
  {
    id: 4,
    name: "Everyday Round",
    cat: "Eyeglasses",
    price: 1299,
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=80",
    desc: "Comfort-led styling made for everyday wear."
  },
  {
    id: 5,
    name: "Urban Shade",
    cat: "Sunglasses",
    price: 2199,
    img: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=700&q=80",
    desc: "A confident pair for bright days outdoors."
  },
  {
    id: 6,
    name: "Luxe Line",
    cat: "Premium",
    price: 2999,
    img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80",
    desc: "A premium-inspired look with a minimal profile."
  },
  {
    id: 7,
    name: "Studio Frame",
    cat: "Eyeglasses",
    price: 1699,
    img: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=700&q=80",
    desc: "A polished frame that moves from work to weekend."
  },
  {
    id: 8,
    name: "Sunset Aviator",
    cat: "Sunglasses",
    price: 1999,
    img: "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=700&q=80",
    desc: "A classic-inspired shape with a modern attitude."
  }
];

let cart = [];
const money = n => "₹" + n.toLocaleString("en-IN");

function renderProducts(filter = "All") {
  document.getElementById("products").innerHTML = products
    .filter(p => filter === "All" || p.cat === filter)
    .map(p => `
      <article class="product">
        <img src="${p.img}" alt="${p.name}">
        <div class="product-info">
          <small>${p.cat.toUpperCase()}</small>
          <h3>${p.name}</h3>
          <div class="price">${money(p.price)}</div>
          <button onclick="details(${p.id})">VIEW DETAILS</button>
        </div>
      </article>
    `)
    .join("");
}

function setFilter(f, el) {
  renderProducts(f);
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  if (el) {
    el.classList.add("active");
  } else {
    document.querySelectorAll(".filter").forEach(b => {
      if (b.textContent === f) b.classList.add("active");
    });
  }
}

function details(id) {
  let p = products.find(x => x.id === id);
  document.getElementById("modalContent").innerHTML = `
    <button class="close" style="float:right" onclick="closeModal()">×</button>
    <img src="${p.img}" style="width:100%;height:220px;object-fit:cover">
    <small style="color:#c5a46d">${p.cat.toUpperCase()}</small>
    <h2>${p.name}</h2>
    <h3>${money(p.price)}</h3>
    <p>${p.desc}</p>
    <label>Frame colour</label>
    <select id="colour">
      <option>Classic black</option>
      <option>Brown</option>
      <option>Gold tone</option>
    </select>
    <label>Quantity</label>
    <select id="quantity">
      <option>1</option>
      <option>2</option>
      <option>3</option>
    </select>
    <button class="checkout" onclick="addCart(${p.id})">ADD TO CART</button>
  `;
  openModal();
}

function addCart(id) {
  let q = Number(document.getElementById("quantity")?.value || 1);
  let p = products.find(x => x.id === id);
  let item = cart.find(x => x.id === id);

  if (item) {
    item.qty += q;
  } else {
    cart.push({
      ...p,
      qty: q,
      colour: document.getElementById("colour")?.value || "Classic black"
    });
  }

  closeModal();
  updateCart();
  openCart();
}

function updateCart() {
  document.getElementById("cartCount").textContent = cart.reduce((a, b) => a + b.qty, 0);
  document.getElementById("subtotal").textContent = money(cart.reduce((a, b) => a + b.price * b.qty, 0));
  document.getElementById("cartItems").innerHTML = cart.length
    ? cart.map(p => `
        <div class="cart-row">
          <img src="${p.img}" alt="${p.name}">
          <div>
            <b>${p.name}</b>
            <small>${p.colour} • ${money(p.price)}</small>
            <div class="qty">
              <button onclick="changeQty(${p.id}, -1)">−</button>
              ${p.qty}
              <button onclick="changeQty(${p.id}, 1)">+</button>
            </div>
          </div>
          <button onclick="removeItem(${p.id})">×</button>
        </div>
      `).join("")
    : "<p>Your bag is empty. Explore the collection to add a frame.</p>";
}

function changeQty(id, n) {
  let p = cart.find(x => x.id === id);
  p.qty += n;
  if (p.qty < 1) cart = cart.filter(x => x.id !== id);
  updateCart();
}

function removeItem(id) {
  cart = cart.filter(x => x.id !== id);
  updateCart();
}

function openCart() {
  document.getElementById("cartOverlay").style.display = "block";
  updateCart();
}

function closeCart() {
  document.getElementById("cartOverlay").style.display = "none";
}

function openModal() {
  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function checkout() {
  if (!cart.length) {
    alert("Your cart is empty.");
    return;
  }
  closeCart();
  document.getElementById("modalContent").innerHTML = `
    <button class="close" style="float:right" onclick="closeModal()">×</button>
    <h2>Checkout</h2>
    <p class="notice">Demo checkout only. Enter sample details to preview the customer journey.</p>
    <form onsubmit="placeOrder(event)">
      <label>Full name</label>
      <input required placeholder="Your name">
      <label>Email address</label>
      <input required type="email" placeholder="you@example.com">
      <label>Mobile number</label>
      <input required type="tel" placeholder="10-digit mobile number">
      <label>Delivery address</label>
      <input required placeholder="House no., street, area">
      <label>City and PIN code</label>
      <input required placeholder="City, PIN code">
      <label>Payment method</label>
      <select>
        <option>UPI (demo)</option>
        <option>Credit / Debit card (demo)</option>
        <option>Cash on delivery (demo)</option>
      </select>
      <div class="total">
        <span>Order total</span>
        <span>${money(cart.reduce((a, b) => a + b.price * b.qty, 0))}</span>
      </div>
      <button class="checkout" type="submit">PLACE DEMO ORDER</button>
    </form>
  `;
  openModal();
}

function placeOrder(e) {
  e.preventDefault();
  let order = "LO" + Math.floor(100000 + Math.random() * 900000);
  cart = [];
  updateCart();
  document.getElementById("modalContent").innerHTML = `
    <div class="success">
      <div class="check">✓</div>
      <h2>Thank you for your order!</h2>
      <p>Your demo order has been placed successfully.</p>
      <h3>Order ID: ${order}</h3>
      <p class="notice">This is a sample confirmation only. No payment was processed and no real order was sent to a store.</p>
      <button class="checkout" onclick="closeModal()">CONTINUE SHOPPING</button>
    </div>
  `;
}

// Initialize store
renderProducts();
updateCart();