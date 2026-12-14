const countText = document.getElementById("count-text")
const cardsBox = document.getElementById("cards-box")
const cartBox = document.getElementById("cart-box")
const totalText = document.getElementById("total-text")

export function renderCatalog(products, { isLoading, error }) {
    if (isLoading) {
        countText.textContent = ""
        cardsBox.innerHTML = `<p>Загрузка...</p>`
        return
    }

    if (error) {
        countText.textContent = ""
        cardsBox.innerHTML = `<p class="status-text error">${error}</p>`
        return
    }

    countText.textContent = `Найдено: ${products.length}`

    if (products.length === 0) {
        cardsBox.innerHTML = `<p>Ничего не найдено</p>`
        return
    }

    cardsBox.innerHTML = products.map(p => `
    <div class="card">
        <img class="card-img" src="${p.thumbnail}" alt="${p.title}">
        <h3 class="card-title">${p.title}</h3>
        <p class="card-meta">$${p.price}</p>
        <button class="add-btn" data-id="${p.id}">В корзину</button>
    </div>
`).join("")
}

export function renderCart(cart) {
    if (cart.length === 0) {
        cartBox.innerHTML = `<p>В корзине пусто.</p>`
        totalText.textContent = `Итого: 0.00$`
        return
    }

    cartBox.innerHTML = cart.map(p => `
        <div>
        <h3>${p.title}</h3>
        <p>${p.price} × ${p.qty}</p>
        <button class="remove-btn" data-id="${p.id}">Удалить</button>
        </div>
        `).join("")

    const result = cart.reduce((sum, item) => sum + Number(item.price) * item.qty, 0)
    totalText.textContent = `Итого: ${result.toFixed(2)}`
}