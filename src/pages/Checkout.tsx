import { useState } from 'react';
import { useCart } from '../context/CartContext';
import Button from '../components/ui/Button';

export default function Checkout() {
    const { items, subtotal } = useCart();
    const [paymentMethod, setPaymentMethod] = useState('paystack');

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-serif text-center mb-10">Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                {/* Shipping Form */}
                <div>
                    <h2 className="text-xl font-serif mb-6 pb-2 border-b border-gray-200">Shipping Information</h2>
                    <form className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                <input type="text" className="w-full h-12 px-4 border border-gray-400 rounded-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                <input type="text" className="w-full h-12 px-4 border border-gray-400 rounded-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input type="email" className="w-full h-12 px-4 border border-gray-400 rounded-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                            <input type="text" className="w-full h-12 px-4 border border-gray-400 rounded-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                                <input type="text" className="w-full h-12 px-4 border border-gray-400 rounded-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                                <input type="text" className="w-full h-12 px-4 border border-gray-400 rounded-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none" />
                            </div>
                        </div>

                        <h2 className="text-xl font-serif mt-10 mb-6 pb-2 border-b border-gray-200">Payment Method</h2>
                        <div className="space-y-3">
                            <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-sm cursor-pointer hover:border-primary-500">
                                <input
                                    type="radio"
                                    name="payment"
                                    value="paystack"
                                    checked={paymentMethod === 'paystack'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className="text-primary-600 focus:ring-primary-500"
                                />
                                <span className="font-medium">Pay with Paystack</span>
                            </label>
                            <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-sm cursor-pointer hover:border-primary-500">
                                <input
                                    type="radio"
                                    name="payment"
                                    value="transfer"
                                    checked={paymentMethod === 'transfer'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className="text-primary-600 focus:ring-primary-500"
                                />
                                <span className="font-medium">Direct Bank Transfer</span>
                            </label>
                        </div>

                        <Button type="button" className="w-full mt-6" size="lg">Complete Order</Button>
                    </form>
                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 p-8 rounded-sm h-fit">
                    <h2 className="text-xl font-serif mb-6">Order Summary</h2>
                    <div className="space-y-4 mb-8">
                        {items.map((item) => (
                            <div key={`${item.id}-${item.selectedShade}`} className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-gray-200 rounded-sm overflow-hidden">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <p className="font-medium">{item.name}</p>
                                        <p className="text-gray-500">x{item.quantity} {item.selectedShade && `(${item.selectedShade})`}</p>
                                    </div>
                                </div>
                                <p className="font-medium">₦{(item.price * item.quantity).toLocaleString()}</p>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-3 border-t border-gray-200 pt-6 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Subtotal</span>
                            <span className="font-medium">₦{subtotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Shipping</span>
                            <span className="font-medium">₦2,000</span>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 pt-6 mt-6">
                        <div className="flex justify-between text-lg font-bold">
                            <span>Total</span>
                            <span>₦{(subtotal + 2000).toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
