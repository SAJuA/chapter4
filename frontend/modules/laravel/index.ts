import { defineNuxtModule, createResolver, addImportsDir } from '@nuxt/kit'

export default defineNuxtModule({
  meta: {
    name: 'laravel',
  },
  setup() {
    const { resolve } = createResolver(import.meta.url)
    
    // Enable auto-import for composables defined in this module
    addImportsDir(resolve('./composables'))
  },
})