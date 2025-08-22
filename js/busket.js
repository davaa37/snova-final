// Загружаем корзину из localStorage или создаем пустую
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Функция добавления товара
function addToCart(img, title, price) {
  const product = { img, title, price };

  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));

  alert(`${title} добавлен в корзину ✅`);
}

// Собираем все кнопки
document.querySelectorAll(".baton").forEach((button, index) => {
  button.addEventListener("click", () => {
    const card = button.closest(".card1"); // ищем родительскую карточку

    const img = card.querySelector("img").src;
    const title = card.querySelector(".title").textContent;
    const price = card.querySelector(".price").textContent;

    addToCart(img, title, price);
  });
});
