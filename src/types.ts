export interface Product {
  id: string;
  stripePriceId: string;
  name: string;
  description: string;
  price: number;
  category: 'juice' | 'smoothie' | 'bowl' | 'treat';
  image: string;
  inStock: boolean;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: Date;
  customerEmail: string;
  shippingAddress: Address;
}

export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface Address {
  id?: string;
  userId?: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault?: boolean;
}

export interface SavedPaymentMethod {
  id: string;
  userId: string;
  stripePaymentMethodId: string;
  last4: string;
  brand: string;
  expiryMonth: number;
  expiryYear: number;
  isDefault: boolean;
}
