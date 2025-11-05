import "https://deno.land/std@0.224.0/dotenv/load.ts";
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { createClient } from '@supabase/supabase-js';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Middleware
app.use('*', cors());
app.use('*', logger(console.log));

// Create Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
);

// Helper function to verify auth and get user
async function getAuthenticatedUser(request: Request) {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader) {
    return null;
  }

  const token = authHeader.replace('Bearer ', '');
  const { data: { user }, error } = await supabase.auth.getUser(token);
  
  if (error || !user) {
    console.log('Authentication error:', error);
    return null;
  }

  return user;
}

// Routes

// Create order
app.post('/make-server-e78834d3/orders', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const body = await c.req.json();
    const { items, subtotal, tax, total, customerEmail, shippingAddress } = body;

    const orderId = crypto.randomUUID();
    const order = {
      id: orderId,
      userId: user.id,
      items,
      subtotal,
      tax,
      total,
      status: 'completed',
      createdAt: new Date().toISOString(),
      customerEmail,
      shippingAddress,
    };

    // Save order to KV store
    await kv.set(`order:${orderId}`, order);
    
    // Add order to user's order list
    const userOrdersKey = `user:${user.id}:orders`;
    const existingOrders = await kv.get(userOrdersKey) || [];
    await kv.set(userOrdersKey, [...existingOrders, orderId]);

    console.log(`Order created successfully: ${orderId} for user ${user.id}`);
    return c.json({ orderId, order });
  } catch (error) {
    console.error('Error creating order:', error);
    return c.json({ error: 'Failed to create order' }, 500);
  }
});

// Get user's orders
app.get('/make-server-e78834d3/orders', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userOrdersKey = `user:${user.id}:orders`;
    const orderIds = await kv.get(userOrdersKey) || [];
    
    const orders = await Promise.all(
      orderIds.map(async (id: string) => {
        const order = await kv.get(`order:${id}`);
        return order;
      })
    );

    // Filter out null values and sort by date (newest first)
    const validOrders = orders
      .filter(order => order !== null)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    console.log(`Retrieved ${validOrders.length} orders for user ${user.id}`);
    return c.json(validOrders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return c.json({ error: 'Failed to fetch orders' }, 500);
  }
});

// Create address
app.post('/make-server-e78834d3/addresses', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const body = await c.req.json();
    const addressId = crypto.randomUUID();
    const address = {
      id: addressId,
      userId: user.id,
      ...body,
    };

    // Save address to KV store
    await kv.set(`address:${addressId}`, address);
    
    // Add address to user's address list
    const userAddressesKey = `user:${user.id}:addresses`;
    const existingAddresses = await kv.get(userAddressesKey) || [];
    await kv.set(userAddressesKey, [...existingAddresses, addressId]);

    console.log(`Address created successfully: ${addressId} for user ${user.id}`);
    return c.json({ addressId, address });
  } catch (error) {
    console.error('Error creating address:', error);
    return c.json({ error: 'Failed to create address' }, 500);
  }
});

// Get user's addresses
app.get('/make-server-e78834d3/addresses', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userAddressesKey = `user:${user.id}:addresses`;
    const addressIds = await kv.get(userAddressesKey) || [];
    
    const addresses = await Promise.all(
      addressIds.map(async (id: string) => {
        const address = await kv.get(`address:${id}`);
        return address;
      })
    );

    // Filter out null values
    const validAddresses = addresses.filter(address => address !== null);

    console.log(`Retrieved ${validAddresses.length} addresses for user ${user.id}`);
    return c.json(validAddresses);
  } catch (error) {
    console.error('Error fetching addresses:', error);
    return c.json({ error: 'Failed to fetch addresses' }, 500);
  }
});

// Delete address
app.delete('/make-server-e78834d3/addresses/:id', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const addressId = c.req.param('id');
    
    // Verify address belongs to user
    const address = await kv.get(`address:${addressId}`);
    if (!address || address.userId !== user.id) {
      return c.json({ error: 'Address not found or unauthorized' }, 404);
    }

    // Delete address
    await kv.del(`address:${addressId}`);
    
    // Remove from user's address list
    const userAddressesKey = `user:${user.id}:addresses`;
    const addressIds = await kv.get(userAddressesKey) || [];
    await kv.set(userAddressesKey, addressIds.filter((id: string) => id !== addressId));

    console.log(`Address deleted successfully: ${addressId} for user ${user.id}`);
    return c.json({ success: true });
  } catch (error) {
    console.error('Error deleting address:', error);
    return c.json({ error: 'Failed to delete address' }, 500);
  }
});

// Health check
app.get('/make-server-e78834d3/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

Deno.serve(app.fetch);
