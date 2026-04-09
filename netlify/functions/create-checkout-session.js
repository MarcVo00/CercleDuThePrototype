const Stripe = require('stripe');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

// Fetch product prices from Supabase to prevent client-side price manipulation
async function fetchProductPrices(productIds) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/products?id=in.(${productIds.map(id => `"${id}"`).join(',')})&select=id,name,price,price_pro`,
    {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      },
    }
  );
  if (!res.ok) return null;
  return res.json();
}

// Fetch active coupon from Supabase
async function fetchCoupon(code) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/coupons?code=eq.${encodeURIComponent(code)}&active=eq.true&select=code,type,value`,
    {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      },
    }
  );
  if (!res.ok) return null;
  const data = await res.json();
  return data.length > 0 ? data[0] : null;
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

  let body;
  try {
    body = JSON.parse(event.body);
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON' }) };
  }

  const { items, shipping, couponCode, successUrl, cancelUrl } = body;

  if (!items || !items.length || !successUrl || !cancelUrl) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Missing required fields' }) };
  }

  // Validate successUrl and cancelUrl are from same origin
  try {
    const allowedOrigins = ['https://cercledethe.netlify.app', 'http://localhost'];
    const successOrigin = new URL(successUrl).origin;
    const cancelOrigin = new URL(cancelUrl).origin;
    if (!allowedOrigins.some(o => successOrigin.startsWith(o)) ||
        !allowedOrigins.some(o => cancelOrigin.startsWith(o))) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Invalid redirect URL' }) };
    }
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid URL format' }) };
  }

  // Validate item IDs format
  for (const item of items) {
    if (!item.id || !/^[a-zA-Z0-9-]+$/.test(item.id)) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Invalid product ID' }) };
    }
    if (!Number.isInteger(item.qty) || item.qty < 1 || item.qty > 99) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Invalid quantity' }) };
    }
  }

  // Fetch real prices from Supabase (server-side verification)
  const productIds = items.map(i => i.id);
  const products = await fetchProductPrices(productIds);
  if (!products) {
    return { statusCode: 500, body: JSON.stringify({ error: 'Failed to verify prices' }) };
  }

  const productMap = {};
  products.forEach(p => { productMap[p.id] = p; });

  // Build line items with SERVER-VERIFIED prices
  const line_items = [];
  for (const item of items) {
    const product = productMap[item.id];
    if (!product) {
      return { statusCode: 400, body: JSON.stringify({ error: `Product not found: ${item.id}` }) };
    }
    // Use price_pro if provided by client AND exists in DB, otherwise use regular price
    const price = (item.usePro && product.price_pro) ? product.price_pro : product.price;

    line_items.push({
      price_data: {
        currency: 'chf',
        product_data: { name: product.name },
        unit_amount: Math.round(price * 100),
      },
      quantity: item.qty,
    });
  }

  // Add shipping (server-calculated)
  const subtotal = line_items.reduce((s, li) => s + li.price_data.unit_amount * li.quantity, 0) / 100;
  const FREE_SHIPPING = 80;
  let serverShipping = subtotal >= FREE_SHIPPING ? 0 : 6.90;

  // Build session params
  const sessionParams = {
    payment_method_types: ['card'],
    mode: 'payment',
    line_items,
    success_url: successUrl,
    cancel_url: cancelUrl,
  };

  // Verify and apply coupon from DB (not from client)
  if (couponCode) {
    const coupon = await fetchCoupon(couponCode);
    if (coupon) {
      if (coupon.type === 'shipping') {
        serverShipping = 0;
      } else {
        let discountAmount = 0;
        if (coupon.type === 'percent') discountAmount = Math.round(subtotal * coupon.value);
        if (coupon.type === 'fixed') discountAmount = Math.round(Math.min(coupon.value, subtotal) * 100);

        if (discountAmount > 0) {
          const stripeCoupon = await stripe.coupons.create({
            amount_off: discountAmount,
            currency: 'chf',
            duration: 'once',
            name: couponCode,
          });
          sessionParams.discounts = [{ coupon: stripeCoupon.id }];
        }
      }
    }
  }

  // Add shipping line if applicable
  if (serverShipping > 0) {
    line_items.push({
      price_data: {
        currency: 'chf',
        product_data: { name: 'Livraison' },
        unit_amount: Math.round(serverShipping * 100),
      },
      quantity: 1,
    });
  }

  try {
    const session = await stripe.checkout.sessions.create(sessionParams);
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: session.url }),
    };
  } catch (err) {
    console.error('Stripe error:', err.message);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Payment processing error' }),
    };
  }
};
