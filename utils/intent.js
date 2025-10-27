export function parseIntent(message) {
  const text = message.toLowerCase();
  let brand = null;
  let budget = null;

  // 🔹 List of known brands
  const brands = [
    "iphone",
    "apple",
    "samsung",
    "redmi",
    "mi",
    "xiaomi",
    "vivo",
    "oppo",
    "realme",
    "oneplus"
  ];

  // 🔹 Detect brand
  for (const b of brands) {
    if (text.includes(b)) {
      // special case: if "iphone" is mentioned, treat it as "apple"
      brand = b === "iphone" ? "apple" : b;
      break;
    }
  }

  // 🔹 Detect budget (numbers like 15000, 60000, etc.)
  const budgetMatch = text.match(/\d{4,6}/);
  if (budgetMatch) budget = parseInt(budgetMatch[0]);

  return { brand, budget };
}
