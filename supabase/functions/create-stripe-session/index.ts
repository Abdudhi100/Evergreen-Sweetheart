// supabase/functions/create-stripe-session/index.ts
import "https://deno.land/std@0.224.0/dotenv/load.ts";
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

// ✅ Load Stripe secret key from environment
const STRIPE_SECRET = Deno.env.get("STRIPE_SECRET_KEY");
if (!STRIPE_SECRET) {
  console.error("❌ Missing STRIPE_SECRET_KEY in environment variables");
}

// ✅ CORS settings (restrict to your frontend domain in production)
const corsHeaders = {
  "Access-Control-Allow-Origin": "*", // e.g. "https://evergreen.com"
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

// ✅ Only allow Stripe price IDs that start with price_
const ALLOWED_PRICE_PREFIX = "price_";

// ✅ Start Supabase Edge Function
serve(async (req: Request) => {
  // Handle preflight requests
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  // Restrict to POST only
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    if (!STRIPE_SECRET) {
      throw new Error("Server misconfigured: Missing STRIPE_SECRET_KEY");
    }

    // Parse the incoming JSON body
    const body = await req.json();
    const { items, successUrl, cancelUrl, customerEmail } = body;

    if (!Array.isArray(items) || items.length === 0) {
      return new Response(JSON.stringify({ error: "No items provided" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // ✅ Build URL-encoded form data for Stripe Checkout
    const form = new URLSearchParams({
      mode: "payment",
      "payment_method_types[0]": "card",
      success_url: successUrl ?? "https://example.com/success",
      cancel_url: cancelUrl ?? "https://example.com/cancel",
    });

    if (customerEmail) form.append("customer_email", customerEmail);

    items.forEach((it: any, idx: number) => {
      if (!it.price || typeof it.price !== "string") {
        throw new Error("Each item must include a valid 'price' ID string");
      }
      if (!it.price.startsWith(ALLOWED_PRICE_PREFIX)) {
        throw new Error(`Invalid price ID format: ${it.price}`);
      }
      form.append(`line_items[${idx}][price]`, it.price);
      form.append(`line_items[${idx}][quantity]`, String(it.quantity ?? 1));
    });

    // ✅ Call Stripe API
    const resp = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${STRIPE_SECRET}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form.toString(),
    });

    const data = await resp.json();

    if (!resp.ok) {
      console.error("❌ Stripe API error:", data);
      return new Response(
        JSON.stringify({ error: data.error?.message ?? "Stripe error" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // ✅ Stripe.js (latest versions) no longer use `redirectToCheckout`
    // So your frontend should redirect using `window.location.href = data.url`
    return new Response(JSON.stringify({ url: data.url }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (err: any) {
    console.error("❌ create-stripe-session error:", err);
    return new Response(JSON.stringify({ error: err.message ?? "Internal error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
