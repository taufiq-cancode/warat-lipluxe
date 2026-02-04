import { useState, useMemo } from 'react';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/products/ProductCard';
import { Filter } from 'lucide-react';
import clsx from 'clsx';

export default function Shop() {
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [sortOption, setSortOption] = useState<string>('newest');

    const categories = Array.from(new Set(PRODUCTS.map(p => p.category)));

    const filteredProducts = useMemo(() => {
        let result = [...PRODUCTS];

        if (selectedCategory) {
            result = result.filter(p => p.category === selectedCategory);
        }

        if (sortOption === 'price-low') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortOption === 'price-high') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortOption === 'newest') {
            // Mock newness logic (id based or isNew field)
            result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        }

        return result;
    }, [selectedCategory, sortOption]);

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="flex items-baseline justify-between border-b border-gray-200 pb-6 mb-10">
                <h1 className="text-4xl font-serif font-bold text-secondary">Shop All</h1>

                <div className="flex items-center">
                    {/* Sort Menu */}
                    <div className="relative inline-block text-left mr-4">
                        <select
                            value={sortOption}
                            onChange={(e) => setSortOption(e.target.value)}
                            className="group inline-flex justify-center text-sm font-medium text-secondary hover:text-secondary-light bg-transparent border-none focus:ring-0 cursor-pointer outline-none"
                        >
                            <option value="newest">Newest</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                        </select>
                    </div>

                    <button
                        type="button"
                        className="p-2 -m-2 ml-4 sm:ml-6 text-gray-400 hover:text-gray-500 lg:hidden"
                        onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                    >
                        <span className="sr-only">Filters</span>
                        <Filter size={20} />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
                {/* Filters (Desktop) */}
                <form className="hidden lg:block">
                    <h3 className="sr-only">Categories</h3>
                    <ul role="list" className="space-y-4 border-b border-gray-200 pb-6 text-sm font-medium text-secondary">
                        <li>
                            <button
                                type="button"
                                onClick={() => setSelectedCategory(null)}
                                className={clsx("block hover:text-primary-600 transition-colors", selectedCategory === null ? "text-primary-600 font-bold" : "")}
                            >
                                All Products
                            </button>
                        </li>
                        {categories.map((category) => (
                            <li key={category}>
                                <button
                                    type="button"
                                    onClick={() => setSelectedCategory(category)}
                                    className={clsx("block hover:text-primary-600 transition-colors", selectedCategory === category ? "text-primary-600 font-bold" : "")}
                                >
                                    {category}
                                </button>
                            </li>
                        ))}
                    </ul>
                </form>

                {/* Product Grid */}
                <div className="lg:col-span-3">
                    {/* Mobile Filters Dialog (Simple implementation) */}
                    {mobileFiltersOpen && (
                        <div className="lg:hidden mb-6 p-4 bg-gray-50 rounded-sm">
                            <h3 className="font-serif font-medium mb-2">Category</h3>
                            <ul className="space-y-2">
                                <li>
                                    <button onClick={() => { setSelectedCategory(null); setMobileFiltersOpen(false); }} className={clsx(selectedCategory === null && "font-bold text-primary-600")}>All</button>
                                </li>
                                {categories.map(cat => (
                                    <li key={cat}>
                                        <button onClick={() => { setSelectedCategory(cat); setMobileFiltersOpen(false); }} className={clsx(selectedCategory === cat && "font-bold text-primary-600")}>
                                            {cat}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {filteredProducts.length === 0 ? (
                        <div className="text-center py-20">
                            <h3 className="text-lg text-gray-500">No products found.</h3>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
