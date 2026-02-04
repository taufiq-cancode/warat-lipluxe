import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-secondary text-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-serif">Warat Lipluxe</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Redefining beauty with premium lip care products designed for the modern elegance.
                        </p>
                    </div>

                    {/* Shop */}
                    <div>
                        <h4 className="font-serif text-lg mb-6">Shop</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link to="/shop?category=lipsticks" className="hover:text-primary-400 transition-colors">Lipsticks</Link></li>
                            <li><Link to="/shop?category=gloss" className="hover:text-primary-400 transition-colors">Lip Gloss</Link></li>
                            <li><Link to="/shop?category=balm" className="hover:text-primary-400 transition-colors">Lip Balms</Link></li>
                            <li><Link to="/shop?category=sets" className="hover:text-primary-400 transition-colors">Gift Sets</Link></li>
                        </ul>
                    </div>

                    {/* Help */}
                    <div>
                        <h4 className="font-serif text-lg mb-6">Help</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link to="/contact" className="hover:text-primary-400 transition-colors">Contact Us</Link></li>
                            <li><Link to="/shipping" className="hover:text-primary-400 transition-colors">Shipping & Returns</Link></li>
                            <li><Link to="/faq" className="hover:text-primary-400 transition-colors">FAQ</Link></li>
                            <li><Link to="/privacy" className="hover:text-primary-400 transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-serif text-lg mb-6">Stay Connected</h4>
                        <p className="text-gray-400 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
                        <form className="flex border-b border-gray-700 pb-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-transparent w-full outline-none text-white placeholder-gray-600 text-sm"
                            />
                            <button className="text-primary-400 hover:text-white transition-colors text-sm uppercase font-medium tracking-wide">
                                Join
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
                    <p>© {new Date().getFullYear()} Warat Lipluxe. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="hover:text-white transition-colors">Facebook</a>
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
