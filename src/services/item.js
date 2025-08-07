//Casos de uso dos items
//1-criar item com subtotal cálculado 
async function createItem(name, price, quantity) {
    return {
        name,
        price,
        quantity,
        subtotal: () => price * quantity,
    };
};

export default createItem;