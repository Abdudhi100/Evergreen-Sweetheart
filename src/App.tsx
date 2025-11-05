import { useState, useEffect } from "react";
import { Product, CartItem } from "./types";
import { products } from "./lib/products";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { FeaturesSection } from "./components/FeaturesSection";
import { ProductGrid } from "./components/ProductGrid";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { AboutSection } from "./components/AboutSection";
import { NewsletterSection } from "./components/NewsletterSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { Cart } from "./components/Cart";
import { CheckoutForm } from "./components/CheckoutForm";
import { AccountPage } from "./components/AccountPage";
import { LoginForm } from "./components/auth/LoginForm";
import { SignupForm } from "./components/auth/SignupForm";
import { PasswordResetForm } from "./components/auth/PasswordResetForm";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner";
import { supabase } from "./lib/supabase";

type AppView =
  | "home"
  | "checkout"
  | "success"
  | "account"
  | "login"
  | "signup"
  | "reset-password";

export default function App() {
  const [view, setView] = useState<AppView>("home");
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [orderId, setOrderId] = useState("");

  // Check authentication status on mount
  useEffect(() => {
    checkAuth();

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setIsAuthenticated(!!session);

      if (event === "SIGNED_IN") {
        toast.success("Successfully signed in!");
      } else if (event === "SIGNED_OUT") {
        toast.success("Successfully signed out");
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const checkAuth = async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    setIsAuthenticated(!!session);
  };

  const addToCart = (product: Product) => {
    setCartItems((items) => {
      const existing = items.find(
        (item) => item.product.id === product.id,
      );
      if (existing) {
        toast.success(`Added another ${product.name} to cart`);
        return items.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      toast.success(`${product.name} added to cart`);
      return [...items, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (
    productId: string,
    quantity: number,
  ) => {
    if (quantity < 1) return;
    setCartItems((items) =>
      items.map((item) =>
        item.product.id === productId
          ? { ...item, quantity }
          : item,
      ),
    );
  };

  const removeItem = (productId: string) => {
    setCartItems((items) =>
      items.filter((item) => item.product.id !== productId),
    );
    toast.success("Item removed from cart");
  };

  const handleCheckout = async () => {
    // Check if user is authenticated
    if (!isAuthenticated) {
      setCartOpen(false);
      toast.error("Please sign in to checkout");
      setView("login");
      return;
    }

    setCartOpen(false);
    setView("checkout");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCheckoutSuccess = (newOrderId: string) => {
    setOrderId(newOrderId);
    setCartItems([]);
    setView("success");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToCart = () => {
    setView("home");
    setCartOpen(true);
  };

  const handleBackToHome = () => {
    setView("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLoginSuccess = () => {
    setView("home");
    checkAuth();
  };

  const handleLogout = () => {
    setView("home");
    setIsAuthenticated(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  // Auth views
  if (view === "login") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center px-4 py-12">
        <LoginForm
          onSuccess={handleLoginSuccess}
          onSwitchToSignup={() => setView("signup")}
          onSwitchToReset={() => setView("reset-password")}
        />
        <Toaster />
      </div>
    );
  }

  if (view === "signup") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center px-4 py-12">
        <SignupForm
          onSuccess={handleLoginSuccess}
          onSwitchToLogin={() => setView("login")}
        />
        <Toaster />
      </div>
    );
  }

  if (view === "reset-password") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center px-4 py-12">
        <PasswordResetForm onBack={() => setView("login")} />
        <Toaster />
      </div>
    );
  }

  if (view === "account") {
    return (
      <>
        <AccountPage
          onLogout={handleLogout}
          onBack={handleBackToHome}
        />
        <Toaster />
      </>
    );
  }

  if (view === "checkout") {
    return (
      <>
        <CheckoutForm
          items={cartItems}
          onBack={handleBackToCart}
          onSuccess={handleCheckoutSuccess}
        />
        <Toaster />
      </>
    );
  }

  if (view === "success") {
    return (
      <>
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center space-y-6">
            {/* Success Icon */}
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <svg
                className="w-10 h-10 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            {/* Success Message */}
            <div className="space-y-2">
              <h2 className="text-gray-900">
                Order Placed Successfully!
              </h2>
              <p className="text-gray-600">
                Thank you for your order. We'll send you a
                confirmation email shortly with your order
                details.
              </p>
            </div>

            {/* Order Details */}
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <p className="text-sm text-gray-600">
                Order Number
              </p>
              <p className="text-gray-900">
                #{orderId.slice(0, 8).toUpperCase()}
              </p>
            </div>

            {/* CTAs */}
            <div className="space-y-3">
              <button
                onClick={() => setView("account")}
                className="w-full bg-green-600 hover:bg-green-700 text-white rounded-lg px-6 py-3 transition-colors"
              >
                View Order Details
              </button>
              <button
                onClick={handleBackToHome}
                className="w-full border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg px-6 py-3 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
        <Toaster />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar
        cartItemCount={totalItems}
        onCartClick={() => setCartOpen(true)}
        isAuthenticated={isAuthenticated}
        onAccountClick={() => setView("account")}
        onLoginClick={() => setView("login")}
      />

      <main>
        <Hero />
        <FeaturesSection />
        <ProductGrid
          products={products}
          onAddToCart={addToCart}
        />
        <TestimonialsSection />
        <AboutSection />
        <NewsletterSection />
        <ContactSection />
      </main>

      <Footer />

      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={handleCheckout}
      />

      <Toaster />
    </div>
  );
}