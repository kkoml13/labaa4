import { defineStore } from 'pinia'
import type { Product, CartItem, Purchase } from '@/types'

interface CartState {
  cart: CartItem[]
  purchaseHistory: Purchase[]
}

export const useCartStore = defineStore('cart', {
  state: (): CartState => ({
    cart: [],
    purchaseHistory: []
  }),

  getters: {
    cartTotal: (state): number => {
      return state.cart.reduce((sum, item) => sum + item.price, 0)
    },

    cartCount: (state): number => {
      return state.cart.length
    },

    hasItems: (state): boolean => {
      return state.cart.length > 0
    }
  },

  actions: {
    addToCart(product: Product): void {
      const cartItem: CartItem = {
        ...product,
        cartId: Date.now()
      }
      this.cart.push(cartItem)
    },

    removeFromCart(cartId: number): void {
      this.cart = this.cart.filter(item => item.cartId !== cartId)
    },

    checkout(): void {
      if (this.cart.length === 0) return

      const purchase: Purchase = {
        id: Date.now(),
        items: [...this.cart],
        date: new Date().toLocaleString('uk-UA'),
        total: this.cartTotal
      }

      this.purchaseHistory.unshift(purchase)
      this.cart = []
    },

    clearCart(): void {
      this.cart = []
    }
  },

  persist: true
})
