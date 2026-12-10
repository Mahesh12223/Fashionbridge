import { createSlice } from '@reduxjs/toolkit';

const getStoredCart = () => {
  try {
    const saved = localStorage.getItem('fashionbridge_cart');
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [];
  }
};

const getStoredPromo = () => {
  try {
    const saved = localStorage.getItem('fashionbridge_promo');
    return saved ? JSON.parse(saved) : null;
  } catch (e) {
    return null;
  }
};

const calculateTotals = (items, promo) => {
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);

  let discount = 0;
  if (promo) {
    if (promo.type === 'percentage') {
      discount = (subtotal * promo.value) / 100;
    } else if (promo.type === 'fixed') {
      discount = promo.value;
    }
  }

  const discountedSubtotal = Math.max(0, subtotal - discount);
  // Free shipping over $100 or with FREESHIP promo
  const isFreeShipping = discountedSubtotal >= 100 || promo?.code === 'FREESHIP' || items.length === 0;
  const shipping = isFreeShipping ? 0 : 15;
  // 5% standard apparel sales tax
  const tax = Math.round(discountedSubtotal * 0.05 * 100) / 100;
  const total = items.length === 0 ? 0 : Math.round((discountedSubtotal + shipping + tax) * 100) / 100;

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    discount: Math.round(discount * 100) / 100,
    shipping,
    tax,
    total,
    totalCount
  };
};

const initialItems = getStoredCart();
const initialPromo = getStoredPromo();
const initialTotals = calculateTotals(initialItems, initialPromo);

const initialState = {
  items: initialItems,
  appliedPromo: initialPromo,
  ...initialTotals,
  promoError: null
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, size, color, quantity = 1 } = action.payload;
      const selectedSize = size || (product.sizes && product.sizes[0]) || 'Standard';
      const selectedColor = color || (product.colors && product.colors[0]) || 'Default';
      const cartItemId = `${product.id}-${selectedSize}-${selectedColor}`;

      const existingIndex = state.items.findIndex(item => item.cartItemId === cartItemId);

      if (existingIndex > -1) {
        state.items[existingIndex].quantity += quantity;
      } else {
        state.items.push({
          cartItemId,
          id: product.id,
          title: product.title,
          price: product.price,
          originalPrice: product.originalPrice || product.price,
          category: product.category,
          image: product.images?.[0] || '',
          selectedSize,
          selectedColor,
          quantity
        });
      }

      const totals = calculateTotals(state.items, state.appliedPromo);
      Object.assign(state, totals);
      localStorage.setItem('fashionbridge_cart', JSON.stringify(state.items));
    },

    updateQuantity: (state, action) => {
      const { cartItemId, quantity } = action.payload;
      const item = state.items.find(i => i.cartItemId === cartItemId);

      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(i => i.cartItemId !== cartItemId);
        } else {
          item.quantity = quantity;
        }
      }

      const totals = calculateTotals(state.items, state.appliedPromo);
      Object.assign(state, totals);
      localStorage.setItem('fashionbridge_cart', JSON.stringify(state.items));
    },

    removeFromCart: (state, action) => {
      const cartItemId = action.payload;
      state.items = state.items.filter(i => i.cartItemId !== cartItemId);

      const totals = calculateTotals(state.items, state.appliedPromo);
      Object.assign(state, totals);
      localStorage.setItem('fashionbridge_cart', JSON.stringify(state.items));
    },

    clearCart: (state) => {
      state.items = [];
      state.appliedPromo = null;
      state.promoError = null;
      const totals = calculateTotals([], null);
      Object.assign(state, totals);
      localStorage.removeItem('fashionbridge_cart');
      localStorage.removeItem('fashionbridge_promo');
    },

    applyPromoCode: (state, action) => {
      const code = action.payload.trim().toUpperCase();
      state.promoError = null;

      const validPromos = {
        'FASHION20': { code: 'FASHION20', type: 'percentage', value: 20, description: '20% Off FashionBridge Special' },
        'WELCOME10': { code: 'WELCOME10', type: 'percentage', value: 10, description: '10% Off New Arrival Bonus' },
        'FREESHIP': { code: 'FREESHIP', type: 'fixed', value: 0, description: 'Free Standard Shipping' }
      };

      if (validPromos[code]) {
        state.appliedPromo = validPromos[code];
        const totals = calculateTotals(state.items, state.appliedPromo);
        Object.assign(state, totals);
        localStorage.setItem('fashionbridge_promo', JSON.stringify(state.appliedPromo));
      } else {
        state.promoError = 'Invalid promo code. Try FASHION20 or WELCOME10';
      }
    },

    removePromoCode: (state) => {
      state.appliedPromo = null;
      state.promoError = null;
      const totals = calculateTotals(state.items, null);
      Object.assign(state, totals);
      localStorage.removeItem('fashionbridge_promo');
    }
  }
});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  applyPromoCode,
  removePromoCode
} = cartSlice.actions;

export default cartSlice.reducer;
