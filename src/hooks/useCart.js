// src/hooks/useCart.js
import { useContext } from 'react';
import { CartContext } from '../context/CartContext.js'; // ⬅️ ADDED .js EXTENSION

// The custom hook for easier consumption
export const useCart = () => useContext(CartContext);