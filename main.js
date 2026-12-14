import { fetchProducts } from "./api.js";
import { loadToCart, saveToCart } from "./storage.js";
import { renderCart, renderCatalog } from "./render.js";

const filtersBox = document.getElementById("filters-box")
const searchInput = document.getElementById("search-input")
const cardsBox = document.getElementById("cards-box")
const cartBox = document.getElementById("cart-box")

const state = {
    error: null,
    isLoading: false,
    search: "",
    filter: "all",
    cart: loadToCart(),
    products: []
}

function getFilteredProducts() {
    let result = state.products

    if (state.filter !== "all") {
        result = result.filter(p => p.category === state.filter)
    }

    const query = state.search.trim().toLowerCase()
    if (query !== "") {
        result = result.filter(b => b.title.toLowerCase().includes(query))
    }

    return result
}

function updateCatalog() {
    renderCatalog(getFilteredProducts(), {
        error: state.error,
        isLoading: state.isLoading
    })
}

function updateCart() {
    saveToCart(state.cart)
    renderCart(state.cart)
}

function addToCart(id) {
    const product = state.products.find(p => p.id === id)
    if (!product) return

    const existing = state.cart.find(b => b.id === id)
    if (existing) {
        existing.qty += 1
    } else {
        state.cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            qty: 1
        })
    }
    updateCart()
}

function removeFromCart(id) {
    state.cart = state.cart.filter(p => p.id !== id)
    updateCart()
}

filtersBox.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn")
    if (!btn) return

    filtersBox.querySelector(".active")?.classList.remove("active")
    btn.classList.add("active")

    state.filter = btn.dataset.filter
    updateCatalog()
})

searchInput.addEventListener("input", (e) => {
    state.search = e.target.value

    updateCatalog()
})

cardsBox.addEventListener("click", (e) => {
    const btn = e.target.closest(".add-btn")
    if (!btn) return

    addToCart(Number(btn.dataset.id))
})

cartBox.addEventListener("click", (e) => {
    const btn = e.target.closest(".remove-btn")
    if (!btn) return

    removeFromCart(Number(btn.dataset.id))
})

async function init() {
    renderCart(state.cart)
    state.isLoading = true
    state.error = null
    updateCatalog()

    try {
        state.products = await fetchProducts()
    } catch (error) {
        state.error = error.message
    } finally {
        state.isLoading = false
        updateCatalog()
    }
}

init()