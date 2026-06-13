function SuccessPage({
    user,
    setView,
    setCartItems
}) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-white p-4">
            <div className="text-center space-y-6 max-w-md">

                <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center text-3xl mx-auto shadow-lg">
                    ✓
                </div>

                <h2 className="text-2xl font-black text-gray-900 tracking-tighter uppercase">
                    Order Success
                </h2>

                <p className="text-gray-400 text-xs font-medium px-10 leading-relaxed">
                    Thank you {user.name}. Your order will arrive within
                    10-15 business days.
                </p>

                <button
                    onClick={() => {
                        setView('store');
                        setCartItems([]);
                    }}
                    className="block w-full text-indigo-600 font-bold hover:underline text-xs uppercase tracking-widest"
                >
                    Shop Again
                </button>

            </div>
        </div>
    );
}