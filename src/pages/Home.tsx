import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import ProductCard from '../components/products/ProductCard';
import type { Product } from '../types';

// Dummy data
const MATCHING_PRODUCTS: Product[] = [
    {
        id: '1',
        name: 'Velvet Rose',
        description: 'A rich, deep floral pink with a matte finish.',
        price: 15000,
        image: 'https://images.unsplash.com/photo-1586495777744-4413f21062dc?auto=format&fit=crop&q=80&w=800',
        category: 'Matte Lipstick',
        isNew: true,
    },
    {
        id: '2',
        name: 'Golden Hour',
        description: 'Shimmering gloss that captures the sunset.',
        price: 12000,
        image: 'https://images.unsplash.com/photo-1625093742435-09c6920b7576?auto=format&fit=crop&q=80&w=800',
        category: 'Lip Gloss',
    },
    {
        id: '3',
        name: 'Classic Red',
        description: 'The timeless bold red for every occasion.',
        price: 15000,
        image: 'https://images.unsplash.com/photo-1542452255191-c85fe1c36b5e?auto=format&fit=crop&q=80&w=800',
        category: 'Satin Lipstick',
        isNew: true,
    },
    {
        id: '4',
        name: 'Nude Petal',
        description: 'Soft, understated elegance for daily wear.',
        price: 13500,
        image: 'https://images.unsplash.com/photo-1571781535014-53bd4418b6ec?auto=format&fit=crop&q=80&w=800',
        category: 'Cream Lipstick',
    },
];

export default function Home() {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1617395085375-7b643a08d234?auto=format&fit=crop&q=80&w=1920"
                        alt="Warat Lipluxe Hero"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20" /> {/* Overlay */}
                </div>

                {/* Content */}
                <div className="relative z-10 text-center text-white px-4">
                    <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight mb-6 animate-fade-in-up">
                        Embrace Your Vibrance
                    </h1>
                    <p className="text-lg md:text-xl font-light mb-8 max-w-2xl mx-auto tracking-wide backdrop-blur-sm p-4 rounded-lg">
                        Experience the perfect blend of color, care, and long-lasting wear with our premium collection.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link to="/shop">
                            <Button size="lg" className="bg-white text-secondary hover:bg-primary-50">Shop Collection</Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <span className="text-primary-600 uppercase tracking-widest text-sm font-medium">Favorites</span>
                        <h2 className="text-4xl font-serif mt-3 text-secondary">Trending Now</h2>
                        <div className="w-20 h-1 bg-primary-500 mx-auto mt-6"></div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {MATCHING_PRODUCTS.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/shop">
                            <Button variant="outline" size="lg">View All Products</Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Philosophy / Story Teaser */}
            <section className="py-20 bg-primary-50">
                <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
                    <div className="md:w-1/2">
                        <div className="aspect-square bg-gray-200 overflow-hidden relative rounded-sm">
                            <img
                                src="https://images.unsplash.com/photo-1596704017235-d96852bb9448?auto=format&fit=crop&q=80&w=800"
                                alt="Our Philosophy"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                    <div className="md:w-1/2 md:pl-10">
                        <h2 className="text-4xl font-serif mb-6 text-secondary">More Than Just Color</h2>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            At Warat Lipluxe, we believe that beauty is a form of self-expression. Our formulas are crafted with nourishing ingredients to ensure that your lips not only look stunning but feel healthy and hydrated all day long.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-8">
                            Vegan, cruelty-free, and designed for every skin tone. We are committed to sustainable beauty that doesn't compromise on quality/luxury.
                        </p>
                        <Link to="/story">
                            <Button variant="secondary">Read Our Story</Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-white text-center">
                <div className="container mx-auto px-4 max-w-4xl">
                    <h2 className="text-3xl font-serif mb-12">Loved by Beauty Enthusiasts</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { text: "The texture is incredible. It feels like silk on my lips and lasts all day.", author: "Amina K." },
                            { text: "Finally a matte lipstick that doesn't dry out my lips. Absolutely in love with the shades!", author: "Chioma E." },
                            { text: "Luxury quality at a fair price. The packaging is just gorgeous.", author: "Sarah W." }
                        ].map((review, i) => (
                            <div key={i} className="bg-gray-50 p-8 rounded-sm">
                                <div className="text-primary-500 mb-4 flex justify-center">
                                    {'★'.repeat(5)}
                                </div>
                                <p className="text-gray-600 italic mb-6">"{review.text}"</p>
                                <p className="font-serif font-medium">{review.author}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
