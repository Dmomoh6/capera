<template>
  <div class="min-h-screen bg-gray-50">
    <LayoutAppHeader @toggle-sidebar="sidebarOpen = !sidebarOpen" />
    <LayoutAppSidebar v-model="sidebarOpen" />

    <main class="page-container py-6 lg:py-8">
      <slot />
    </main>

    <UiAppToast />
  </div>
</template>

<script setup lang="ts">
import { useRatesStore } from '~/stores/rates'

const sidebarOpen = ref(false)
const ratesStore = useRatesStore()

onMounted(async () => {
  await ratesStore.init()
  ratesStore.startAutoRefresh()
})

onUnmounted(() => {
  ratesStore.stopAutoRefresh()
})
</script>
