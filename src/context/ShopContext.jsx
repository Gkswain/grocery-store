import { categories } from "../assets/assets";
import { products } from "../assets/assets";
import { createContext } from "react";

export const ShopContext = createContext();

const ShopContextProvider = ({children}) => {
    const currency = "₹";
    const deliveryFee = 15;

    const value = {
        categories, products, currency, deliveryFee
    }
    
    return (
        <ShopContext.Provider value={value}>
            {children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;
