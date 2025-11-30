import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

interface CartState {
  items: CartItem[];
  orderType: 'pickup' | 'delivery';
  subtotal: number;
  tax: number;
  fees: number;
  total: number;
}

const initialState: CartState = {
  items: [],
  orderType: 'pickup',
  subtotal: 0,
  tax: 0,
  fees: 0,
  total: 0,
};

const calculateTotals = (items: CartItem[], orderType: 'pickup' | 'delivery') => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08; // 8% tax
  const fees = orderType === 'delivery' ? 5.0 : 0; // $5 delivery fee
  const total = subtotal + tax + fees;

  return { subtotal, tax, fees, total };
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find((item) => item.menuItemId === action.payload.menuItemId);
      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
      const totals = calculateTotals(state.items, state.orderType);
      state.subtotal = totals.subtotal;
      state.tax = totals.tax;
      state.fees = totals.fees;
      state.total = totals.total;
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.menuItemId !== action.payload);
      const totals = calculateTotals(state.items, state.orderType);
      state.subtotal = totals.subtotal;
      state.tax = totals.tax;
      state.fees = totals.fees;
      state.total = totals.total;
    },
    updateQuantity: (state, action: PayloadAction<{ menuItemId: string; quantity: number }>) => {
      const item = state.items.find((item) => item.menuItemId === action.payload.menuItemId);
      if (item) {
        if (action.payload.quantity <= 0) {
          state.items = state.items.filter((item) => item.menuItemId !== action.payload.menuItemId);
        } else {
          item.quantity = action.payload.quantity;
        }
      }
      const totals = calculateTotals(state.items, state.orderType);
      state.subtotal = totals.subtotal;
      state.tax = totals.tax;
      state.fees = totals.fees;
      state.total = totals.total;
    },
    setOrderType: (state, action: PayloadAction<'pickup' | 'delivery'>) => {
      state.orderType = action.payload;
      const totals = calculateTotals(state.items, state.orderType);
      state.subtotal = totals.subtotal;
      state.tax = totals.tax;
      state.fees = totals.fees;
      state.total = totals.total;
    },
    clearCart: (state) => {
      state.items = [];
      state.subtotal = 0;
      state.tax = 0;
      state.fees = 0;
      state.total = 0;
    },
  },
});

export const { addItem, removeItem, updateQuantity, setOrderType, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

