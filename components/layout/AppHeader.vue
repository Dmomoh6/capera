<template>
  <header class="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-100">
    <div class="page-container">
      <div class="flex items-center justify-between h-16">
        <div class="flex items-center gap-4">
          <button
            class="lg:hidden p-2 -ml-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            @click="$emit('toggleSidebar')"
          >
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <NuxtLink to="/" class="flex items-center gap-2.5">
            <img :src="logoIcon" alt="Capera" class="w-8 h-8" />
          </NuxtLink>
        </div>

        <nav class="hidden lg:flex items-center gap-1">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            :class="[
              'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
              isActive(item.to)
                ? 'bg-brand-50 text-brand-600'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50',
            ]"
          >
            <component :is="getIcon(item.icon)" class="w-4 h-4" />
            {{ item.label }}
          </NuxtLink>
        </nav>

        <div class="flex items-center gap-3">
          <div v-if="lastUpdated" class="hidden sm:flex items-center gap-1.5 text-xs text-gray-400">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live rates
          </div>
          <div class="w-8 h-8 rounded-full bg-brand-400 flex items-center justify-center text-white text-xs font-bold">
            D
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { NAV_ITEMS } from '~/utils/constants'
import { navIcons } from '~/utils/navIcons'
import { useRatesStore } from '~/stores/rates'

import logoIcon from '~/assets/images/logo-icon.svg'

defineEmits(['toggleSidebar'])

const route = useRoute()
const ratesStore = useRatesStore()
const navItems = NAV_ITEMS
const lastUpdated = computed(() => ratesStore.lastUpdated)

function isActive(path: string): boolean {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

function getIcon(name: string) {
  return defineComponent({
    render() {
      return h('span', { innerHTML: navIcons[name] || '', class: 'w-4 h-4 block [&>svg]:w-full [&>svg]:h-full' })
    },
  })
}
</script>
