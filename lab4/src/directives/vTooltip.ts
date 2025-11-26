import type { Directive } from 'vue'

interface TooltipElement extends HTMLElement {
  _tooltipCleanup?: () => void
}

export const vTooltip: Directive = {
  mounted(el: TooltipElement, binding) {
    const text = binding.value || el.textContent || ''
    const maxLength = Number(binding.arg) || 20

    if (text.length <= maxLength) return

    let tooltipEl: HTMLDivElement | null = null

    const showTooltip = (e: MouseEvent) => {
      tooltipEl = document.createElement('div')
      tooltipEl.textContent = text
      tooltipEl.className = 'custom-tooltip'
      tooltipEl.style.cssText = `
        position: fixed;
        left: ${e.clientX + 10}px;
        top: ${e.clientY + 10}px;
        background: #1f2937;
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 14px;
        z-index: 9999;
        max-width: 300px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        pointer-events: none;
      `
      document.body.appendChild(tooltipEl)
    }

    const hideTooltip = () => {
      if (tooltipEl) {
        tooltipEl.remove()
        tooltipEl = null
      }
    }

    el.addEventListener('mouseenter', showTooltip)
    el.addEventListener('mouseleave', hideTooltip)

    el._tooltipCleanup = () => {
      hideTooltip()
      el.removeEventListener('mouseenter', showTooltip)
      el.removeEventListener('mouseleave', hideTooltip)
    }
  },

  unmounted(el: TooltipElement) {
    if (el._tooltipCleanup) {
      el._tooltipCleanup()
    }
  }
}
