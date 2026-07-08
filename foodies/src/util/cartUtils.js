export const calculateCartTotals = (cartItems, quantities) => {
    //calculations
    const subTotal = cartItems.reduce((acc , food) => acc + food.price * quantities[food.id], 0);
    const shipping = subTotal === 0 ? 0.0 : 10;
    const tax = subTotal*0.1; //10%
    const grandTotal = subTotal + shipping + tax;

    return {subTotal, shipping, tax, grandTotal};
}