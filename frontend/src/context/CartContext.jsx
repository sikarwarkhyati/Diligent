import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'INITIALIZE':
      return action.payload;
    case 'ADD_ITEM': {
      const existing = state.find((item) => item._id === action.payload._id);
      const desiredQuantity = Number.isFinite(action.payload.quantity) ? action.payload.quantity : 1;
      const stockLimit = action.payload.stock ?? Number.POSITIVE_INFINITY;
      const nextQuantity = Math.max(1, Math.min(desiredQuantity, stockLimit));
      if (existing) {
        return state.map((item) =>
          item._id === action.payload._id
            ? {
                ...item,
                quantity: Math.min(item.quantity + nextQuantity, stockLimit)
              }
            : item
        );
      }
      return [...state, { ...action.payload, quantity: nextQuantity }];
    }
    case 'REMOVE_ITEM':
      return state.filter((item) => item._id !== action.payload);
    case 'UPDATE_QUANTITY':
      return state.map((item) =>
        item._id === action.payload._id
          ? {
              ...item,
              quantity: Math.max(
                1,
                Math.min(
                  Number.isFinite(action.payload.quantity) ? action.payload.quantity : item.quantity,
                  item.stock ?? Number.POSITIVE_INFINITY
                )
              )
            }
          : item
      );
    case 'CLEAR_CART':
      return [];
    default:
      return state;
  }
};

const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, []);

  useEffect(() => {
    const storedCart = localStorage.getItem('diligent-cart');
    if (storedCart) {
      dispatch({ type: 'INITIALIZE', payload: JSON.parse(storedCart) });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('diligent-cart', JSON.stringify(state));
  }, [state]);

  const contextValue = useMemo(
    () => ({
      cartItems: state,
      addItem: (item, quantity = 1) =>
        dispatch({ type: 'ADD_ITEM', payload: { ...item, quantity } }),
      removeItem: (id) => dispatch({ type: 'REMOVE_ITEM', payload: id }),
      updateQuantity: (id, quantity) =>
        dispatch({ type: 'UPDATE_QUANTITY', payload: { _id: id, quantity } }),
      clearCart: () => dispatch({ type: 'CLEAR_CART' })
    }),
    [state]
  );

  return <CartContext.Provider value={contextValue}>{children}</CartContext.Provider>;
};

const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export { CartProvider, useCart };
