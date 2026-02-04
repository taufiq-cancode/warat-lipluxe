import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import Button from '../ui/Button';
import { useCart } from '../../context/CartContext';
import { ShoppingBag } from 'lucide-react';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addItem } = useCart();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigating if wrapped in Link (though button is separate usually)
        addItem(product, 1);
    };

    return (
        <div className="group relative">
            <div className="aspect-[3/4] overflow-hidden bg-gray-100 rounded-sm">
                <Link to={`/product/${product.id}`}>
                    <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                </Link>
                {product.isNew && (
                    <span className="absolute top-2 left-2 bg-white text-xs px-2 py-1 uppercase tracking-widest font-medium">
                        New
                    </span>
                )}
            </div>
            <div className="mt-4 flex flex-col items-center text-center">
                <Link to={`/product/${product.id}`}>
                    <h3 className="text-lg font-serif text-secondary hover:text-primary-600 transition-colors">
                        {product.name}
                    </h3>
                </Link>
                <p className="mt-1 text-gray-500 italic text-sm">{product.category}</p>
                <p className="mt-2 font-medium">₦{product.price.toLocaleString()}</p>

                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0 w-full px-4">
                    <Button
                        variant="outline"
                        size="sm"
                        className="w-full flex items-center justify-center gap-2"
                        onClick={handleAddToCart}
                    >
                        <ShoppingBag size={16} />
                        Add to Cart
                    </Button>
                </div>
            </div>
        </div>
    );
}
