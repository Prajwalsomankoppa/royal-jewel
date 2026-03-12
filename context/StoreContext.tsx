import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem, Product, User, UserRole, Review, ReviewStatus, Order, Address } from '../types';
import { backend } from '../services/backend';
import { auth } from '../services/firebase';
import { onAuthStateChanged } from 'firebase/auth';

interface StoreContextType {
  user: User | null;
  authLoading: boolean;
  cart: CartItem[];
  orders: Order[];
  login: (id: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  placeOrder: (details: { paymentMethod: string, total: number, shippingAddress: Address }) => Promise<string>;
  cartTotal: number;

  // Product Management
  products: Product[];
  addProduct: (product: Product) => void;
  removeProduct: (productId: string) => void;
  updateProductPrice: (productId: string, newPrice: number) => Promise<void>;

  // Review System
  reviews: Review[];
  addReview: (productId: string, rating: number, comment: string) => void;
  moderateReview: (reviewId: string, status: ReviewStatus) => void;
  getProductReviews: (productId: string) => Review[];
  getProductRating: (productId: string) => number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  // ── Firebase Auth State Listener ──────────────────────────────────────
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const profile = await backend.getUserProfile(firebaseUser.uid);
        setUser(profile);
      } else {
        setUser(null);
      }
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // ── Initial Data Load from Firestore ──────────────────────────────────
  useEffect(() => {
    const fetchData = async () => {
      const [fetchedProducts, fetchedReviews, fetchedOrders] = await Promise.all([
        backend.getProducts(),
        backend.getReviews(),
        backend.getOrders(),
      ]);
      setProducts(fetchedProducts);
      setReviews(fetchedReviews);
      setOrders(fetchedOrders);
    };
    fetchData();
  }, []);

  // ── Auth Actions ──────────────────────────────────────────────────────

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const loggedInUser = await backend.login(email, password);
      if (loggedInUser) {
        setUser(loggedInUser);
        return true;
      }
      return false;
    } catch (e) {
      console.error("Login error", e);
      return false;
    }
  };

  const register = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const result = await backend.register(name, email, password);
      if ('error' in result) {
        return { success: false, error: result.error };
      }
      setUser(result as User);
      return { success: true };
    } catch (e) {
      console.error("Register error", e);
      return { success: false, error: 'Something went wrong. Please try again.' };
    }
  };

  const logout = async () => {
    await backend.logout();
    setUser(null);
    setCart([]);
  };

  // ── Cart Actions ──────────────────────────────────────────────────────

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === productId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // ── Order Actions ─────────────────────────────────────────────────────

  const placeOrder = async (details: { paymentMethod: string, total: number, shippingAddress: Address }): Promise<string> => {
    if (!user) {
      throw new Error('You must be logged in to place an order.');
    }

    const newOrderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: Order = {
      id: newOrderId,
      userId: user.id,
      customerName: user.name,
      date: new Date().toLocaleString(),
      items: [...cart],
      total: details.total,
      paymentMethod: details.paymentMethod,
      status: 'Processing',
      shippingAddress: details.shippingAddress
    };
    
    await backend.placeOrder(newOrder);
    setOrders(prev => [newOrder, ...prev]);
    return newOrderId;
  };

  // ── Product Management ────────────────────────────────────────────────

  const addProduct = async (product: Product) => {
    await backend.addProduct(product);
    setProducts(prev => [...prev, product]);
  };

  const removeProduct = async (productId: string) => {
    await backend.removeProduct(productId);
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  const updateProductPrice = async (productId: string, newPrice: number) => {
    await backend.updateProductPrice(productId, newPrice);
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, price: newPrice } : p));
  };

  // ── Review Logic ──────────────────────────────────────────────────────

  const addReview = async (productId: string, rating: number, comment: string) => {
    if (!user) return;
    const newReview: Review = {
      id: 'r' + Date.now(),
      productId,
      userId: user.id,
      userName: user.name,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0],
      status: 'pending', 
    };
    await backend.addReview(newReview);
    setReviews((prev) => [newReview, ...prev]);
  };

  const moderateReview = async (reviewId: string, status: ReviewStatus) => {
    await backend.moderateReview(reviewId, status);
    if (status === 'rejected') {
      setReviews((prev) => prev.filter(r => r.id !== reviewId));
    } else {
      setReviews((prev) => prev.map(r => r.id === reviewId ? { ...r, status } : r));
    }
  };

  const getProductReviews = (productId: string) => {
    return reviews.filter(r => r.productId === productId && r.status === 'approved');
  };

  const getProductRating = (productId: string) => {
    const productReviews = getProductReviews(productId);
    if (productReviews.length === 0) return 0;
    const sum = productReviews.reduce((acc, r) => acc + r.rating, 0);
    return Number((sum / productReviews.length).toFixed(1));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{ 
        user, authLoading, cart, orders, login, register, logout, addToCart, removeFromCart, updateQuantity, clearCart, placeOrder, cartTotal,
        products, addProduct, removeProduct, updateProductPrice,
        reviews, addReview, moderateReview, getProductReviews, getProductRating,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};