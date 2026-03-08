// src/context/CartContext.js
import React, { createContext, useReducer, useEffect } from 'react';
import { cartReducer, ACTIONS } from './CartReducer.js'; // ⬅️ ADDED .js EXTENSION

// Key for local storage
const CART_STORAGE_KEY = 'eCommerceCart';

// Custom hook to initialize state from local storage and save on changes
const useLocalStorageReducer = (reducer, initialState, localStorageKey) => {
const [state, dispatch] = useReducer(reducer, initialState, (initial) => {
try {
const storedCart = localStorage.getItem(localStorageKey);
return storedCart ? JSON.parse(storedCart) : initial;
} catch (error) {
console.error("Error loading cart from local storage:", error);
return initial;
}
});

useEffect(() => {
try {
localStorage.setItem(localStorageKey, JSON.stringify(state));
} catch (error) {
console.error("Error saving cart to local storage:", error);
}
}, [state, localStorageKey]); 

return [state, dispatch];
};


// 1. Create the Context (Must be exported for the external useCart hook)
export const CartContext = createContext(); 

// 2. Create the Provider Component
export const CartProvider = ({ children }) => {
const [cartItems, dispatch] = useLocalStorageReducer(
cartReducer, 
[], // Initial state (empty array)
CART_STORAGE_KEY
);

  // --- Action Dispatchers ---

const addToCart = (product) => {
dispatch({ type: ACTIONS.ADD_TO_CART, payload: { product } });
};

const incrementQuantity = (id) => {
dispatch({ type: ACTIONS.INCREMENT_QUANTITY, payload: { id } });
};
  
const decrementQuantity = (id) => {
dispatch({ type: ACTIONS.DECREMENT_QUANTITY, payload: { id } });
};

const removeItem = (id) => {
dispatch({ type: ACTIONS.REMOVE_ITEM, payload: { id } });
};
  
const clearCart = () => { // ⬅️ NEW CLEAR CART FUNCTION
dispatch({ type: ACTIONS.CLEAR_CART });
};
  
  // The value exposed to consumers
const contextValue = {
cartItems,
addToCart,
incrementQuantity,
decrementQuantity,
removeItem,
clearCart, // ⬅️ EXPOSED
};

  // Located inside the CartProvider component, near the end:

// Your code in the screenshot (around lines 77-81):
return (
<CartContext.Provider value={contextValue}> 
{children}
</CartContext.Provider>
);
};