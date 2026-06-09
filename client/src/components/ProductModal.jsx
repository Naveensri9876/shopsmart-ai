export default function ProductModal({ product, onClose }) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <div className="bg-slate-900 text-white rounded-2xl p-6 w-[500px] relative">

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-xl"
        >
          ✖
        </button>

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover rounded-xl"
        />

        <h2 className="text-3xl font-bold mt-4">
          {product.name}
        </h2>

        <p className="text-cyan-400 text-xl mt-2">
          {product.price}
        </p>

        <p className="text-gray-300 mt-4">
          Premium quality {product.category}.
          Perfect for everyday use.
        </p>

      </div>
    </div>
  );
}