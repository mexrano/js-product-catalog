// https://dummyjson.com/products
const API_URL = "https://dummyjson.com/products"

export async function fetchProducts() {
    const response = await fetch(API_URL)
    if (!response.ok) {
        throw new Error(`Ошибка ${response.status}`)
    }

    const data = await response.json()
    return data.products
}