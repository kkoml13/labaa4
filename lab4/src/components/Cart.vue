<script setup lang="ts">
import { useCartStore } from '@/stores/cartStore'
import type { CartItem } from '@/types'

interface Emits {
  (e: 'close'): void
  (e: 'remove-item', item: CartItem): void
  (e: 'checkout'): void
}

const emit = defineEmits<Emits>()
const cartStore = useCartStore()
</script>

<template>
  <div class="p-6 h-full flex flex-col">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold">Корзина</h2>
      <button
        @click="emit('close')"
        class="p-2 hover:bg-gray-100 rounded transition"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>

    <div v-if="!cartStore.hasItems" class="flex-1 flex items-center justify-center">
      <div class="text-center text-gray-500">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-16 w-16 mx-auto mb-4 opacity-50"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        <p class="text-lg">Корзина порожня</p>
      </div>
    </div>

    <template v-else>
      <div class="flex-1 overflow-y-auto space-y-4 mb-6">
        <TransitionGroup name="cart-item">
          <div
            v-for="item in cartStore.cart"
            :key="item.cartId"
            class="bg-gray-50 p-4 rounded-lg flex justify-between items-center hover:bg-gray-100 transition"
          >
            <div class="flex-1">
              <h4 class="font-bold">{{ item.name }}</h4>
              <p class="text-blue-600 font-semibold">
                {{ item.price.toLocaleString() }} ₴
              </p>
            </div>
            <button
              @click="emit('remove-item', item)"
              class="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </TransitionGroup>
      </div>

      <div class="border-t pt-4">
        <div class="flex justify-between items-center mb-4">
          <span class="text-lg font-semibold">Разом:</span>
          <span class="text-2xl font-bold text-blue-600">
            {{ cartStore.cartTotal.toLocaleString() }} ₴
          </span>
        </div>
        <button
          @click="emit('checkout')"
          class="w-full bg-green-500 text-white py-3 px-4 rounded-lg hover:bg-green-600 transition active:scale-95 font-semibold"
        >
          Оформити покупку
        </button>
      </div>
    </template>
  </div>
</template>

<style scoped>
.cart-item-enter-active,
.cart-item-leave-active {
  transition: all 0.3s ease;
}

.cart-item-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.cart-item-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

.cart-item-move {
  transition: transform 0.3s ease;
}
</style>
