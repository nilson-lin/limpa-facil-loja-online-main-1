
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { z } from 'zod';

// Input validation schema for product names
const productNameSchema = z.string()
  .trim()
  .min(1, 'Name required')
  .max(200, 'Name too long')
  .regex(/^[a-zA-Z0-9\s\-\.áéíóúÁÉÍÓÚâêîôûÂÊÎÔÛãõÃÕçÇ]+$/, 'Invalid characters');

const sanitizeProductName = (name: string): string => {
  try {
    return productNameSchema.parse(name);
  } catch {
    // Fallback: truncate and remove dangerous characters
    return name.substring(0, 200).replace(/[^a-zA-Z0-9\s\-\.áéíóúÁÉÍÓÚâêîôûÂÊÎÔÛãõÃÕçÇ]/g, '');
  }
};

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider = ({ children }: CartProviderProps) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (newItem: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
    // Sanitize product name before adding to cart
    const sanitizedItem = {
      ...newItem,
      name: sanitizeProductName(newItem.name)
    };

    setItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === sanitizedItem.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === sanitizedItem.id
            ? { ...item, quantity: item.quantity + (sanitizedItem.quantity || 1) }
            : item
        );
      } else {
        return [...prevItems, { ...sanitizedItem, quantity: sanitizedItem.quantity || 1 }];
      }
    });
  };

  const removeItem = (id: number) => {
    setItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  const value: CartContextType = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
