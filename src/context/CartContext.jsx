import { createContext, useContext, useReducer } from "react";

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD": {
      const item = state.find(i => i.id === action.payload.id);
      if (item) {
        return state.map(i =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...state, { ...action.payload, qty: 1 }];
    }

    case "REMOVE":
      return state.filter(i => i.id !== action.payload);

    case "UPDATE_QTY":
      return state.map(i =>
        i.id === action.payload.id
          ? { ...i, qty: action.payload.qty }
          : i
      );

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
