const STORAGE_KEY = "cart"

export function loadToCart() {
    try {
        const data = localStorage.getItem(STORAGE_KEY)
        if (!data) return []

        const parsed = JSON.parse(data)
        return Array.isArray(parsed) ? parsed : []
    } catch (error) {
        return []
    }
}

export function saveToCart(item) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(item))
}