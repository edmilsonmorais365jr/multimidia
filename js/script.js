
const  menu = document.querySelector("#menu")
const  cardItems = document.querySelector("#card-items")
const  cardTotal = document.querySelector("#card-total")
const  checkout = document.querySelector("#check-out")
const  cardModal = document.querySelector("#card-modal")
const openCarrinho = document.querySelector("#carrinho")
const Closecarrinho = document.querySelector("#close")
const cardCount = document.querySelector("#card-count")
const address = document.querySelector("#address")
const addressWorn = document.querySelector("#address-worn")
const spanItem = document.querySelector(".span-item")

let cart = []

openCarrinho.addEventListener("click", ()=>{
    listaCart()
    cardModal.style.display="flex"
})


cardModal.addEventListener("click", (event)=>{

    if(event.target === cardModal) {
        cardModal.style.display="none"
    }else
    if(event.target === Closecarrinho) {
        cardModal.style.display="none"
    }else
    if(event.target.classList.contains("remove-item-list")){
        const name = event.target.getAttribute("data-name")
        //cart.findIndex()
        remove(name)
    }

})

menu.addEventListener("click", (event)=>{
    
    let parentButton = event.target.closest(".add-to-card-btn")
    if(parentButton){
        const name = parentButton.getAttribute("data-name")
        const price = parseFloat(parentButton.getAttribute("data-price"))

       addCard(name, price)
    }
    
})

function addCard(name, price) {
    const verifdata = cart.find(items => items.name === name)
    
    if(!verifdata){
    cart.push({
        name,
        price,
        quant:1,
    })
    }else{
        verifdata.quant+=1
    }

    listaCart()
}

function listaCart() {
    cardItems.innerHTML=""
    let total = 0
   
    

    cart.forEach(items =>{

        const div = document.createElement("div")

        div.classList.add("flex", "Justify-between", "mb-4", "flex-col")

        div.innerHTML=`
        <div class="flex items-center justify-between">
            <div>
                <p class="font-medium">${items.name}</p>
                <p> Qtd: ${items.quant}</p>
                <p font-medium mt-2>R$ ${items.price.toFixed(2)}</p>
            </div>

            <div>
               <button class="remove-item-list text-red-600" data-name ="${items.name}">Remover</button>     
            </div>


        </div>
    `
    total += items.price*items.quant
   cardTotal.innerHTML = total.toLocaleString("pt-AO",{
    style: "currency",
    currency:"ANG"

   })
 cardCount.textContent = cart.length 
    cardItems.appendChild(div)
    
    })
   
}

function remove(name){
    const index = cart.findIndex(item => item.name === name)
     
    if( index != -1){
        const item = cart[index]
         console.log(item)
         if(item.quant > 1){
            item.quant -= 1 
            listaCart()
            return
         }
         cart.splice(index, 1)                                                 
         listaCart();
    }

}
address.addEventListener("input",(event)=>{
    let inputValue = event.target.value
    if(inputValue !=""){
        address.classList.remove("border-red-500")
    } 
})

checkout.addEventListener("click",()=>{
    const isOpen = checkOpen()
    if(!isOpen){
        alert("Restaurante fechado!")
        return
    }


    if(cart.length === 0) return
    if(address.value===""){
    addressWorn.classList.remove("hidden")
    address.classList.add("border-red-500")
    return
    }

    const cartItem = cart.map((item)=>  {
        return(
           `${item.name} Quantidade :  ${item.quant}  Preço : ${item.price} `
        )  
    }).join(" / ")

    const message = encodeURIComponent(cartItem)
    const phone = "952011353"
       console.log(cartItem)
       window.open(`https://wa.me/${phone}?text=${message} Endereco: ${address.value}`, "_blank")
       cart = []
})
function checkOpen() {
    const data = new Date()
    const horas = data.getHours()
    return horas >= 18 && horas < 22  
}


const dataOpen = document.querySelector("#data-span")
const isOpen = checkOpen()

if(!isOpen){
    spanItem.classList.remove("bg-red-600")
    spanItem.classList.add("bg-green-600")
   
}else{
    spanItem.classList.remove("bg-green-600")
    spanItem.classList.add("bg-red-600")
}

