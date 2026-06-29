import axios from "axios";

const API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const MODEL = import.meta.env.VITE_GROQ_MODEL;

if (!API_KEY) {
  console.error("❌ Missing Groq API Key in .env");
}

const URL = "https://api.groq.com/openai/v1/chat/completions";

export async function callGroq(messages) {
  try {
    const res = await axios.post(
      URL,
      {
        model: MODEL || "llama-3.1-8b-instant",
        messages,
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return res.data.choices[0].message.content;
  } catch (err) {
    console.error("Groq API Error:", err.response?.data || err.message);
    throw new Error("Groq request failed");
  }
}