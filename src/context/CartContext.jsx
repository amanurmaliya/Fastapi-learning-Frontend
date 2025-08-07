import {useState, useContext, createContext} from "react";

const cartContext = createContext()

const CartProvider = ({children}) => {

    const [cart,setCart] = useState([])

    const addToCart = (product) => {
        setCart(prev =>[...prev, product])
    }


    const clearCart = (product) => {
        setCart([])
    }

    return (
        <cartContext.Provider value={{ cart, addToCart, clearCart}}>
            {children}
        </cartContext.Provider>
    )
}


const useCart = () => useContext(cartContext)

export {CartProvider, useCart}