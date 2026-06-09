const categories = [
  "Mobiles",
  "Laptops",
  "Smart Watches",
  "Headphones",
  "Cameras",
  "Accessories",
];

export default function Categories() {
  return (
    <section className="bg-black text-white py-20">

      <h2 className="text-4xl font-bold text-center mb-12">
        Browse Categories
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-6 px-6">

        {categories.map((item) => (
          <div
            key={item}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:border-cyan-400 transition"
          >
            {item}
          </div>
        ))}

      </div>
    </section>
  );
}