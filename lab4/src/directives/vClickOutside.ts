import type { Directive } from 'vue'

interface ClickOutsideElement extends HTMLElement {
  _clickOutside?: (e: MouseEvent) => void
}

export const vClickOutside: Directive = {
  mounted(el: ClickOutsideElement, binding) {
    el._clickOutside = (e: MouseEvent) => {
      if (!el.contains(e.target as Node) && binding.value) {
        binding.value()
      }
    }
    document.addEventListener('mousedown', el._clickOutside)
  },

  unmounted(el: ClickOutsideElement) {
    if (el._clickOutside) {
      document.removeEventListener('mousedown', el._clickOutside)
      delete el._clickOutside
    }
  }
}
