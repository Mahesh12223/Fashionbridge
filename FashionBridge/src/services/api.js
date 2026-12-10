// API service for FashionBridge interacting with JSON Server (db.json)
// Includes resilient fallback data synchronization

const API_BASE_URL = 'http://localhost:5000';

// Fallback initial products from db.json
import initialDb from '../../db.json';

const getLocalDb = () => {
  try {
    const local = localStorage.getItem('fashionbridge_db_fallback');
    if (local) return JSON.parse(local);
  } catch (e) {
    console.error('Error loading fallback DB', e);
  }
  return initialDb;
};

const saveLocalDb = (db) => {
  try {
    localStorage.setItem('fashionbridge_db_fallback', JSON.stringify(db));
  } catch (e) {
    console.error('Error saving fallback DB', e);
  }
};

// Initialize fallback db if empty
if (!localStorage.getItem('fashionbridge_db_fallback')) {
  saveLocalDb(initialDb);
}

export const api = {
  // === PRODUCTS ===
  getProducts: async (params = {}) => {
    try {
      const query = new URLSearchParams(params).toString();
      const url = `${API_BASE_URL}/products${query ? `?${query}` : ''}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Network error');
      return await res.json();
    } catch (err) {
      console.warn('JSON Server not reached, using local data:', err.message);
      const db = getLocalDb();
      let list = [...(db.products || [])];
      
      if (params.category && params.category !== 'all') {
        list = list.filter(p => p.category.toLowerCase() === params.category.toLowerCase());
      }
      if (params.q) {
        const q = params.q.toLowerCase();
        list = list.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
      }
      return list;
    }
  },

  getProductById: async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/products/${id}`);
      if (!res.ok) throw new Error('Product not found');
      return await res.json();
    } catch (err) {
      const db = getLocalDb();
      const product = db.products.find(p => p.id === id);
      if (!product) throw new Error('Product not found');
      return product;
    }
  },

  createProduct: async (productData) => {
    const newProduct = {
      ...productData,
      id: productData.id || `p-${Date.now()}`,
      rating: productData.rating || 5.0,
      reviewCount: productData.reviewCount || 1,
      inStock: true,
      stockCount: Number(productData.stockCount) || 10
    };

    try {
      const res = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
      });
      if (res.ok) {
        const created = await res.json();
        // sync local
        const db = getLocalDb();
        db.products = [created, ...db.products];
        saveLocalDb(db);
        return created;
      }
    } catch (err) {
      console.warn('Fallback create product');
    }

    const db = getLocalDb();
    db.products = [newProduct, ...db.products];
    saveLocalDb(db);
    return newProduct;
  },

  updateProduct: async (id, productData) => {
    try {
      const res = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
      if (res.ok) {
        const updated = await res.json();
        const db = getLocalDb();
        db.products = db.products.map(p => p.id === id ? updated : p);
        saveLocalDb(db);
        return updated;
      }
    } catch (err) {
      console.warn('Fallback update product');
    }

    const db = getLocalDb();
    db.products = db.products.map(p => p.id === id ? { ...p, ...productData } : p);
    saveLocalDb(db);
    return { id, ...productData };
  },

  deleteProduct: async (id) => {
    try {
      await fetch(`${API_BASE_URL}/products/${id}`, { method: 'DELETE' });
    } catch (err) {
      console.warn('Fallback delete product');
    }

    const db = getLocalDb();
    db.products = db.products.filter(p => p.id !== id);
    saveLocalDb(db);
    return { success: true, id };
  },

  // === USERS & AUTH ===
  getUsers: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/users`);
      if (!res.ok) throw new Error('Error fetching users');
      return await res.json();
    } catch (err) {
      const db = getLocalDb();
      return db.users || [];
    }
  },

  registerUser: async (userData) => {
    const newUser = {
      ...userData,
      id: `u-${Date.now()}`,
      role: userData.role || 'user',
      createdAt: new Date().toISOString()
    };

    try {
      const res = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser)
      });
      if (res.ok) {
        const created = await res.json();
        const db = getLocalDb();
        db.users = [...(db.users || []), created];
        saveLocalDb(db);
        return created;
      }
    } catch (err) {
      console.warn('Fallback register user');
    }

    const db = getLocalDb();
    db.users = [...(db.users || []), newUser];
    saveLocalDb(db);
    return newUser;
  },

  // === ORDERS ===
  getOrders: async (userId) => {
    try {
      const url = userId 
        ? `${API_BASE_URL}/orders?userId=${userId}`
        : `${API_BASE_URL}/orders`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Error fetching orders');
      return await res.json();
    } catch (err) {
      const db = getLocalDb();
      const orders = db.orders || [];
      return userId ? orders.filter(o => o.userId === userId) : orders;
    }
  },

  createOrder: async (orderData) => {
    const order = {
      ...orderData,
      id: orderData.id || `ORD-${Date.now().toString().slice(-6)}`,
      orderDate: new Date().toISOString(),
      status: 'Processing'
    };

    try {
      const res = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order)
      });
      if (res.ok) {
        const created = await res.json();
        const db = getLocalDb();
        db.orders = [created, ...(db.orders || [])];
        saveLocalDb(db);
        return created;
      }
    } catch (err) {
      console.warn('Fallback create order');
    }

    const db = getLocalDb();
    db.orders = [order, ...(db.orders || [])];
    saveLocalDb(db);
    return order;
  },

  // === REVIEWS ===
  getReviews: async (productId) => {
    try {
      const res = await fetch(`${API_BASE_URL}/reviews?productId=${productId}`);
      if (!res.ok) throw new Error('Error fetching reviews');
      return await res.json();
    } catch (err) {
      const db = getLocalDb();
      return (db.reviews || []).filter(r => r.productId === productId);
    }
  },

  createReview: async (reviewData) => {
    const newReview = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };

    try {
      const res = await fetch(`${API_BASE_URL}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newReview)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('Fallback create review');
    }

    const db = getLocalDb();
    db.reviews = [newReview, ...(db.reviews || [])];
    saveLocalDb(db);
    return newReview;
  }
};
