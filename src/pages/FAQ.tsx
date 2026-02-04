export default function FAQ() {
    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl">
            <h1 className="text-3xl font-serif mb-8">Frequently Asked Questions</h1>

            <div className="space-y-6">
                {[
                    { q: "Are your products cruelty-free?", a: "Yes, Warat Lipluxe is 100% cruelty-free and vegan." },
                    { q: "How do I choose the right shade?", a: "We recommend checking our shade guide on the product page or contacting our support for personalized advice." },
                    { q: "Do you ship internationally?", a: "Currently, we only ship within Nigeria." },
                    { q: "Can I change my order after placing it?", a: "Please contact us immediately via email or phone. If the order hasn't been processed, we can help." }
                ].map((item, i) => (
                    <div key={i} className="bg-gray-50 p-6 rounded-sm">
                        <h3 className="font-medium text-lg text-secondary mb-2">{item.q}</h3>
                        <p className="text-gray-600">{item.a}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
