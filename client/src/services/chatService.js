import axios from "axios";

const API_URL = "http://localhost:5000/api/chat";

export const sendMessage = async (
  message,
  cartItems = []
) => {
  const response = await axios.post(API_URL, {
    message,
    cartItems,
  });

  return response.data.reply;
};