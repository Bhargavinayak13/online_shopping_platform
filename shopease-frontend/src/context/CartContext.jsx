import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { cartAPI, wishlistAPI } from '../api/services';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState(null);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated()) return;
    try {
      const { data } = await cartAPI.get();
      setCart(data.data);
    } catch {
      setCart(null);
    }
  }, [isAuthenticated]);

  const fetchWishlistCount = useCallback(async () => {
    if (!isAuthenticated()) return;
    try {
      const { data } = await wishlistAPI.getCount();
      setWishlistCount(data.data.count);
    } catch {
      setWishlistCount(0);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated()) {
      fetchCart();
      fetchWishlistCount();
    } else {
      setCart(null);
      setWishlistCount(0);
    }
  }, [isAuthenticated, fetchCart, fetchWishlistCount]);

  const addToCart = async (productId, quantity = 1) => {
    setLoading(true);
    try {
      const { data } = await cartAPI.add({ productId, quantity });
      setCart(data.data);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    const { data } = await cartAPI.update(productId, quantity);
    setCart(data.data);
  };

  const removeFromCart = async (productId) => {
    const { data } = await cartAPI.remove(productId);
    setCart(data.data);
  };

  const refreshWishlistCount = async () => {
    await fetchWishlistCount();
  };

  const cartCount = cart?.itemCount || 0;

  return (
    <CartContext.Provider value={{
      cart, cartCount, wishlistCount, loading,
      addToCart, updateQuantity, removeFromCart,
      fetchCart, refreshWishlistCount,
    }}>
      {children}
    </CartContext.Provider>
  );
};
