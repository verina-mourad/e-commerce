import { getUserToken } from "@src/getUserToken";
import { getCartData } from "@src/cartAction";

export async function GET() {
  const token = await getUserToken(); // Server-only
  let count = 0;

  if (token) {
    const data = await getCartData();
    count = data.data.products.reduce((total, item) => total + item.count, 0);
  }

  return new Response(JSON.stringify({ count }), { status: 200 });
}