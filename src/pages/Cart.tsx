import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Button from '../components/ui/Button';
import { Trash2, Minus, Plus, ArrowLeft } from 'lucide-react';

export default function Cart() {
    const { items, removeItem, updateQuantity, subtotal } = useCart();

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h1 className="text-3xl font-serif mb-6">Your Bag is Empty</h1>
                <p className="text-gray-500 mb-8">Looks like you haven't added any treats yet.</p>
                <Link to="/shop">
                    <Button>Start Shopping</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-serif mb-10 text-center">Your Shopping Bag</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-8">
                    {items.map((item) => (
                        <div key={`${item.id}-${item.selectedShade}`} className="flex gap-6 border-b border-gray-100 pb-6">
                            <div className="w-24 h-32 bg-gray-100 rounded-sm overflow-hidden flex-shrink-0">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>

                            <div className="flex-1 flex flex-col justify-between">
                                <div>
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-lg font-serif font-medium">
                                            <Link to={`/product/${item.id}`} className="hover:text-primary-600">{item.name}</Link>
                                        </h3>
                                        <p className="font-medium">₦{(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                    <p className="text-sm text-gray-500 mt-1">{item.category}</p>
                                    {item.selectedShade && (
                                        <div className="flex items-center mt-2 text-sm text-gray-600">
                                            <span className="mr-2">Shade: {item.selectedShade}</span>
                                            <span className="w-3 h-3 rounded-full border border-gray-200" style={{ backgroundColor: item.shades?.find(s => s.name === item.selectedShade)?.hex }}></span>
                                        </div>
                                    )}
                                </div>

                                <div className="flex justify-between items-center mt-4">
                                    <div className="flex items-center border border-gray-300 rounded-sm h-8 w-24">
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedShade)} className="w-8 h-full flex items-center justify-center hover:bg-gray-50"><Minus size={14} /></button>
                                        <span className="flex-1 text-center text-sm font-medium">{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedShade)} className="w-8 h-full flex items-center justify-center hover:bg-gray-50"><Plus size={14} /></button>
                                    </div>

                                    <button
                                        onClick={() => removeItem(item.id, item.selectedShade)}
                                        className="text-gray-400 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                    <Link to="/shop" className="inline-flex items-center text-sm text-gray-500 hover:text-primary-600 font-medium mt-4">
                        <ArrowLeft size={16} className="mr-2" />
                        Continue Shopping
                    </Link>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-gray-50 p-6 rounded-sm sticky top-24">
                        <h2 className="text-xl font-serif mb-6">Order Summary</h2>

                        <div className="space-y-4 mb-6 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Subtotal</span>
                                <span className="font-medium">₦{subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Shipping</span>
                                <span className="text-gray-500 italic">Calculated at checkout</span>
                            </div>
                        </div>

                        <div className="border-t border-gray-200 pt-4 mb-8">
                            <div className="flex justify-between text-lg font-medium">
                                <span>Total</span>
                                <span>₦{subtotal.toLocaleString()}</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-1">Including VAT</p>
                        </div>

                        <Link to="/checkout" className="block">
                            <Button className="w-full">Proceed to Checkout</Button>
                        </Link>

                        <div className="mt-6 text-xs text-center text-gray-400">
                            <p>Secure Checkout by Paystack / Flutterwave</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
