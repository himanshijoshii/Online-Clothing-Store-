function ProductCard({
    p,
    addToCart,
    setBgTheme
}) {
    return (
        <div
            key={p.id}
            className="bg-white p-4 rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-500 group cursor-pointer border border-transparent hover:border-indigo-100 relative"
            onMouseEnter={() => setBgTheme(p.color)}
            onMouseLeave={() => setBgTheme('#f8fafc')}
        >
            <div className="absolute top-6 left-6 z-10 bg-indigo-600 text-white text-[8px] font-black px-2 py-1 rounded-full shadow-lg uppercase tracking-tighter">
                {p.matchPercent}% Match
            </div>

            <div className="overflow-hidden rounded-[1.5rem] h-56 mb-4 shadow-inner">
                <img
                    src={p.img}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
            </div>

            <div className="flex justify-between items-start px-1">
                <div>
                    <span className="text-[9px] uppercase font-bold text-indigo-400 tracking-widest">
                        {p.category}
                    </span>

                    <h4 className="text-xs font-bold text-gray-800 leading-tight mt-1 uppercase tracking-tighter">
                        {p.name}
                    </h4>
                </div>

                <p className="text-sm font-black text-gray-900">
                    ${p.price}
                </p>
            </div>

            <button
                onClick={(e) => {
                    e.stopPropagation();
                    addToCart(p);
                }}
                className="w-full mt-5 bg-gray-900 text-white p-3 rounded-2xl text-[10px] font-black hover:bg-indigo-600 transition-all shadow-md active:scale-95 uppercase tracking-widest"
            >
                Add to Bag
            </button>
        </div>
    );
}