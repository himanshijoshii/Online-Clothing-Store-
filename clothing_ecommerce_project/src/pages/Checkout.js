function CheckoutPage({
    totalPrice,
    setView
}) {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
            <div className="bg-white max-w-2xl w-full rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-gray-100">

                <div className="bg-indigo-600 md:w-1/3 p-8 text-white flex flex-col justify-center">
                    <h2 className="text-2xl font-bold mb-4 border-b pb-2 tracking-tighter uppercase">
                        Checkout
                    </h2>

                    <div className="text-lg font-black italic">
                        Pay: ${totalPrice}
                    </div>

                    <div className="mt-4 text-[10px] uppercase tracking-widest font-bold bg-white/10 p-2 rounded">
                        Cash on Delivery
                    </div>
                </div>

                <form
                    className="md:w-2/3 p-8 space-y-4"
                    onSubmit={(e) => {
                        e.preventDefault();
                        setView('success');
                    }}
                >
                    <h3 className="font-bold text-gray-800 text-sm uppercase tracking-tighter">
                        Shipping Info
                    </h3>

                    <input
                        type="text"
                        placeholder="House No. / Street"
                        required
                        className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-400 text-sm"
                    />

                    <div className="flex gap-4">
                        <input
                            type="text"
                            placeholder="City"
                            required
                            className="w-1/2 p-3 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-400 text-sm"
                        />

                        <input
                            type="number"
                            placeholder="Pincode"
                            required
                            className="w-1/2 p-3 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-400 text-sm"
                        />
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={() => setView('store')}
                            className="w-1/3 border border-gray-200 py-3 rounded-xl font-bold text-gray-400 hover:bg-gray-50 transition text-xs uppercase"
                        >
                            Back
                        </button>

                        <button
                            type="submit"
                            className="w-2/3 bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg text-xs uppercase tracking-widest"
                        >
                            Place Order
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
}