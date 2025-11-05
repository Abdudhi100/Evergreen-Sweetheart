import React, { useState } from "react";
import { supabase } from "../lib/supabase";
import { CartItem } from "../types";
import { products } from "../lib/products";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Separator } from "./ui/separator";
import { Lock, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

interface CheckoutFormProps {
  items: CartItem[];
  onBack: () => void;
}

export function CheckoutForm({ items, onBack }: CheckoutFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "Nigeria",
  });

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckout = async () => {
    setLoading(true);
    try {
      // 🔐 Ensure logged-in session
      const sessionRes = await supabase.auth.getSession();
      const session = sessionRes.data?.session;
      if (!session) {
        toast.error("Please log in to continue.");
        return;
      }

      // 🧩 Prepare Stripe payload
      const payloadItems = items.map(({ product, quantity }) => {
        const matched = products.find((p) => p.id === product.id);
        if (!matched?.stripePriceId) {
          throw new Error(`Missing Stripe price ID for ${product.name}`);
        }
        return { price: matched.stripePriceId, quantity };
      });

      // 🌐 Call Supabase Edge Function
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-stripe-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            items: payloadItems,
            successUrl: `${window.location.origin}/success`,
            cancelUrl: `${window.location.origin}/cart`,
            customerEmail: formData.email || session.user.email,
          }),
        }
      );

      const data = await response.json();

      // 🧠 Handle Stripe response
      if (!response.ok || !data?.url) {
        console.error("Stripe session error:", data);
        toast.error(data?.error || "Failed to start checkout. Please try again.");
        return;
      }

      // ✅ Redirect directly via returned Stripe Checkout URL
      window.location.href = data.url;
    } catch (err: any) {
      console.error("Checkout error:", err);
      toast.error(err.message || "Something went wrong during checkout.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button variant="ghost" onClick={onBack} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Cart
        </Button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact + Shipping */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>We’ll send your receipt here</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <InputField
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
                <InputField
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Shipping Address</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <InputField
                  label="Street"
                  name="street"
                  value={formData.street}
                  onChange={handleInputChange}
                />
                <div className="grid grid-cols-2 gap-4">
                  <InputField
                    label="City"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                  />
                  <InputField
                    label="State"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <InputField
                    label="ZIP"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                  />
                  <InputField
                    label="Country"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-4">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{item.product.name}</p>
                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                      </div>
                      <div className="text-sm font-medium">
                        #{(item.product.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                <Separator />
                <SummaryRow label="Subtotal" value={subtotal} />
                <SummaryRow label="Tax (10%)" value={tax} />
                <Separator />
                <SummaryRow label="Total" value={total} bold />

                <Button
                  onClick={handleCheckout}
                  disabled={loading}
                  className="w-full bg-green-600 hover:bg-green-700"
                  size="lg"
                >
                  {loading ? (
                    "Redirecting..."
                  ) : (
                    <>
                      <Lock className="w-4 h-4 mr-2" /> Pay ${total.toFixed(2)}
                    </>
                  )}
                </Button>
                <p className="text-xs text-center text-gray-500">
                  Payments are securely processed by Stripe
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputField({
  label,
  name,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} type={type} value={value} onChange={onChange} required />
    </div>
  );
}

function SummaryRow({
  label,
  value,
  bold = false,
}: {
  label: string;
  value: number;
  bold?: boolean;
}) {
  return (
    <div className={`flex justify-between text-sm ${bold ? "font-semibold" : ""}`}>
      <span>{label}</span>
      <span>${value.toFixed(2)}</span>
    </div>
  );
}
