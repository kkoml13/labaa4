import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

import App from './App.vue'


import { vTooltip } from './directives/vTooltip'
import { vClickOutside } from './directives/vClickOutside'

const app = createApp(App)

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

app.use(pinia)


app.directive('tooltip', vTooltip)
app.directive('click-outside', vClickOutside)

app.mount('#app')
