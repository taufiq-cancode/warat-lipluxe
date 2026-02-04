import Button from '../components/ui/Button';

export default function Contact() {
    return (
        <div className="container mx-auto px-4 py-20">
            <h1 className="text-4xl font-serif text-center mb-12">Get in Touch</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                <div className="space-y-8">
                    <div>
                        <h3 className="text-xl font-serif mb-4">Customer Support</h3>
                        <p className="text-gray-600 mb-2">Have a question about your order or our products?</p>
                        <p className="font-medium">support@waratlipluxe.com</p>
                        <p className="font-medium">+234 800 WARAT CLIP</p>
                    </div>

                    <div>
                        <h3 className="text-xl font-serif mb-4">Business Inquiries</h3>
                        <p className="text-gray-600 mb-2">For wholesale and partnership opportunities.</p>
                        <p className="font-medium">partners@waratlipluxe.com</p>
                    </div>

                    <div>
                        <h3 className="text-xl font-serif mb-4">Follow Us</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">Instagram</a>
                            <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">Twitter/X</a>
                            <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">TikTok</a>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-50 p-8 rounded-sm">
                    <form className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                            <input
                                type="text"
                                id="name"
                                className="w-full border-gray-300 rounded-sm focus:ring-primary-500 focus:border-primary-500"
                                placeholder="Your Name"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input
                                type="email"
                                id="email"
                                className="w-full border-gray-300 rounded-sm focus:ring-primary-500 focus:border-primary-500"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                            <textarea
                                id="message"
                                rows={4}
                                className="w-full border-gray-300 rounded-sm focus:ring-primary-500 focus:border-primary-500"
                                placeholder="How can we help?"
                            />
                        </div>

                        <Button type="submit" className="w-full">Send Message</Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
