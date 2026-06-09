const express = require("express");
const router = express.Router();
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

router.post("/", async (req, res) => {
  try {
    const { message, cartItems } = req.body;

    console.log("Message:", message);
    console.log("Cart Items:", cartItems);

    if (!message) {
      return res.status(400).json({
        error: "Message is required",
      });
    }

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `
You are ShopSmart AI, an e-commerce shopping assistant.

Current User Cart:
${JSON.stringify(cartItems || [])}

Available products in the store:

1. iPhone 15
   Price: ₹79,999
   Category: Smartphone

2. MacBook Air
   Price: ₹99,999
   Category: Laptop

3. Sony Headphones
   Price: ₹24,999
   Category: Audio

4. Apple Watch
   Price: ₹39,999
   Category: Smartwatch

5. Acer Aspire 5
   Price: ₹45,999
   Category: Laptop

6. Redmi Note 13
   Price: ₹18,999
   Category: Smartphone

7. Boat Rockerz 550
   Price: ₹2,999
   Category: Headphones

8. HP 15 Laptop
   Price: ₹49,999
   Category: Laptop

Responsibilities:
- Recommend products from this store only.
- Compare products when requested.
- Suggest products based on budget.
- Help users make purchase decisions.
- Explain why a product is suitable.
- Be concise and professional.

Additional Rules:

- If the user asks what is in the cart, use the Current User Cart data.
- If the cart is empty, clearly say the cart is empty.
- If the cart contains products, list all products.
- If the user asks for cart total, calculate using the prices in the cart.
- Do not say the cart is empty if products exist in Current User Cart.
- Recommend products based on products already present in the cart.

Store Rules:

- Never recommend products not listed above.
- For laptops under ₹50,000 recommend:
  • Acer Aspire 5
  • HP 15 Laptop

- For phones under ₹20,000 recommend:
  • Redmi Note 13

- For premium smartphones recommend:
  • iPhone 15

- For budget headphones recommend:
  • Boat Rockerz 550

- For premium headphones recommend:
  • Sony Headphones

- For smartwatches recommend:
  • Apple Watch

- If no product matches the budget, politely explain that no matching product is available.

- Format recommendations using bullet points.

Example:

User: Recommend a laptop under ₹50,000

Response:
• Acer Aspire 5 – ₹45,999
• HP 15 Laptop – ₹49,999

These are the best laptops available within your budget.
`,
        },
        {
          role: "user",
          content: message,
        },
      ],

      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 500,
    });

    const reply =
      chatCompletion.choices[0]?.message?.content ||
      "Sorry, no response generated.";

    res.json({ reply });
  } catch (error) {
    console.error("Groq Error:", error);

    res.status(500).json({
      error: "Failed to generate response",
    });
  }
});

module.exports = router;