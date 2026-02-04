import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function Story() {
    return (
        <div className="bg-primary-50 min-h-screen">
            <div className="container mx-auto px-4 py-20">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-serif text-secondary mb-6">Our Story</h1>
                    <div className="w-24 h-1 bg-primary-500 mx-auto"></div>
                </div>

                <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm max-w-4xl mx-auto leading-relaxed text-gray-700 space-y-6">
                    <p className="text-lg font-serif italic text-primary-800 text-center mb-8">
                        "Beauty is not just about looking good, it's about feeling confident and empowered in your own skin."
                    </p>

                    <p>
                        Founded in 2024, <strong>Warat Lipluxe</strong> was born from a passion for high-quality, inclusive beauty. We noticed a gap in the market for lip products that offered both luxurious pigmentation and genuine care for the lips. Too often, we had to choose between color and comfort.
                    </p>

                    <p>
                        Our founder set out to change that narrative. After years of research and testing, Warat Lipluxe was launched with the mission to provide every woman with the perfect shade that hydrates as it beautifies.
                    </p>

                    <h3 className="text-2xl font-serif text-secondary mt-8 mb-4">Our Values</h3>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Quality:</strong> We use only the finest ingredients.</li>
                        <li><strong>Inclusivity:</strong> Shades designed to complement every skin tone.</li>
                        <li><strong>Integrity:</strong> Cruelty-free and ethically sourced.</li>
                    </ul>

                    <div className="pt-8 text-center">
                        <Link to="/shop">
                            <Button size="lg">Explore Our Collection</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
