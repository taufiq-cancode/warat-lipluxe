import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import Button from '../components/ui/Button';
import { useCart } from '../context/CartContext';
import { Star, Minus, Plus, Heart, ShoppingBag, Check } from 'lucide-react';
import clsx from 'clsx';
import type { Product } from '../types';

export default function ProductPage() {
    const { id } = useParams<{ id: string }>();
    const { addItem } = useCart();
    const [product, setProduct] = useState<Product | undefined>(undefined);
    const [selectedShade, setSelectedShade] = useState<string>('');
    const [quantity, setQuantity] = useState(1);
    const [activeImage, setActiveImage] = useState(0);
    const [isAdding, setIsAdding] = useState(false);
    const [added, setAdded] = useState(false);

    useEffect(() => {
        const found = PRODUCTS.find(p => p.id === id);
        setProduct(found);
        if (found?.shades && found.shades.length > 0) {
            setSelectedShade(found.shades[0].name);
        }
    }, [id]);

    if (!product) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    const handleQuantityChange = (delta: number) => {
        setQuantity(prev => Math.max(1, prev + delta));
    };

    const handleAddToCart = () => {
        setIsAdding(true);
        addItem(product, quantity, selectedShade);
        setTimeout(() => {
            setIsAdding(false);
            setAdded(true);
            setTimeout(() => setAdded(false), 2000);
        }, 500);
    };

    return (
        <div className="container mx-auto px-4 py-12">
            {/* Breadcrumbs */}
            <nav className="text-sm text-gray-500 mb-8 font-medium space-x-2">
                <Link to="/" className="hover:text-primary-600">Home</Link>
                <span>/</span>
                <Link to="/shop" className="hover:text-primary-600">Shop</Link>
                <span>/</span>
                <span className="text-secondary">{product.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                {/* Gallery */}
                <div className="space-y-4">
                    <div className="aspect-[4/5] bg-gray-100 rounded-sm overflow-hidden">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    {/* Thumbnails (Mocked since we only have 1 image per product in dummy data) */}
                    <div className="grid grid-cols-4 gap-4">
                        {[0, 1, 2, 3].map((i) => (
                            <button
                                key={i}
                                className={clsx("aspect-square bg-gray-100 rounded-sm overflow-hidden border-2 transition-colors", activeImage === i ? "border-primary-500" : "border-transparent hover:border-gray-200")}
                                onClick={() => setActiveImage(i)}
                            >
                                <img src={product.image} alt="Thumbnail" className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div>
                    <h1 className="text-3xl lg:text-4xl font-serif text-secondary mb-2">{product.name}</h1>
                    <div className="flex items-center space-x-2 mb-4">
                        <div className="flex text-primary-500">
                            {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="currentColor" />)}
                        </div>
                        <span className="text-sm text-gray-500">(12 Reviews)</span>
                    </div>

                    <p className="text-2xl font-medium mb-6">₦{product.price.toLocaleString()}</p>

                    <p className="text-gray-600 leading-relaxed mb-8">
                        {product.description} infused with hydrating oils to ensure comfortable wear all day long.
                    </p>

                    <hr className="border-gray-200 my-8" />

                    {/* Shades */}
                    {product.shades && product.shades.length > 0 && (
                        <div className="mb-8">
                            <h3 className="text-sm font-medium uppercase tracking-wide mb-3">Shade: <span className="text-gray-500 normal-case">{selectedShade}</span></h3>
                            <div className="flex flex-wrap gap-3">
                                {product.shades.map((shade) => (
                                    <button
                                        key={shade.name}
                                        onClick={() => setSelectedShade(shade.name)}
                                        title={shade.name}
                                        className={clsx(
                                            "w-8 h-8 rounded-full border-2 focus:outline-none transition-transform hover:scale-110",
                                            selectedShade === shade.name ? "border-primary-600 ring-2 ring-primary-100 ring-offset-2" : "border-transparent"
                                        )}
                                        style={{ backgroundColor: shade.hex }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-8">
                        <div className="flex items-center border border-gray-300 rounded-sm h-11 w-32">
                            <button onClick={() => handleQuantityChange(-1)} className="w-10 h-full flex items-center justify-center hover:bg-gray-50"><Minus size={16} /></button>
                            <span className="flex-1 text-center font-medium">{quantity}</span>
                            <button onClick={() => handleQuantityChange(1)} className="w-10 h-full flex items-center justify-center hover:bg-gray-50"><Plus size={16} /></button>
                        </div>
                        <Button
                            size="md"
                            className="flex-1 flex items-center justify-center gap-2"
                            onClick={handleAddToCart}
                            disabled={isAdding}
                        >
                            {added ? <Check size={20} /> : <ShoppingBag size={20} />}
                            {isAdding ? 'Adding...' : added ? 'Added to Bag' : 'Add to Cart'}
                        </Button>
                        <button className="h-11 w-11 flex items-center justify-center border border-gray-300 rounded-sm hover:border-primary-500 hover:text-primary-500 transition-colors">
                            <Heart size={20} />
                        </button>
                    </div>

                    <div className="space-y-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                            <span>In Stock, ready to ship</span>
                        </div>
                        <p>Free shipping on orders over ₦50,000</p>
                    </div>

                    {/* Accordions (Mocked) */}
                    <div className="mt-12 space-y-4">
                        <details className="group border-b border-gray-200 pb-4">
                            <summary className="flex justify-between items-center cursor-pointer font-serif font-medium list-none">
                                Ingredients
                                <Plus size={16} className="transition-transform group-open:rotate-45" />
                            </summary>
                            <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                                Ricinus Communis (Castor) Seed Oil, Octyldodecanol, Candelilla Cera, ...
                            </p>
                        </details>
                        <details className="group border-b border-gray-200 pb-4">
                            <summary className="flex justify-between items-center cursor-pointer font-serif font-medium list-none">
                                How to Use
                                <Plus size={16} className="transition-transform group-open:rotate-45" />
                            </summary>
                            <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                                Apply directly to lips starting from the center and working outwards.
                            </p>
                        </details>
                    </div>

                </div>
            </div>
        </div>
    );
}
