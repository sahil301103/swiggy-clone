import React, { createContext, useContext, useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
  useNavigate,
} from "react-router-dom";

const restaurantsData = [
  {
    id: 1,
    name: "Burger House",
    rating: 4.3,
    deliveryTime: "30 mins",
    image: "https://source.unsplash.com/800x600/?burger,fastfood",
    tags: ["Burgers", "Fast Food"],
    dishes: [
      {
        id: 101,
        name: "Cheese Burger",
        price: 150,
        image: "https://source.unsplash.com/400x300/?cheeseburger",
      },
      {
        id: 102,
        name: "Veg Burger",
        price: 120,
        image: "https://source.unsplash.com/400x300/?veg-burger",
      },
      {
        id: 103,
        name: "Fries",
        price: 60,
        image: "https://source.unsplash.com/400x300/?fries",
      },
    ],
  },
  {
    id: 2,
    name: "Pizza Mania",
    rating: 4.5,
    deliveryTime: "25 mins",
    image: "https://source.unsplash.com/800x600/?pizza",
    tags: ["Pizza", "Italian"],
    dishes: [
      {
        id: 201,
        name: "Pepperoni Pizza",
        price: 300,
        image: "https://source.unsplash.com/400x300/?pepperoni-pizza",
      },
      {
        id: 202,
        name: "Veg Pizza",
        price: 250,
        image: "https://source.unsplash.com/400x300/?veg-pizza",
      },
      {
        id: 203,
        name: "Garlic Bread",
        price: 80,
        image: "https://source.unsplash.com/400x300/?garlic-bread",
      },
    ],
  },
  {
    id: 3,
    name: "Sushi Central",
    rating: 4.6,
    deliveryTime: "40 mins",
    image: "https://source.unsplash.com/800x600/?sushi",
    tags: ["Sushi", "Japanese"],
    dishes: [
      {
        id: 301,
        name: "Salmon Nigiri",
        price: 220,
        image: "https://source.unsplash.com/400x300/?salmon-sushi",
      },
      {
        id: 302,
        name: "Veg Roll",
        price: 140,
        image: "https://source.unsplash.com/400x300/?veg-sushi",
      },
    ],
  },
];

/* ---------------------- Cart Context ---------------------- */
const CartContext = createContext();
export const useCart = () => useContext(CartContext);

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem("cart_v1");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart_v1", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (dish, qty = 1, restaurantId = null) => {
    // if you want one-restaurant-per-order rule, you can add logic here
    setCart((prev) => {
      const existing = prev.find((p) => p.id === dish.id);
      if (existing) {
        return prev.map((p) =>
          p.id === dish.id ? { ...p, qty: p.qty + qty } : p
        );
      }
      return [...prev, { ...dish, qty, restaurantId }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  const updateQty = (id, qty) => {
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty } : p)));
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((s, it) => s + it.price * it.qty, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQty, clearCart, total }}
    >
      {children}
    </CartContext.Provider>
  );
};

/* ---------------------- Simple CSS Injection ---------------------- */
const injectStyles = () => {
  const css = `
  :root{ --accent:#ff6b00; --muted:#6b7280; --bg:#f8fafc }
  *{box-sizing:border-box}
  body{font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,'Helvetica Neue',Arial;margin:0;background:var(--bg);color:#0f172a}
  .container{max-width:1100px;margin:20px auto;padding:16px}
  .navbar{display:flex;align-items:center;justify-content:space-between;padding:12px 0}
  .brand{display:flex;gap:12px;align-items:center}
  .brand img{width:44px;height:44px;border-radius:8px}
  .nav-links{display:flex;gap:12px;align-items:center}
  .btn{background:var(--accent);color:#fff;padding:8px 12px;border-radius:8px;border:none;cursor:pointer}
  .ghost{background:transparent;border:1px solid #e5e7eb;padding:8px 12px;border-radius:8px}
  .search{display:flex;gap:8px;margin:12px 0}
  .card-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
  .restaurant-card{background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 6px 12px rgba(15,23,42,0.06);cursor:pointer}
  .restaurant-card img{width:100%;height:150px;object-fit:cover}
  .rc-body{padding:12px}
  .tags{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
  .tag{background:#f1f5f9;padding:6px 8px;border-radius:999px;font-size:12px;color:var(--muted)}
  .dish-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:12px}
  .dish-card{background:#fff;border-radius:10px;padding:10px;display:flex;gap:10px;align-items:center}
  .dish-card img{width:90px;height:70px;object-fit:cover;border-radius:8px}
  .cart-panel{position:fixed;right:20px;bottom:20px;background:#fff;padding:12px;border-radius:12px;box-shadow:0 10px 30px rgba(2,6,23,0.2);width:320px;max-height:70vh;overflow:auto}
  .cart-item{display:flex;gap:8px;align-items:center;margin-bottom:8px}
  .small{font-size:13px;color:var(--muted)}
  .empty{padding:24px;background:#fff;border-radius:10px;text-align:center;color:var(--muted)}
  @media (max-width:600px){.cart-panel{width:92vw;left:4vw;right:4vw}}
  `;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);
};

/* ---------------------- UI Components ---------------------- */
const Navbar = ({ cartCount }) => {
  return (
    <div className="navbar container">
      <div className="brand">
        <img src="https://source.unsplash.com/80x80/?food,logo" alt="brand" />
        <div>
          <div style={{ fontWeight: 700 }}>Foodie</div>
          <div className="small">Delicious delivered fast</div>
        </div>
      </div>

      <div className="nav-links">
        <Link to="/" className="small">
          Home
        </Link>
        <Link to="/restaurants" className="small">
          Restaurants
        </Link>
        <Link to="/cart" className="small">
          Cart ({cartCount})
        </Link>
        <button className="btn">Sign in</button>
      </div>
    </div>
  );
};

const RestaurantCard = ({ r }) => {
  return (
    <Link to={`/restaurant/${r.id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div className="restaurant-card" role="article">
        <img src={r.image} alt={r.name} />
        <div className="rc-body">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontWeight: 700 }}>{r.name}</div>
            <div className="small">⭐ {r.rating}</div>
          </div>
          <div className="small" style={{ marginTop: 6 }}>
            {r.deliveryTime}
          </div>
          <div className="tags">
            {r.tags.map((t, i) => (
              <div key={i} className="tag">
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
};

/* ---------------------- Pages ---------------------- */
const Home = () => {
  return (
    <div className="container">
      <h1>Discover restaurants near you</h1>
      <p className="small">Popular and trending picks for today</p>

      <div style={{ marginTop: 12 }}>
        <div className="card-grid">
          {restaurantsData.map((r) => (
            <RestaurantCard key={r.id} r={r} />
          ))}
        </div>
      </div>
    </div>
  );
};

const RestaurantList = () => {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = restaurantsData.filter((r) => {
    const q = query.trim().toLowerCase();
    if (q && !r.name.toLowerCase().includes(q)) return false;
    if (filter === "veg") return r.tags.includes("Veg") || r.tags.includes("Veg-only");
    return true;
  });

  return (
    <div className="container">
      <h1>All Restaurants</h1>
      <div className="search">
        <input
          placeholder="Search restaurants or cuisine..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #e6eef5" }}
        />
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="ghost">
          <option value="all">All</option>
          <option value="veg">Veg</option>
        </select>
      </div>

      <div className="card-grid" style={{ marginTop: 12 }}>
        {filtered.map((r) => (
          <RestaurantCard key={r.id} r={r} />
        ))}
      </div>
    </div>
  );
};

const RestaurantDetails = () => {
  const { id } = useParams();
  const rest = restaurantsData.find((r) => r.id === Number(id));
  const { addToCart } = useCart();
  const navigate = useNavigate();

  if (!rest) return <div className="container">Restaurant not found</div>;

  return (
    <div className="container">
      <button onClick={() => navigate(-1)} className="ghost">
        ← Back
      </button>

      <div style={{ display: "flex", gap: 16, marginTop: 12, alignItems: "center" }}>
        <img src={rest.image} alt={rest.name} style={{ width: 220, height: 140, objectFit: "cover", borderRadius: 10 }} />
        <div>
          <h2 style={{ margin: 0 }}>{rest.name}</h2>
          <div className="small">⭐ {rest.rating} · {rest.deliveryTime}</div>
          <div style={{ marginTop: 8 }} className="tags">
            {rest.tags.map((t, i) => (
              <div key={i} className="tag">{t}</div>
            ))}
          </div>
        </div>
      </div>

      <h3 style={{ marginTop: 20 }}>Menu</h3>
      <div className="dish-grid">
        {rest.dishes.map((dish) => (
          <div key={dish.id} className="dish-card">
            <img src={dish.image} alt={dish.name} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700 }}>{dish.name}</div>
              <div className="small">₹{dish.price}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <button
                className="btn"
                onClick={() => addToCart(dish, 1, rest.id)}
                title={`Add ${dish.name} to cart`}
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const CartPage = () => {
  const { cart, removeFromCart, updateQty, total, clearCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <div className="empty">
          <p>Your cart is empty.</p>
          <button className="btn" onClick={() => navigate("/")}>Browse Restaurants</button>
        </div>
      ) : (
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1 }}>
            {cart.map((it) => (
              <div key={it.id} className="cart-item" style={{ background: "#fff", padding: 12, borderRadius: 8 }}>
                <img src={it.image} alt={it.name} style={{ width: 80, height: 60, objectFit: "cover", borderRadius: 8 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>{it.name}</div>
                  <div className="small">₹{it.price} · Qty: 
                    <input
                      type="number"
                      min={1}
                      value={it.qty}
                      onChange={(e) => updateQty(it.id, Number(e.target.value))}
                      style={{ width: 56, marginLeft: 8, padding: 6 }}
                    />
                  </div>
                </div>
                <div>
                  <div style={{ fontWeight: 700 }}>₹{it.price * it.qty}</div>
                  <button onClick={() => removeFromCart(it.id)} className="ghost">Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ width: 320 }}>
            <div style={{ background: "#fff", padding: 12, borderRadius: 10 }}>
              <h3>Order Summary</h3>
              <div className="small">Items: {cart.length}</div>
              <div style={{ marginTop: 12, fontSize: 18, fontWeight: 700 }}>Total: ₹{total}</div>
              <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                <button className="btn" onClick={() => alert("Proceeding to Checkout (mock)")}>Checkout</button>
                <button className="ghost" onClick={() => clearCart()}>Clear</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------------------- App (Router + Provider) ---------------------- */
export default function App() {
  const [injected, setInjected] = useState(false);

  useEffect(() => {
    if (!injected) {
      injectStyles();
      setInjected(true);
    }
  }, [injected]);

  return (
    <CartProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </CartProvider>
  );
}

const AppShell = () => {
  const { cart } = useCart();

  return (
    <>
      <Navbar cartCount={cart.reduce((s, i) => s + i.qty, 0)} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurants" element={<RestaurantList />} />
        <Route path="/restaurant/:id" element={<RestaurantDetails />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="*" element={<Home />} />
      </Routes>

      {/* Small floating cart preview for quick access */}
      <FloatingCart />
    </>
  );
};

const FloatingCart = () => {
  const { cart, total } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) return null;

  return (
    <div className="cart-panel" onClick={() => navigate("/cart")}> 
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <div style={{ fontWeight: 700 }}>Cart</div>
        <div className="small">₹{total}</div>
      </div>
      {cart.map((it) => (
        <div key={it.id} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
          <img src={it.image} alt={it.name} style={{ width: 60, height: 48, objectFit: "cover", borderRadius: 6 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700 }}>{it.name}</div>
            <div className="small">Qty: {it.qty}</div>
          </div>
          <div style={{ fontWeight: 700 }}>₹{it.price * it.qty}</div>
        </div>
      ))}
      <div style={{ textAlign: "center", marginTop: 8 }}>
        <div className="small">Tap to view full cart</div>
      </div>
    </div>
  );
};
