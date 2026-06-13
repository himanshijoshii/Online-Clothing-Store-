const { useEffect, useState } = React;

function App() {
    const [user, setUser] = useState(null);
    const [view, setView] = useState("login");

    const [formData, setFormData] = useState({
        name: "",
        age: "",
        gender: "male"
    });

    const [bgTheme, setBgTheme] = useState("#f8fafc");
    const [products, setProducts] = useState([]);
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [filterAll, setFilterAll] = useState(false);

    useEffect(() => {
        if (user && view === "store") {
            const userAge = parseInt(user.age);

            let processed = allProducts.map((product) => {
                const ageDist = Math.abs(
                    product.targetAge - userAge
                );

                const genderPenalty =
                    product.category === user.gender
                        ? 0
                        : 50;

                const aiScore =
                    ageDist + genderPenalty;

                const matchPercent = Math.max(
                    5,
                    100 -
                        ageDist * 2 -
                        genderPenalty
                );

                return {
                    ...product,
                    aiScore,
                    matchPercent
                };
            });

            if (!filterAll) {
                processed = processed.filter(
                    (p) =>
                        p.category === user.gender
                );
            }

            const sorted = processed.sort(
                (a, b) =>
                    a.aiScore - b.aiScore
            );

            setProducts(sorted);
        }
    }, [user, view, filterAll]);

    const addToCart = (product) => {
        const existingItem =
            cartItems.find(
                (item) =>
                    item.id === product.id
            );

        if (existingItem) {
            setCartItems(
                cartItems.map((item) =>
                    item.id === product.id
                        ? {
                              ...item,
                              qty:
                                  item.qty + 1
                          }
                        : item
                )
            );
        } else {
            setCartItems([
                ...cartItems,
                {
                    ...product,
                    qty: 1
                }
            ]);
        }

        setShowToast(true);

        setTimeout(
            () => setShowToast(false),
            2000
        );
    };

    const removeFromCart = (id) => {
        const existingItem =
            cartItems.find(
                (item) => item.id === id
            );

        if (existingItem.qty > 1) {
            setCartItems(
                cartItems.map((item) =>
                    item.id === id
                        ? {
                              ...item,
                              qty:
                                  item.qty - 1
                          }
                        : item
                )
            );
        } else {
            setCartItems(
                cartItems.filter(
                    (item) =>
                        item.id !== id
                )
            );
        }
    };

    const totalPrice =
        cartItems.reduce(
            (sum, item) =>
                sum +
                item.price * item.qty,
            0
        );

    const totalItems =
        cartItems.reduce(
            (sum, item) =>
                sum + item.qty,
            0
        );

    if (view === "login") {
        return (
            <LoginPage
                formData={formData}
                setFormData={setFormData}
                setUser={setUser}
                setView={setView}
            />
        );
    }

    if (view === "checkout") {
        return (
            <CheckoutPage
                totalPrice={totalPrice}
                setView={setView}
            />
        );
    }

    if (view === "success") {
        return (
            <SuccessPage
                user={user}
                setView={setView}
                setCartItems={setCartItems}
            />
        );
    }

    return (
        <StorePage
            user={user}
            products={products}
            totalItems={totalItems}
            totalPrice={totalPrice}
            cartItems={cartItems}
            isCartOpen={isCartOpen}
            setIsCartOpen={setIsCartOpen}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
            setView={setView}
            showToast={showToast}
            bgTheme={bgTheme}
            setBgTheme={setBgTheme}
            filterAll={filterAll}
            setFilterAll={setFilterAll}
        />
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
