<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="modelValue" class="fixed inset-0 z-50 overflow-y-auto">
        <div class="flex min-h-full items-center justify-center p-4">
          <div class="fixed inset-0 bg-gray-900/60 backdrop-blur-sm" @click="close" />
          <Transition name="scale-in" appear>
            <div
              v-if="modelValue"
              :class="['relative bg-white rounded-2xl shadow-2xl w-full', sizeClass]"
            >
              <div v-if="title" class="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <h3 class="text-lg font-semibold text-gray-900">{{ title }}</h3>
                <button
                  class="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                  @click="close"
                >
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div class="p-6">
                <slot />
              </div>
              <div v-if="$slots.footer" class="px-6 py-4 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl">
                <slot name="footer" />
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
interface Props {
  modelValue: boolean
  title?: string
  size?: 'sm' | 'md' | 'lg'
  persistent?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  persistent: false,
})

const emit = defineEmits(['update:modelValue'])

const sizeClass = computed(() => {
  const map: Record<string, string> = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
  }
  return map[props.size]
})

function close() {
  if (!props.persistent) {
    emit('update:modelValue', false)
  }
}
</script>

<style scoped>
.scale-in-enter-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.scale-in-leave-active {
  transition: all 0.2s ease-in;
}
.scale-in-enter-from {
  opacity: 0;
  transform: scale(0.95) translateY(8px);
}
.scale-in-leave-to {
  opacity: 0;
  transform: scale(0.98);
}
</style>
