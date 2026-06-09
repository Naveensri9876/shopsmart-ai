import { useState } from "react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductModal from "./ProductModal";

export default function FeaturedProducts({ searchTerm = "" }) {
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = products.filter((product) => {
    const search = searchTerm.toLowerCase().trim();

    if (!search) return true;

    // Phones / Mobiles
    if (
      search === "phone" ||
      search === "phones" ||
      search === "mobile" ||
      search === "mobiles"
    ) {
      return product.category === "phone";
    }

    // Laptops
    if (
      search === "laptop" ||
      search === "laptops"
    ) {
      return product.category === "laptop";
    }

    // Headphones
    if (
      search === "headphone" ||
      search === "headphones"
    ) {
      return product.category === "headphone";
    }

    // Watches
    if (
      search === "watch" ||
      search === "watches"
    ) {
      return product.category === "watch";
    }

    return (
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search)
    );
  });

  return (
    <section
      id="products"
      className="bg-black text-white py-20"
    >
      <h2 className="text-4xl font-bold text-center mb-12">
        Featured Products
      </h2>

      {filteredProducts.length === 0 ? (
        <div className="text-center text-gray-400 text-xl">
          No products found
        </div>
      ) : (
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-400 transition cursor-pointer"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-56 w-full object-cover"
              />

              <div className="p-5">
                <h3 className="text-xl font-semibold">
                  {product.name}
                </h3>

                <p className="text-cyan-400 mt-2">
                  {product.price}
                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                  }}
                  className="w-full mt-4 bg-cyan-500 hover:bg-cyan-600 py-2 rounded-lg"
                >
                  Add To Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}