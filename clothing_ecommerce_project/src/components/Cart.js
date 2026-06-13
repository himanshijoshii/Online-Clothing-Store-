function Cart({
    isCartOpen,
    setIsCartOpen,
    cartItems,
    addToCart,
    removeFromCart,
    totalPrice,
    setView
}) {
    if (!isCartOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 z-[100] flex justify-end">
            <div className="bg-white w-full max-w-md h-full shadow-2xl p-6 flex flex-col">
                <div className="flex justify-between items-center border-b pb-4 mb-4">
                    <h2 className="text-lg font-bold text-gray-800 uppercase tracking-tighter">
                        Your Bag
                    </h2>

                    <button
                        onClick={() => setIsCartOpen(false)}
                        className="text-gray-300 hover:text-black text-4xl font-light"
                    >
                        &times;
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto space-y-4">
                    {cartItems.length === 0 ? (
                        <div className="text-center text-gray-300 mt-20 text-[10px] uppercase tracking-widest font-bold">
                            Bag is empty
                        </div>
                    ) : (
                        cartItems.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center gap-4 bg-gray-50 p-3 rounded-2xl border border-gray-100"
                            >
                                <img
                                    src={item.img}
                                    className="w-14 h-14 object-cover rounded-xl shadow-sm"
                                />

                                <div className="flex-1">
                                    <h4 className="font-bold text-[10px] text-gray-800 uppercase leading-none">
                                        {item.name}
                                    </h4>

                                    <p className="text-indigo-600 font-black text-xs mt-1">
                                        ${item.price}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 bg-white border rounded-lg p-1">
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="w-6 h-6 flex items-center justify-center hover:bg-gray-100 rounded text-indigo-600 font-bold"
                                    >
                                        -
                                    </button>

                                    <span className="text-xs font-bold w-4 text-center">
                                        {item.qty}
                                    </span>

                                    <button
                                        onClick={() => addToCart(item)}
                                        className="w-6 h-6 flex items-center justify-center hover:bg-gray-100 rounded text-indigo-600 font-bold"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="border-t pt-4 mt-4">
                    <div className="flex justify-between text-xs font-bold text-gray-400 mb-4 uppercase tracking-widest">
                        <span>Total:</span>

                        <span className="text-gray-900 font-black">
                            ${totalPrice}
                        </span>
                    </div>

                    <button
                        disabled={cartItems.length === 0}
                        onClick={() => {
                            setIsCartOpen(false);
                            setView('checkout');
                        }}
                        className="w-full bg-indigo-600 disabled:bg-gray-300 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition shadow-lg uppercase tracking-widest text-xs"
                    >
                        Place Order
                    </button>
                </div>
            </div>
        </div>
    );
}