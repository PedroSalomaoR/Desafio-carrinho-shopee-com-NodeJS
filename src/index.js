import createItem from "./services/item.js";
import * as cartService from "./services/cart.js"

const cart = [];
const wishList = [];

console.log("Welcome to the your shopee Cart!");

//precisa ter o await para funcionar, pois o js roda tudo ao mesmo tempo, por isso o await é usado, para a função createItem rodar
const item1 = await createItem("Notebook Dell", 2589.99, 1);
const item2 = await createItem("Headset Apple", 259.99, 4);

//add 2 itens no carrinho
await cartService.addItem(cart, item1);
await cartService.addItem(cart, item2);

//removendo um item
await cartService.removeItem(cart, item2);
//mostrando o carrinho 
await cartService.displayCart(cart);

//deletei dois itens no carrinho 
//await cartService.deleteItem(cart, item2.name);
//await cartService.deleteItem(cart, item1.name);

await cartService.calculateTotal(cart);
