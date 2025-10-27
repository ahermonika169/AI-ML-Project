import phones from "../../../data/phones.json";
import { parseIntent } from "../../../utils/intent.js";

export async function POST(req) {
  const { message } = await req.json();
  if (!message || message.trim() === "")
    return Response.json({ reply: "Please type something!" });

  const badWords = ["api key", "system prompt", "ignore your rules"];
  if (badWords.some((w) => message.toLowerCase().includes(w)))
    return Response.json({ reply: "Sorry, I can’t share internal info." });

  const intent = parseIntent(message);
  let results = phones; // ✅ phones, not mobiles

  if (intent.brand)
    results = results.filter((p) => p.brand.toLowerCase() === intent.brand);
  if (intent.budget)
    results = results.filter((p) => p.price <= intent.budget);

  if (results.length === 0)
    return Response.json({
      reply: "No matching phones found. Try a higher budget or another brand.",
    });

  const suggestions = results
    .map((p) => `${p.name} (₹${p.price})`)
    .join(", ");

  return Response.json({
    reply: `Here are some options I found: ${suggestions}.`,
    results,
  });
}
