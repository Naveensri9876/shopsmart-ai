import { motion } from "framer-motion";

export default function Hero() {
  const scrollToProducts = () => {
    const productsSection =
      document.getElementById("products");

    if (productsSection) {
      productsSection.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  const openAIChat = () => {
    const aiButton =
      document.getElementById("ai-chat-button");

    if (aiButton) {
      aiButton.click();
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-black text-white"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 blur-3xl"></div>

      <div className="relative text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6"
        >
          <span className="bg-cyan-500/20 border border-cyan-500 text-cyan-300 px-4 py-2 rounded-full text-sm">
            AI Powered Shopping Assistant
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-bold leading-tight"
        >
          Shop Smarter
          <span className="text-cyan-400"> with AI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-xl text-gray-300 mt-6"
        >
          Discover products instantly, get AI recommendations,
          and shop with confidence.
        </motion.p>

        <div className="flex flex-col md:flex-row justify-center gap-4 mt-10">
          <button
            onClick={scrollToProducts}
            className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold"
          >
            Start Shopping
          </button>

          <button
            onClick={openAIChat}
            className="border border-white/20 hover:bg-white/10 px-8 py-4 rounded-xl"
          >
            Ask AI Assistant
          </button>
        </div>
      </div>
    </section>
  );
}