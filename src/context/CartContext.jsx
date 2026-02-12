import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

//  Create Provider component
export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState({});

    //  Add item
    const addItem = (id) => {
        setCart((previousCart) => {
            const newCart = { ...previousCart };
            if (newCart[id]) {
                newCart[id] = newCart[id] + 1;
            }
            else {
                newCart[id] = 1;
            }
            return newCart;
        });
    };

    // Remove item
    const removeItem = (id) => {
        setCart((previousCart) => {
            const newCart = { ...previousCart };
            if (newCart[id]) {
                if (newCart[id] > 1) {
                    newCart[id] = newCart[id] - 1;
                } else {
                    delete newCart[id];
                }
            }
            return newCart;
        });
    };

    // Calculate total counts
    let totalCount = 0;
    for (let key in cart) {
        totalCount = totalCount + cart[key];
    }

    return (
        <CartContext.Provider
            value={{
                cart,
                addItem,
                removeItem,
                totalCount
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    return useContext(CartContext);
};
