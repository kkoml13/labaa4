<script setup lang="ts">
import { useCartStore } from '@/stores/cartStore'

interface Emits {
  (e: 'close'): void
}

const emit = defineEmits<Emits>()
const cartStore = useCartStore()
</script>

<template>
  <div class="p-6 h-full flex flex-col">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold">Історія покупок</h2>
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

    <div
      v-if="cartStore.purchaseHistory.length === 0"
      class="flex-1 flex items-center justify-center"
    >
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
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <p class="text-lg">Історія покупок порожня</p>
      </div>
    </div>

    <div v-else class="flex-1 overflow-y-auto space-y-4">
      <TransitionGroup name="history-item">
        <div
          v-for="purchase in cartStore.purchaseHistory"
          :key="purchase.id"
          class="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition"
        >
          <div class="flex justify-between items-start mb-2">
            <div>
              <p class="text-sm text-gray-600">{{ purchase.date }}</p>
              <p class="font-semibold mt-1">
                Товарів: {{ purchase.items.length }}
              </p>
            </div>
            <p class="text-xl font-bold text-blue-600">
              {{ purchase.total.toLocaleString() }} ₴
            </p>
          </div>

          <details class="mt-3">
            <summary class="cursor-pointer text-sm text-gray-700 hover:text-gray-900 font-medium">
              Показати деталі
            </summary>
            <ul class="mt-2 space-y-1 pl-4">
              <li
                v-for="(item, idx) in purchase.items"
                :key="idx"
                class="text-sm text-gray-600"
              >
                • {{ item.name }} — {{ item.price.toLocaleString() }} ₴
              </li>
            </ul>
          </details>
        </div>
      </TransitionGroup>
    </div>
  </div>
</template>

<style scoped>
.history-item-enter-active {
  transition: all 0.3s ease;
}

.history-item-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
