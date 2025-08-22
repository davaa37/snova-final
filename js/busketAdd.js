document.addEventListener('DOMContentLoaded', () => {
  const cartKey = 'cart';
  let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

  const cartContainer = document.getElementById('cart');

  function renderCart() {
    if (!cartContainer) return;

    if (cart.length === 0) {
      cartContainer.textContent = 'Корзина пуста';
      return;
    }

    cartContainer.innerHTML = '';

    cart.forEach((item, index) => {
      const div = document.createElement('div');
      div.style.border = '1px solid #ccc';
      div.style.margin = '5px';
      div.style.padding = '5px';
      div.style.display = 'flex';
      div.style.alignItems = 'center';
      div.style.gap = '10px';
      div.style.justifyContent = 'space-between';

      div.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
          <img src="${item.img}" alt="${item.title}" width="50" />
          <div>
            <strong>${item.title}</strong><br />
            ${item.price} <br />
            Кол-во: ${item.quantity}
          </div>
        </div>
        <button class="delete-btn" data-index="${index}">Удалить</button>
      `;

      cartContainer.appendChild(div);
    });

    // Добавляем обработчики кнопкам удаления
    cartContainer.querySelectorAll('.delete-btn').forEach(button => {
      button.addEventListener('click', () => {
        const idx = +button.dataset.index;
        cart.splice(idx, 1);
        localStorage.setItem(cartKey, JSON.stringify(cart));
        renderCart();
      });
    });
  }

  renderCart();
});
 const buttons = document.querySelectorAll('.baton');
  const cartKey = 'cart';

  let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

  function renderCart() {
    const cartContainer = document.getElementById('cart');
    if (!cartContainer) return;

    if (cart.length === 0) {
      cartContainer.textContent = 'Корзина пуста';
      return;
    }

    cartContainer.innerHTML = '';

    cart.forEach((item, index) => {
      const div = document.createElement('div');
      div.style.border = '1px solid #ccc';
      div.style.margin = '5px';
      div.style.padding = '5px';
      div.style.display = 'flex';
      div.style.alignItems = 'center';
      div.style.gap = '10px';
      div.style.justifyContent = 'space-between';

      div.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
          <img src="${item.img}" alt="${item.title}" width="50" />
          <div>
            <strong>${item.title}</strong><br />
            ${item.price} <br />
            Кол-во: ${item.quantity}
          </div>
        </div>
        <button class="delete-btn" data-index="${index}">Удалить</button>
      `;

      cartContainer.appendChild(div);
    });

    // Навешиваем обработчики на кнопки удаления
    const deleteButtons = cartContainer.querySelectorAll('.delete-btn');
    deleteButtons.forEach(button => {
      button.addEventListener('click', () => {
        const index = +button.dataset.index;
        cart.splice(index, 1);
        localStorage.setItem(cartKey, JSON.stringify(cart));
        renderCart();
      });
    });
  }

  function addToCart(product) {
    const existing = cart.find(item => item.title === product.title);
    if (existing) {
      existing.quantity += 1;
    } else {
      product.quantity = 1;
      cart.push(product);
    }
    localStorage.setItem(cartKey, JSON.stringify(cart));
    renderCart();
  }

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.card1');
      const title = card.querySelector('.info1 .logg:nth-child(2)').textContent;
      const price = card.querySelector('.info1 .logg:nth-child(1)').textContent;
      const img = card.querySelector('img').src;

      addToCart({title, price, img});
      alert(`Товар "${title}" добавлен в корзину!`);
    });
  });

  renderCart();

  
  