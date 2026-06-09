import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const {
    cartItems,
    removeFromCart,
    clearCart,
  } = useCart();

  const [orderPlaced, setOrderPlaced] = useState(false);

  const totalPrice = cartItems.reduce((total, item) => {
    const price = Number(
      item.price.replace("₹", "").replace(/,/g, "")
    );

    return total + price;
  }, 0);

  const handleCheckout = () => {
    setOrderPlaced(true);
    clearCart();
  };

  return (
    <>
      <section
        id="cart"
        className="bg-black text-white py-20"
      >
        <div className="max-w-4xl mx-auto px-6">

          <h2 className="text-4xl font-bold mb-8">
            Shopping Cart
          </h2>

          {cartItems.length === 0 ? (
            <p className="text-gray-400">
              Your cart is empty.
            </p>
          ) : (
            <>
              <div className="space-y-4">
                {cartItems.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center bg-white/5 p-4 rounded-xl"
                  >
                    <h3>{item.name}</h3>

                    <div className="flex items-center gap-4">
                      <span className="text-cyan-400">
                        {item.price}
                      </span>

                      <button
                        onClick={() => removeFromCart(index)}
                        className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">

                <div className="flex justify-between items-center text-2xl font-bold">
                  <span>Total:</span>

                  <span className="text-cyan-400">
                    ₹{totalPrice.toLocaleString()}
                  </span>
                </div>

                <button
                  onClick={handleCheckout}
                  className="mt-6 w-full bg-green-500 hover:bg-green-600 py-3 rounded-xl text-lg font-bold"
                >
                  Checkout
                </button>

              </div>
            </>
          )}

        </div>
      </section>

      {orderPlaced && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

          <div className="bg-slate-900 p-8 rounded-2xl text-center border border-green-500">

            <h2 className="text-3xl font-bold text-green-400 mb-4">
              Order Placed Successfully 🎉
            </h2>

            <p className="text-gray-300 mb-6">
              Thank you for shopping with ShopSmart AI.
            </p>

            <button
              onClick={() => setOrderPlaced(false)}
              className="bg-cyan-500 hover:bg-cyan-600 px-6 py-2 rounded-lg"
            >
              Close
            </button>

          </div>

        </div>
      )}
    </>
  );
}