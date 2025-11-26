<script setup lang="ts">
interface Emits {
  (e: 'navigate', view: string): void
  (e: 'open-drawer', view: string): void
}

interface Props {
  cartCount: number
  currentView: string
}

defineProps<Props>()
const emit = defineEmits<Emits>()
</script>

<template>
  <header class="bg-blue-600 text-white shadow-lg">
    <div class="container mx-auto px-6 py-4">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-bold">🛒 Мій Магазин</h1>

        <nav class="flex gap-4">
          <button
            @click="emit('navigate', 'main')"
            :class="[
              'px-4 py-2 rounded transition',
              currentView === 'main'
                ? 'bg-blue-700'
                : 'hover:bg-blue-500'
            ]"
          >
            Головна
          </button>

          <button
            @click="emit('open-drawer', 'cart')"
            class="flex items-center gap-2 px-4 py-2 rounded hover:bg-blue-500 transition"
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
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            Корзина ({{ cartCount }})
          </button>

          <button
            @click="emit('open-drawer', 'history')"
            class="flex items-center gap-2 px-4 py-2 rounded hover:bg-blue-500 transition"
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
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Історія
          </button>
        </nav>
      </div>
    </div>
  </header>
</template>
