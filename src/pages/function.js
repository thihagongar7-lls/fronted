export const AddtoCart = (product,quantity) => {
        const addproduct ={...product,'quantity':quantity}
        const Cart = localStorage.getItem('cart');
        if(Cart != null){
            const cart = JSON.parse(Cart);
            cart.push(addproduct)
            localStorage.setItem('cart',JSON.stringify(cart))
        }else{
        const cart = [addproduct]
        localStorage.setItem('cart',JSON.stringify(cart))
        }
        window.dispatchEvent(new Event('storage'))
    }