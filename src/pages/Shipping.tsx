export default function Shipping() {
    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl">
            <h1 className="text-3xl font-serif mb-8">Shipping & Returns</h1>

            <div className="space-y-8 text-gray-600">
                <section>
                    <h2 className="text-xl font-serif text-secondary mb-3">Shipping Policy</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>We ship nationwide within Nigeria.</li>
                        <li>Standard shipping takes 3-5 business days.</li>
                        <li>Express shipping available for Lagos orders (1-2 days).</li>
                        <li>Free shipping on orders over ₦50,000.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-xl font-serif text-secondary mb-3">Returns & Exchanges</h2>
                    <p>
                        Due to the nature of our products, we typically do not accept returns on used items for hygiene reasons.
                        However, if you receive a damaged or incorrect item, please contact us within 48 hours of delivery.
                    </p>
                </section>
            </div>
        </div>
    );
}
