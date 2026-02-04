import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Product } from '../types';

export interface CartItem extends Product {
    quantity: number;
    selectedShade?: string;
}

interface CartContextType {
    items: CartItem[];
    addItem: (product: Product, quantity: number, shade?: string) => void;
    removeItem: (productId: string, shade?: string) => void;
    updateQuantity: (productId: string, quantity: number, shade?: string) => void;
    clearCart: () => void;
    totalItems: number;
    subtotal: number;
    toggleCart: () => void;
    isCartOpen: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Hydrate from local storage (mock implementation, adding persistence would be good)
    useEffect(() => {
        const saved = localStorage.getItem('cart');
        if (saved) {
            try {
                setItems(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse cart", e);
            }
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(items));
    }, [items]);

    const addItem = (product: Product, quantity: number, shade?: string) => {
        setItems((prev) => {
            const existing = prev.find(item => item.id === product.id && item.selectedShade === shade);
            if (existing) {
                return prev.map(item =>
                    item.id === product.id && item.selectedShade === shade
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prev, { ...product, quantity, selectedShade: shade }];
        });
        setIsCartOpen(true);
    };

    const removeItem = (productId: string, shade?: string) => {
        setItems((prev) => prev.filter(item => !(item.id === productId && item.selectedShade === shade)));
    };

    const updateQuantity = (productId: string, quantity: number, shade?: string) => {
        if (quantity < 1) return;
        setItems((prev) =>
            prev.map(item =>
                item.id === productId && item.selectedShade === shade
                    ? { ...item, quantity }
                    : item
            )
        );
    };

    const clearCart = () => setItems([]);
    const toggleCart = () => setIsCartOpen(!isCartOpen);

    const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems, subtotal, toggleCart, isCartOpen }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
