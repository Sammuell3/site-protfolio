import { createApp } from 'vue'
import App from './App.vue'
import PrimeVue from 'primevue/config';
import Ripple from 'primevue/ripple';
import Aura from '@primevue/themes/aura'

const app = createApp(App);
app.use(PrimeVue, {
    theme: {
        preset: Aura,
    },
    ripple: true
});

app.directive('ripple', Ripple);

app.mount('#app');