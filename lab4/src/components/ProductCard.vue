<script setup lang="ts">
import { ref } from 'vue'
import type { Product } from '@/types'

interface Props {
  product: Product
  index: number
}

interface Emits {
  (e: 'add-to-cart', product: Product): void
}

defineProps<Props>()
const emit = defineEmits<Emits>()

const nameRef = ref<HTMLElement | null>(null)
</script>

<template>
  <div
    class="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300 product-card"
    :style="{ animationDelay: `${index * 100}ms` }"
  >
    <h3
      ref="nameRef"
      v-tooltip:30="product.name"
      class="font-bold text-lg mb-2 truncate cursor-help"
    >
      {{ product.name }}
    </h3>

    <p class="text-gray-600 text-sm mb-2">{{ product.category }}</p>

    <p class="text-blue-600 font-bold text-xl mb-4">
      {{ product.price.toLocaleString() }} ₴
    </p>

    <button
      @click="emit('add-to-cart', product)"
      class="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition active:scale-95"
    >
      Додати в корзину
    </button>
  </div>
</template>

<style scoped>
.product-card {
  opacity: 0;
  animation: fadeInUp 0.5s ease forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
