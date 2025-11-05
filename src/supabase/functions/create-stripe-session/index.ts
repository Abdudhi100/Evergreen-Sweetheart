// src/supabase/functions/server/create-stripe-session/index.ts
import "https://deno.land/std@0.224.0/dotenv/load.ts";
import { serve } from "std/server";

const STRIPE_SECRET = Deno.env.get("STRIPE_SECRET_KEY");

if (!STRIPE_SECRET) {
  console.error("STRIPE_SECRET_KEY not set");
}

// Basic allow-list validation (optional but recommended)
// If you want strict validation add known allowed price IDs or product mapping here.
const ALLOWED_PRICE_PREFIX = "price_"; // simple check

async function handler(req: Request) {
  try {
    if (req.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405 });
    }

    if (!STRIPE_SECRET) {
      return new Response(JSON.stringify({ error: "Server misconfigured" }), { status: 500 });
    }

    const body = await req.json();
    const { items, successUrl, cancelUrl, customerEmail } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return new Response(JSON.stringify({ error: "No items provided" }), { status: 400 });
    }

    // build form-encoded body for Stripe
    const form = new URLSearchParams();
    form.append("mode", "payment");
    form.append("payment_method_types[0]", "card");
    form.append("success_url", successUrl ?? "https://example.com/success");
    form.append("cancel_url", cancelUrl ?? "https://example.com/cancel");
    if (customerEmail) form.append("customer_email", customerEmail);

    // Append line items (expects items like { price: 'price_xxx', quantity: 1 })
    items.forEach((it: any, idx: number) => {
      if (!it.price || typeof it.price !== "string") {
        throw new Error("Each item must include a Stripe price ID string 'price'");
      }
      if (!it.price.startsWith(ALLOWED_PRICE_PREFIX)) {
        throw new Error("Invalid price id");
      }
      form.append(`line_items[${idx}][price]`, it.price);
      form.append(`line_items[${idx}][quantity]`, String(it.quantity ?? 1));
    });

    // Optional: attach metadata for order correlation
    // form.append("metadata[order_id]", "your_local_order_id");

    const resp = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${STRIPE_SECRET}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form.toString(),
    });

    const data = await resp.json();

    if (!resp.ok) {
      console.error("Stripe error:", data);
      return new Response(JSON.stringify({ error: data }), { status: 400 });
    }

    return new Response(JSON.stringify({ sessionId: data.id }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

  } catch (err: any) {
    console.error("create-stripe-session error:", err);
    const msg = err?.message ?? "Internal server error";
    return new Response(JSON.stringify({ error: msg }), { status: 500 });
  }
}

serve(handler);
