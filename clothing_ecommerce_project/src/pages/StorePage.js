function StorePage({
    user,
    products,
    totalItems,
    totalPrice,
    cartItems,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    setView,
    showToast,
    bgTheme,
    setBgTheme,
    filterAll,
    setFilterAll
}) {
    return (
        <div
            className="min-h-screen transition-all duration-700 font-sans"
            style={{ backgroundColor: bgTheme }}
        >
            <Navbar
                totalItems={totalItems}
                user={user}
                setIsCartOpen={setIsCartOpen}
            />

            {showToast && (
                <div className="fixed bottom-10 right-10 bg-gray-900 text-white px-6 py-3 rounded-xl shadow-2xl z-[200] animate-slide-in flex items-center gap-3 border border-gray-700">
                    <div className="bg-green-500 h-2 w-2 rounded-full"></div>
                    <span className="text-[10px] font-bold uppercase tracking-widest">
                        Added to Cart
                    </span>
                </div>
            )}

            <Cart
                isCartOpen={isCartOpen}
                setIsCartOpen={setIsCartOpen}
                cartItems={cartItems}
                addToCart={addToCart}
                removeFromCart={removeFromCart}
                totalPrice={totalPrice}
                setView={setView}
            />

            <div className="max-w-6xl mx-auto p-8 flex flex-col md:flex-row gap-10">

                <aside className="w-full md:w-64 space-y-6">

                    <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-indigo-500">
                        <h3 className="font-black text-gray-800 mb-2 text-[10px] uppercase tracking-widest">
                            AI Prediction
                        </h3>

                        <p className="text-[10px] leading-relaxed text-gray-400 font-medium">
                            KNN Algorithm is currently filtering matches for age{" "}
                            <span className="text-indigo-600 font-bold">
                                {user.age}
                            </span>.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">

                        <h4 className="font-black text-[9px] uppercase tracking-[0.2em] text-gray-400 mb-4">
                            View Mode
                        </h4>

                        <div className="space-y-2">

                            <button
                                onClick={() => setFilterAll(false)}
                                className={`w-full text-left p-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                                    !filterAll
                                        ? "bg-indigo-600 text-white"
                                        : "hover:bg-indigo-50 text-gray-500"
                                }`}
                            >
                                Recommended
                            </button>

                            <button
                                onClick={() => setFilterAll(true)}
                                className={`w-full text-left p-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                                    filterAll
                                        ? "bg-indigo-600 text-white"
                                        : "hover:bg-indigo-50 text-gray-500"
                                }`}
                            >
                                Show All Items
                            </button>

                        </div>
                    </div>

                </aside>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 flex-1">

                    {products.map((p) => (
                        <ProductCard
                            key={p.id}
                            p={p}
                            addToCart={addToCart}
                            setBgTheme={setBgTheme}
                        />
                    ))}

                </div>

            </div>
        </div>
    );
}
