export interface Product {
  id: number
  name: string
  price: number
  category: string
}

export interface CartItem extends Product {
  cartId: number
}

export interface Purchase {
  id: number
  items: CartItem[]
  date: string
  total: number
}

export type SortOption = 'default' | 'name' | 'price-asc' | 'price-desc'

export interface ModalConfig {
  isOpen: boolean
  title: string
  message: string
  type: 'confirm' | 'warning' | 'success'
  onConfirm?: () => void
  confirmText?: string
  cancelText?: string
}
