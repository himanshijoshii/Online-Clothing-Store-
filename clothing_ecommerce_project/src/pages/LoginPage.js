function LoginPage({
    formData,
    setFormData,
    setUser,
    setView
}) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-indigo-600 p-4">
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    setUser(formData);
                    setView('store');
                }}
                className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-sm space-y-4"
            >
                <h2 className="text-2xl font-bold text-center text-gray-800 tracking-tight">
                    AI STORE PORTAL
                </h2>

                <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                    KNN Recommendation Engine
                </p>

                <input
                    type="text"
                    placeholder="Full Name"
                    required
                    className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            name: e.target.value
                        })
                    }
                />

                <input
                    type="number"
                    placeholder="Age"
                    required
                    className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            age: e.target.value
                        })
                    }
                />

                <select
                    className="w-full p-3 border rounded-lg bg-white font-bold text-gray-600"
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            gender: e.target.value
                        })
                    }
                >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                </select>

                <button className="w-full bg-indigo-600 text-white p-3 rounded-lg font-bold hover:bg-indigo-700 transition active:scale-95 shadow-lg shadow-indigo-100">
                    Analyze & Enter
                </button>
            </form>
        </div>
    );
}