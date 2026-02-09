<script setup lang="ts">
const route = useRoute()
const { fetchProduct } = useProducts()

// Fetch product data using the Laravel composable
const product = await fetchProduct(route.params.slug as string)

// Handle 404 if product is not found
if (!product) {
  throw createError({ statusCode: 404, statusMessage: 'Product not found', fatal: true })
}

// Set SEO metadata
useSeoMeta({
  title: product.title,
  description: product.description,
  ogImage: product.image
})
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <!-- Product Image -->
      <div class="relative aspect-square rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
        <NuxtImg
          v-if="product.image"
          :src="product.image"
          :alt="product.title"
          class="w-full h-full object-cover object-center"
          width="800"
          height="800"
          placeholder
        />
        <div v-else class="flex items-center justify-center w-full h-full text-gray-400">
          No Image Available
        </div>
      </div>

      <!-- Product Details -->
      <div class="flex flex-col">
        <h1 class="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
          {{ product.title }}
        </h1>
        
        <div class="mt-4">
          <p class="text-3xl tracking-tight text-gray-900 dark:text-white">
            {{ product.currency }} {{ product.price }}
          </p>
        </div>

        <div class="mt-4 space-y-6">
          <p class="text-base text-gray-500 dark:text-gray-400">
            {{ product.description }}
          </p>
        </div>

        <div class="mt-8">
          <UButton size="xl" block color="primary">
            Add to Cart
          </UButton>
        </div>
      </div>
    </div>
  </div>
</template>
