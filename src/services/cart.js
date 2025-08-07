//Quais ações meu carrinho pode fazer?
//casos de uso:

//1-add item
async function addItem(userCart, item) {
    userCart.push(item);
};

//2-deletar item do carrinho
async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name);
    
    if (index !== -1) {
        userCart.splice(index, 1);
    };
};

//3-remover /diminuir um item 
async function removeItem(userCart, item) {
    //encontrando o indice
    const indexFound = userCart.findIndex((p) => p.name === item.name);
    
    // caso não encontre
    if (indexFound == -1) {
        console.log("Item não encontrado");
        return;
    }

    //item > 1 subtrair um item
    if (userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity -= 1
        return;
    }

    //caso o item seja = 1, delete o item
    if (userCart[indexFound].quantity == 1) {
        userCart.splice(indexFound, 1);
        return;
    }
};

//4-mostrar o que tem no carrinho
async function displayCart(userCart) {
    console.log("\nShopee cart list:");
    userCart.forEach((item, index) => { 
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} |  ${item.quantity}X | Subtotal = ${item.quantity * item.price}`);
    });
};

//5-cálcular o total do carrinho
async function calculateTotal(userCart) {
    console.log("\nshopee Cart total is:");

    const result = userCart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    console.log(`💲Total: ${result}`);
};

export {
    addItem,
    calculateTotal,
    deleteItem,
    removeItem,
    displayCart,
};
