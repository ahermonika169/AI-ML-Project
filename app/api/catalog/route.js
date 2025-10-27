import phones from "../../../data/phones.json";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const brand = searchParams.get("brand");
  const budget = searchParams.get("budget");

  let results = phones;

  if (brand) {
    results = results.filter(
      (p) => p.brand.toLowerCase() === brand.toLowerCase()
    );
  }

  if (budget) {
    results = results.filter((p) => p.price <= parseInt(budget));
  }

  return Response.json(results);
}
