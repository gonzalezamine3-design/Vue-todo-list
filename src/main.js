import { createApp } from 'vue'
import App from './App.vue'
import Item from './components/Item.vue'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

const app =createApp(App)
app.component('item',Item)
app.mount('#app')
