// Gold Management
const goldAmount = document.getElementById('gold-amount');
const goldInput = document.getElementById('gold-input');
const updateGoldBtn = document.getElementById('update-gold');

let gold = parseInt(localStorage.getItem('gold')) || 100;

function updateGoldDisplay() {
  if (goldAmount) goldAmount.textContent = `Gold: ${gold}`;
  localStorage.setItem('gold', gold);
}
updateGoldDisplay();

// Gld from input field
if (updateGoldBtn) {
  updateGoldBtn.addEventListener('click', () => {
    const newGold = parseInt(goldInput.value);
    if (!isNaN(newGold) && newGold >= 0) {
      gold = newGold;
      updateGoldDisplay();
      goldInput.value = '';
    } else {
      alert('Enter a valid gold amount.');
    }
  });
}

// Shop Page Functionality
const buyButtons = document.querySelectorAll('.buy-btn');
buyButtons.forEach(btn => {
  btn.addEventListener('click', e => {
    const itemEl = e.target.closest('.item');
    if (!itemEl) return;

    const price = parseInt(itemEl.dataset.price);
    const itemData = {
      name: itemEl.querySelector('h4').textContent,
      description: itemEl.querySelector('p').textContent,
      img: itemEl.querySelector('img').src,
      price
    };

    // Add to cart in localStorage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(itemData);
    localStorage.setItem('cart', JSON.stringify(cart));

    alert(`${itemData.name} added to your cart!`);
  });
});

// Cart Page Functionality
const cartContainer = document.getElementById('cart-container');
const checkoutBtn = document.querySelector('.checkout-btn'); // <-- Updated to class selector

if (cartContainer) {
  function renderCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cartContainer.innerHTML = '';

    if (cart.length === 0) {
      cartContainer.innerHTML = '<p>Your cart is empty.</p>';
      return;
    }

    cart.forEach((item, index) => {
      const div = document.createElement('div');
      div.className = 'inventory-item';
      div.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <h4>${item.name}</h4>
        <p>${item.description}</p>
        <p>💰 ${item.price} Gold</p>
        <button class="remove-btn" data-index="${index}">Remove</button>
      `;
      cartContainer.appendChild(div);
    });

    // Remove item functionality
    const removeBtns = document.querySelectorAll('.remove-btn');
    removeBtns.forEach(btn => {
      btn.addEventListener('click', e => {
        const idx = parseInt(e.target.dataset.index);
        cart.splice(idx, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart(); // re-render cart after removal
      });
    });
  }

  renderCart();
}

// Checkout Functionality
if (checkoutBtn) {
  checkoutBtn.addEventListener('click', () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    if (gold < total) {
      alert('Not enough gold to complete the purchase!');
      return;
    }

    // Deduct gold
    gold -= total;
    updateGoldDisplay();

    // Add items to inventory
    const inventory = JSON.parse(localStorage.getItem('inventory')) || [];
    cart.forEach(item => inventory.push(item));
    localStorage.setItem('inventory', JSON.stringify(inventory));

    // Clear cart
    localStorage.removeItem('cart');
    alert('Purchase complete! Items added to your inventory.');

    // Re-render cart
    const renderCart = () => {
      const cartContainer = document.getElementById('cart-container');
      if (!cartContainer) return;
      const newCart = JSON.parse(localStorage.getItem('cart')) || [];
      cartContainer.innerHTML = newCart.length
        ? newCart.map(item => `
          <div class="inventory-item">
            <img src="${item.img}" alt="${item.name}">
            <h4>${item.name}</h4>
            <p>${item.description}</p>
            <p>💰 ${item.price} Gold</p>
            <button class="remove-btn">Remove</button>
          </div>`).join('')
        : '<p>Your cart is empty.</p>';
    };
    renderCart();
  });
}

// Inventory Page Functionality
const inventoryList = document.getElementById('inventory-list');
if (inventoryList) {
  const inventory = JSON.parse(localStorage.getItem('inventory')) || [];
  inventoryList.innerHTML = '';

  if (inventory.length === 0) {
    inventoryList.innerHTML = '<p>Your inventory is empty.</p>';
  } else {
    inventory.forEach(item => {
      const div = document.createElement('div');
      div.className = 'inventory-item';
      div.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <h4>${item.name}</h4>
        <p>${item.description}</p>
        <p>💰 ${item.price} Gold</p>
      `;
      inventoryList.appendChild(div);
    });
  }
}
