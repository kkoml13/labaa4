<script setup lang="ts">
import { ref, computed } from 'vue'
import { useCartStore } from './stores/cartStore'
import { productService } from "./services/productService"
import type { Product, CartItem, SortOption } from './types'


import AppHeader from './components/AppHeader.vue'
import ProductCard from './components/ProductCard.vue'
import Drawer from './components/Drawer.vue'
import Modal from './components/Modal.vue'
import Cart from './components/Cart.vue'
import PurchaseHistory from './components/PurchaseHistory.vue'

const cartStore = useCartStore()


const currentView = ref<'main' | 'cart' | 'history'>('main')
const drawerOpen = ref(false)
const modalOpen = ref(false)
const modalContent = ref<{
  title: string
  message: string
  type: 'confirm' | 'warning' | 'success'
  onConfirm?: () => void
}>({
  title: '',
  message: '',
  type: 'confirm'
})

const sortBy = ref<SortOption>('default')


const sortedProducts = computed(() => {
  return productService.sortProducts(productService.getAll(), sortBy.value)
})


const navigate = (view: string) => {
  currentView.value = view as 'main' | 'cart' | 'history'
  drawerOpen.value = false
}

const openDrawer = (view: string) => {
  currentView.value = view as 'cart' | 'history'
  drawerOpen.value = true
}

const closeDrawer = () => {
  drawerOpen.value = false
}


const showModal = (config: typeof modalContent.value) => {
  modalContent.value = config
  modalOpen.value = true
}

const closeModal = () => {
  modalOpen.value = false
}


const handleAddToCart = (product: Product) => {
  showModal({
    title: 'Підтвердження',
    message: `Ви впевнені, що хочете додати "${product.name}" до корзини?`,
    type: 'confirm',
    onConfirm: () => {
      cartStore.addToCart(product)
      closeModal()
    }
  })
}

const handleRemoveFromCart = (item: CartItem) => {
  showModal({
    title: 'Увага!',
    message: `Товар "${item.name}" буде видалено з корзини.`,
    type: 'warning',
    onConfirm: () => {
      cartStore.removeFromCart(item.cartId)
      closeModal()
    }
  })
}

const handleCheckout = () => {
  if (!cartStore.hasItems) return

  showModal({
    title: 'Успішно!',
    message: 'Товари були успішно оформлені! Статус можна подивитися в Історії покупок.',
    type: 'success',
    onConfirm: () => {
      cartStore.checkout()
      closeModal()
      closeDrawer()
    }
  })
}
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <AppHeader
      :cart-count="cartStore.cartCount"
      :current-view="currentView"
      @navigate="navigate"
      @open-drawer="openDrawer"
    />


    <main v-if="currentView === 'main'" class="container mx-auto px-6 py-8">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-3xl font-bold text-gray-800">Наші товари</h2>

        <div class="flex items-center gap-2">
          <label for="sort" class="text-gray-700 font-medium">Сортування:</label>
          <select
            id="sort"
            v-model="sortBy"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="default">За замовчуванням</option>
            <option value="name">За назвою</option>
            <option value="price-asc">Ціна: низька → висока</option>
            <option value="price-desc">Ціна: висока → низька</option>
          </select>
        </div>
      </div>

      <TransitionGroup
        name="product-grid"
        tag="div"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <ProductCard
          v-for="(product, index) in sortedProducts"
          :key="product.id"
          :product="product"
          :index="index"
          @add-to-cart="handleAddToCart"
        />
      </TransitionGroup>
    </main>


    <Drawer :is-open="drawerOpen" @close="closeDrawer">
      <KeepAlive>
        <Cart
          v-if="currentView === 'cart'"
          @close="closeDrawer"
          @remove-item="handleRemoveFromCart"
          @checkout="handleCheckout"
        />
        <PurchaseHistory
          v-else-if="currentView === 'history'"
          @close="closeDrawer"
        />
      </KeepAlive>
    </Drawer>


    <Modal :is-open="modalOpen" @close="closeModal">
      <div class="text-center">

        <div class="mb-4 flex justify-center">
          <div
            :class="[
              'rounded-full p-3',
              modalContent.type === 'success' ? 'bg-green-100' :
              modalContent.type === 'warning' ? 'bg-red-100' :
              'bg-blue-100'
            ]"
          >
            <svg
              v-if="modalContent.type === 'success'"
              xmlns="http://www.w3.org/2000/svg"
              class="h-8 w-8 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <svg
              v-else-if="modalContent.type === 'warning'"
              xmlns="http://www.w3.org/2000/svg"
              class="h-8 w-8 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              class="h-8 w-8 text-blue-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>


        <h3 class="text-xl font-bold mb-2">{{ modalContent.title }}</h3>
        <p class="text-gray-600 mb-6">{{ modalContent.message }}</p>


        <div v-if="modalContent.type === 'success'" class="flex justify-center">
          <button
            @click="modalContent.onConfirm?.()"
            class="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
          >
            Добре
          </button>
        </div>
        <div v-else class="flex gap-3 justify-center">
          <button
            @click="closeModal"
            class="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
          >
            Скасувати
          </button>
          <button
            @click="modalContent.onConfirm?.()"
            :class="[
              'px-6 py-2 text-white rounded-lg transition',
              modalContent.type === 'warning'
                ? 'bg-red-500 hover:bg-red-600'
                : 'bg-blue-500 hover:bg-blue-600'
            ]"
          >
            Підтвердити
          </button>
        </div>
      </div>
    </Modal>
  </div>
</template>

<style scoped>
.product-grid-move {
  transition: transform 0.5s ease;
}

.product-grid-enter-active,
.product-grid-leave-active {
  transition: all 0.5s ease;
}

.product-grid-enter-from {
  opacity: 0;
  transform: scale(0.8);
}

.product-grid-leave-to {
  opacity: 0;
  transform: scale(0.8);
}
</style>
