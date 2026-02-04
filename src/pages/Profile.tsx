import Button from '../components/ui/Button';

export default function Profile() {
    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-serif mb-8">My Account</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <aside className="space-y-2">
                    <button className="block w-full text-left px-4 py-2 bg-primary-50 font-medium text-primary-700 rounded-sm">Dashboard</button>
                    <button className="block w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-600 rounded-sm">Orders</button>
                    <button className="block w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-600 rounded-sm">Addresses</button>
                    <button className="block w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-600 rounded-sm">Account Details</button>
                    <button className="block w-full text-left px-4 py-2 text-red-500 hover:bg-red-50 rounded-sm mt-8">Logout</button>
                </aside>

                <div className="md:col-span-3 space-y-8">
                    <div className="bg-white border border-gray-200 p-6 rounded-sm">
                        <h2 className="text-xl font-serif mb-4">Dashboard</h2>
                        <p className="text-gray-600">
                            Hello, <strong>Warat Beauty</strong> (not you? <a href="#" className="text-primary-600">Log out</a>).
                        </p>
                        <p className="text-gray-600 mt-2">
                            From your account dashboard you can view your <a href="#" className="text-primary-600">recent orders</a>, manage your <a href="#" className="text-primary-600">shipping and billing addresses</a>, and <a href="#" className="text-primary-600">edit your password and account details</a>.
                        </p>
                    </div>

                    <div className="bg-white border border-gray-200 p-6 rounded-sm">
                        <h2 className="text-xl font-serif mb-4">Recent Orders</h2>
                        <div className="text-gray-500 italic">No orders yet.</div>
                        <div className="mt-4">
                            <Button size="sm">Start Shopping</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
