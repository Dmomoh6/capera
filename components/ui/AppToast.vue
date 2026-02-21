<template>
  <div class="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
    <TransitionGroup name="slide-toast">
      <div
        v-for="notification in notifications"
        :key="notification.id"
        :class="['pointer-events-auto rounded-xl border px-4 py-3 shadow-lg backdrop-blur-sm flex items-start gap-3', colorClasses(notification.type)]"
      >
        <div :class="['mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center', iconBg(notification.type)]">
          <svg v-if="notification.type === 'success'" class="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <svg v-else-if="notification.type === 'error'" class="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
          <svg v-else-if="notification.type === 'warning'" class="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01" />
          </svg>
          <svg v-else class="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01" />
          </svg>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium">{{ notification.title }}</p>
          <p v-if="notification.message" class="text-xs mt-0.5 opacity-80">{{ notification.message }}</p>
        </div>
        <button
          class="flex-shrink-0 p-1 rounded-md opacity-50 hover:opacity-100 transition-opacity"
          @click="notificationStore.remove(notification.id)"
        >
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import { useNotificationStore } from '~/stores/notification'

const notificationStore = useNotificationStore()
const notifications = computed(() => notificationStore.notifications)

function colorClasses(type: string) {
  const map: Record<string, string> = {
    success: 'bg-emerald-50/95 border-emerald-200 text-emerald-800',
    error: 'bg-red-50/95 border-red-200 text-red-800',
    warning: 'bg-amber-50/95 border-amber-200 text-amber-800',
    info: 'bg-blue-50/95 border-blue-200 text-blue-800',
  }
  return map[type] || map.info
}

function iconBg(type: string) {
  const map: Record<string, string> = {
    success: 'bg-emerald-500',
    error: 'bg-red-500',
    warning: 'bg-amber-500',
    info: 'bg-blue-500',
  }
  return map[type] || map.info
}
</script>

<style scoped>
.slide-toast-enter-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-toast-leave-active {
  transition: all 0.3s ease-in;
}
.slide-toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}
.slide-toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
</style>
