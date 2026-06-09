import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cartItems } = useCart();

  const scrollToSection = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-black/70 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        <h1
          onClick={() => scrollToSection("home")}
          className="text-3xl font-bold text-cyan-400 cursor-pointer"
        >
          ShopSmart AI
        </h1>

        <div className="flex gap-8 text-white">

          <button
            onClick={() => scrollToSection("home")}
            className="hover:text-cyan-400 transition"
          >
            Home
          </button>

          <button
            onClick={() => scrollToSection("products")}
            className="hover:text-cyan-400 transition"
          >
            Products
          </button>

          <button
            onClick={() => scrollToSection("cart")}
            className="hover:text-cyan-400 transition"
          >
            Cart ({cartItems.length})
          </button>

        </div>

      </div>
    </nav>
  );
}