import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function NotFound() {
    return (
        <div className="container mx-auto px-4 py-20 text-center">
            <h1 className="text-6xl font-serif text-primary-500 mb-6">404</h1>
            <h2 className="text-2xl font-serif text-secondary mb-4">Page Not Found</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
                The page you are looking for doesn't exist or has been moved.
            </p>
            <Link to="/">
                <Button size="lg">Return Home</Button>
            </Link>
        </div>
    );
}
