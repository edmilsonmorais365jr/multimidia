const menu = document.querySelector("#cardapio")
const cardItems = document.querySelector("#card-items")
const cardTotal = document.querySelector("#card-total")
const checkout = document.querySelector("#check-out")
const cardModal = document.querySelector("#card-modal")
const openCarrinho = document.querySelector("#carrinho")
const closeCarrinho = document.querySelector("#close")
const continueShopping = document.querySelector("#cancel-cart")
const cardCount = document.querySelector("#card-count")
const address = document.querySelector("#address")
const addressWarning = document.querySelector("#address-worn")
const statusContainer = document.querySelector("#data-span")
const statusText = document.querySelector("#status-text")
const currentYear = document.querySelector("#current-year")
const money = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
})

let cart = []
let lastFocusedElement

openCarrinho.addEventListener("click", () => {
    lastFocusedElement = document.activeElement
    renderCart()
    cardModal.classList.add("is-visible")
    cardModal.setAttribute("aria-hidden", "false")
    document.body.classList.add("modal-open")
    closeCarrinho.focus()
})

function closeCart() {
    cardModal.classList.remove("is-visible")
    cardModal.setAttribute("aria-hidden", "true")
    document.body.classList.remove("modal-open")
    if (lastFocusedElement) lastFocusedElement.focus()
}

cardModal.addEventListener("click", (event) => {
    if (event.target === cardModal || event.target === closeCarrinho || closeCarrinho.contains(event.target) || event.target === continueShopping) {
        closeCart()
        return
    }

    const removeButton = event.target.closest(".remove-item-list")
    if (removeButton) removeItem(removeButton.dataset.name)
})

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && cardModal.classList.contains("is-visible")) closeCart()
})

menu.addEventListener("click", (event) => {
    const button = event.target.closest(".add-to-card-btn")
    if (!button) return

    const name = button.dataset.name
    const price = Number(button.dataset.price)
    if (!name || !Number.isFinite(price) || price < 0) return

    addToCart(name, price)
})

function addToCart(name, price) {
    const item = cart.find((entry) => entry.name === name)
    if (item) {
        item.quantity += 1
    } else {
        cart.push({ name, price, quantity: 1 })
    }
    renderCart()
}

function renderCart() {
    cardItems.replaceChildren()
    let total = 0
    let quantity = 0

    if (cart.length === 0) {
        const emptyMessage = document.createElement("p")
        emptyMessage.className = "cart-empty"
        emptyMessage.textContent = "Seu carrinho está vazio. Que tal escolher um burger?"
        cardItems.appendChild(emptyMessage)
    }

    cart.forEach((item) => {
        total += item.price * item.quantity
        quantity += item.quantity

        const row = document.createElement("div")
        row.className = "cart-row"

        const details = document.createElement("div")
        const name = document.createElement("p")
        name.className = "cart-row-name"
        name.textContent = item.name

        const meta = document.createElement("p")
        meta.className = "cart-row-meta"
        meta.textContent = `${item.quantity} × ${money.format(item.price)}`

        const removeButton = document.createElement("button")
        removeButton.className = "remove-item-list"
        removeButton.type = "button"
        removeButton.dataset.name = item.name
        removeButton.textContent = "Remover"
        removeButton.setAttribute("aria-label", `Remover uma unidade de ${item.name}`)

        details.append(name, meta)
        row.append(details, removeButton)
        cardItems.appendChild(row)
    })

    cardTotal.textContent = money.format(total)
    cardCount.textContent = quantity
    openCarrinho.setAttribute("aria-label", `Abrir carrinho, ${quantity} ${quantity === 1 ? "item" : "itens"}`)
}

function removeItem(name) {
    const itemIndex = cart.findIndex((entry) => entry.name === name)
    if (itemIndex === -1) return

    if (cart[itemIndex].quantity > 1) {
        cart[itemIndex].quantity -= 1
    } else {
        cart.splice(itemIndex, 1)
    }
    renderCart()
}

address.addEventListener("input", () => {
    if (address.value.trim()) {
        address.classList.remove("has-error")
        addressWarning.classList.remove("is-visible")
    }
})

checkout.addEventListener("click", () => {
    if (!isRestaurantOpen()) {
        alert("Restaurante fechado no momento. Nosso horário é todos os dias, das 8h às 22h.")
        return
    }

    if (cart.length === 0) return

    const deliveryAddress = address.value.trim()
    if (!deliveryAddress) {
        addressWarning.classList.add("is-visible")
        address.classList.add("has-error")
        address.focus()
        return
    }

    const orderLines = cart.map((item) => `${item.name} — ${item.quantity}x — ${money.format(item.price * item.quantity)}`)
    const message = [
        "Olá! Gostaria de fazer este pedido:",
        ...orderLines,
        `Total: ${money.format(cart.reduce((sum, item) => sum + item.price * item.quantity, 0))}`,
        `Endereço de entrega: ${deliveryAddress}`
    ].join("\n")

    window.open(`https://wa.me/952011353?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer")
    cart = []
    address.value = ""
    addressWarning.classList.remove("is-visible")
    address.classList.remove("has-error")
    renderCart()
    closeCart()
})

function isRestaurantOpen() {
    const hour = new Date().getHours()
    return hour >= 8 && hour < 22
}

function updateOpenStatus() {
    const open = isRestaurantOpen()
    statusContainer.classList.toggle("is-open", open)
    statusContainer.classList.toggle("is-closed", !open)
    statusText.textContent = open ? "Aberto agora · até às 22h" : "Fechado agora · abre às 08h"
}

renderCart()
updateOpenStatus()
currentYear.textContent = new Date().getFullYear()
