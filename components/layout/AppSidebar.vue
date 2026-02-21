<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="modelValue" class="fixed inset-0 z-50 lg:hidden">
        <div class="fixed inset-0 bg-gray-900/50 backdrop-blur-sm" @click="close" />
        <Transition name="slide-in-left" appear>
          <div class="fixed inset-y-0 left-0 w-72 bg-white shadow-2xl flex flex-col">
            <div class="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <div class="flex items-center gap-2.5">
                <img :src="logoIcon" alt="Capera" class="w-7 h-7" />
                <span class="text-lg font-bold text-gray-900">Capera</span>
              </div>
              <button class="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors" @click="close">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav class="flex-1 px-3 py-4 space-y-1">
              <NuxtLink
                v-for="item in navItems"
                :key="item.to"
                :to="item.to"
                :class="[
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                  isActive(item.to)
                    ? 'bg-brand-50 text-brand-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50',
                ]"
                @click="close"
              >
                <span v-html="navIcons[item.icon]" class="w-5 h-5 [&>svg]:w-full [&>svg]:h-full" />
                {{ item.label }}
              </NuxtLink>
            </nav>

            <div class="px-4 py-4 border-t border-gray-100">
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-full bg-brand-400 flex items-center justify-center text-white text-sm font-bold">D</div>
                <div>
                  <p class="text-sm font-medium text-gray-900">Demo User</p>
                  <p class="text-xs text-gray-500">demo@capera.io</p>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { NAV_ITEMS } from '~/utils/constants'
import { navIcons } from '~/utils/navIcons'

import logoIcon from '~/assets/images/logo-icon.svg'

defineProps<{ modelValue: boolean }>()
const emit = defineEmits(['update:modelValue'])

const route = useRoute()
const navItems = NAV_ITEMS

function isActive(path: string): boolean {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

function close() {
  emit('update:modelValue', false)
}
</script>

<style scoped>
.slide-in-left-enter-active { transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
.slide-in-left-leave-active { transition: all 0.2s ease-in; }
.slide-in-left-enter-from { transform: translateX(-100%); }
.slide-in-left-leave-to { transform: translateX(-100%); }
</style>
