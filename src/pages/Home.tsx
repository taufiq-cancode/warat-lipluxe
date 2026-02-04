import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import ProductCard from '../components/products/ProductCard';
import type { Product } from '../types';
import hero1 from '../assets/images/hero-1.jpg';
import hero2 from '../assets/images/hero-2.jpg';
import hero3 from '../assets/images/hero-3.jpg';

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
            <section className="relative min-h-[90vh] bg-primary-50">
                <div className="container mx-auto px-4 h-full flex flex-col lg:flex-row items-center py-12 lg:py-0">

                    {/* Text Content */}
                    <div className="lg:w-1/2 flex flex-col justify-center items-start lg:pr-12 mb-12 lg:mb-0 z-10">
                        <span className="text-primary-600 font-medium tracking-widest uppercase mb-4 animate-fade-in">New Collection</span>
                        <h1 className="text-5xl lg:text-7xl font-serif font-bold text-secondary mb-6 leading-tight animate-fade-in-up">
                            Unleash Your <br />
                            <span className="text-primary-500">Inner Glow</span>
                        </h1>
                        <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed animate-fade-in-up delay-100">
                            Discover the perfect blend of vibrant color and nourishing care. Designed for the modern woman who deserves it all.
                        </p>
                        <div className="flex gap-4 animate-fade-in-up delay-200">
                            <Link to="/shop">
                                <Button size="lg" className="shadow-lg shadow-primary-500/30">Shop Now</Button>
                            </Link>
                            <Link to="/story">
                                <Button variant="outline" size="lg">Our Story</Button>
                            </Link>
                        </div>
                    </div>

                    {/* Image Grid */}
                    <div className="lg:w-1/2 relative h-[500px] lg:h-[800px] w-full">
                        <div className="absolute top-10 right-0 w-[65%] h-[70%] bg-white p-2 shadow-2xl rounded-sm transform rotate-3 hover:rotate-0 transition-transform duration-500 z-10">
                            <img src={hero1} alt="Warat Lipluxe Model" className="w-full h-full object-cover rounded-sm" />
                        </div>
                        <div className="absolute bottom-10 left-0 w-[55%] h-[60%] bg-white p-2 shadow-xl rounded-sm transform -rotate-6 hover:rotate-0 transition-transform duration-500 z-20">
                            <img src={hero2} alt="Warat Lipluxe Product" className="w-full h-full object-cover rounded-sm" />
                        </div>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-white p-2 shadow-lg rounded-full overflow-hidden border-4 border-white z-30">
                            <img src={hero3} alt="Lip Detail" className="w-full h-full object-cover" />
                        </div>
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
                        <div className="aspect-square bg-white p-2 shadow-lg rotate-2 hover:rotate-0 transition-transform duration-500">
                            <img
                                src={hero3} /* Repurposed hero image for consistency */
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
                            Vegan, cruelty-free, and designed for every skin tone. We are committed to sustainable beauty that doesn't compromise on luxury.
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
                            <div key={i} className="bg-gray-50 p-8 rounded-sm hover:shadow-md transition-shadow">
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
