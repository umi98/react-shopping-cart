import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const storedCart = localStorage.getItem('cart');
    return storedCart ? JSON.parse(storedCart) : []
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const add = (item, quantity) => {
    const findItem = cart.find(i => i.id === item.id);
    if (findItem) {
      setCart(cart.map(cartItem => {
        cartItem.id === item.id ? {...cartItem, quantity: cartItem.quantity + quantity} : cartItem
      }))
    } else {
      setCart([...cart, { ...item, quantity}]);
    }
  };

  const remove = (id) => {
    setCart(cart.filter(item => item.id !== id));
  }

  const empty = () => {
    setCart([])
  }

  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const value = {
    cart,
    add,
    remove,
    empty,
    totalPrice
  }

  return (
    <CartContext.Provider value={ value }>
      { children }
    </CartContext.Provider>
  )
}