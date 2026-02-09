import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import '@kittler/tailwind-breakpoint-indicator/styles'
import { initBreakpointHelper } from '@kittler/tailwind-breakpoint-indicator'

createApp(App).mount('#app')

initBreakpointHelper({
    enabled: true,
    debug: true, // výpisy do konzole
    customBreakpoints: {
       // desktop: '160rem'
      },
    baseLabel: 'Default'
  })