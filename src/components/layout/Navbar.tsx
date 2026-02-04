import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { totalItems } = useCart();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    return (
        <nav
            className={twMerge(
                'fixed top-0 left-0 right-0 z-[60] transition-all duration-300 border-b',
                isScrolled || isOpen ? 'bg-white py-4 shadow-sm border-primary-100' : 'bg-transparent py-6 border-transparent'
            )}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden text-secondary p-2 -ml-2 hover:text-primary-600 transition-colors z-[70]"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

                {/* Logo */}
                <Link to="/" className="text-2xl font-serif font-bold tracking-widest uppercase">
                    Warat Lipluxe
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center space-x-8">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/shop">Shop</NavLink>
                    <NavLink to="/story">Our Story</NavLink>
                    <NavLink to="/contact">Get in Touch</NavLink>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2 sm:space-x-4">
                    <button className="text-secondary hover:text-primary-600 transition-colors">
                        <Search size={22} strokeWidth={1.5} />
                    </button>
                    <Link to="/account" className="hidden sm:block text-secondary hover:text-primary-600 transition-colors">
                        <User size={22} strokeWidth={1.5} />
                    </Link>
                    <Link to="/cart" className="relative text-secondary hover:text-primary-600 transition-colors group p-2">
                        <ShoppingBag size={22} strokeWidth={1.5} />
                        {totalItems > 0 && (
                            <span className="absolute top-1 right-1 bg-primary-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                                {totalItems}
                            </span>
                        )}
                    </Link>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={clsx(
                    'lg:hidden fixed inset-0 bg-white z-[55] transition-transform duration-300 ease-in-out',
                    isOpen ? 'translate-x-0' : '-translate-x-full'
                )}
            >
                <div className="flex flex-col h-full pt-24 px-6 overflow-y-auto">
                    <div className="flex flex-col space-y-6 text-xl font-serif">
                        <MobileNavLink to="/">Home</MobileNavLink>
                        <MobileNavLink to="/shop">Shop</MobileNavLink>
                        <MobileNavLink to="/story">Our Story</MobileNavLink>
                        <MobileNavLink to="/contact">Get in Touch</MobileNavLink>
                        <hr className="border-primary-100" />
                        <MobileNavLink to="/account">My Account</MobileNavLink>
                    </div>
                </div>
            </div>
        </nav>
    );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
    const location = useLocation();
    const isActive = location.pathname === to;

    return (
        <Link
            to={to}
            className={clsx(
                'text-sm tracking-wide uppercase transition-colors hover:text-primary-600 relative after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-px after:bg-primary-500 after:transition-all hover:after:w-full',
                isActive ? 'text-primary-700 font-medium after:w-full' : 'text-secondary-light'
            )}
        >
            {children}
        </Link>
    );
}

function MobileNavLink({ to, children }: { to: string; children: React.ReactNode }) {
    return (
        <Link to={to} className="text-secondary hover:text-primary-600 transition-colors block py-2 border-b border-gray-50">
            {children}
        </Link>
    );
}
