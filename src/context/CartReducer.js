// src/context/CartReducer.js

// Define action types
export const ACTIONS = {
  ADD_TO_CART: 'ADD_TO_CART',
  INCREMENT_QUANTITY: 'INCREMENT_QUANTITY',
  DECREMENT_QUANTITY: 'DECREMENT_QUANTITY',
  REMOVE_ITEM: 'REMOVE_ITEM',
  CLEAR_CART: 'CLEAR_CART', 
};

// The central state logic function
export const cartReducer = (state, action) => {
  switch (action.type) {
    
    case ACTIONS.ADD_TO_CART: {
      const { product } = action.payload;
      const exists = state.find(item => item.id === product.id);

      if (exists) {
        return state.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...state, { ...product, quantity: 1 }];
      }
    }

    case ACTIONS.INCREMENT_QUANTITY: {
      const { id } = action.payload;
      return state.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      );
    }
      
    case ACTIONS.DECREMENT_QUANTITY: {
      const { id } = action.payload;
      const itemToDecrement = state.find(item => item.id === id);

      if (itemToDecrement.quantity === 1) {
        return state.filter(item => item.id !== id);
      } else {
        return state.map(item =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
    }

    case ACTIONS.REMOVE_ITEM: {
      const { id } = action.payload;
      return state.filter(item => item.id !== id);
    }
    
    case ACTIONS.CLEAR_CART: { 
      return []; // Clears the cart for checkout
    }

    default:
      return state;
  }
};