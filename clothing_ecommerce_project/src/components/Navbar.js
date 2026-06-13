function Navbar({
    totalItems,
    user,
    setIsCartOpen
}) {
    return (
        <nav className="p-5 bg-white/80 backdrop-blur-md shadow-sm sticky top-0 flex justify-between items-center px-10 z-50 border-b border-gray-100">
            <h1 className="text-xl font-black tracking-tighter text-indigo-600 uppercase">
                EcommerceStore.
            </h1>

            <div className="flex items-center gap-4">
                <button
                    onClick={() => setIsCartOpen(true)}
                    className="text-[10px] font-black uppercase tracking-widest bg-indigo-600 px-5 py-2 rounded-full text-white hover:bg-indigo-700 transition shadow-lg"
                >
                    Cart ({totalItems})
                </button>

                <span className="text-gray-400 text-xs font-bold border-l pl-4 uppercase tracking-tighter">
                    Hi, {user.name}
                </span>
            </div>
        </nav>
    );
}