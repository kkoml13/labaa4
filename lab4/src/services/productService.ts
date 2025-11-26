import type { Product, SortOption } from '../types'

class ProductService {
  private products: Product[] = [
    { id: 1, name: 'Ноутбук Lenovo ThinkPad X1 Carbon Gen 9', price: 25000, category: 'Електроніка' },
    { id: 2, name: 'Мишка Logitech MX Master 3', price: 2500, category: 'Аксесуари' },
    { id: 3, name: 'Клавіатура механічна Keychron K2', price: 3200, category: 'Аксесуари' },
    { id: 4, name: 'Монітор Dell UltraSharp 27"', price: 12000, category: 'Електроніка' },
    { id: 5, name: 'Навушники Sony WH-1000XM4', price: 8500, category: 'Аудіо' },
    { id: 6, name: 'Веб-камера Logitech C920 HD Pro', price: 2800, category: 'Електроніка' },
  ]

  getAll(): Product[] {
    return this.products
  }

  getById(id: number): Product | undefined {
    return this.products.find(p => p.id === id)
  }

  sortProducts(products: Product[], sortBy: SortOption): Product[] {
    const sorted = [...products]

    switch (sortBy) {
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price)
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price)
      case 'name':
        return sorted.sort((a, b) => a.name.localeCompare(b.name, 'uk'))
      default:
        return sorted
    }
  }
}

export const productService = new ProductService()

