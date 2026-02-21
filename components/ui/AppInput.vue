<template>
  <div class="w-full">
    <label v-if="label" :for="inputId" class="label-base">
      {{ label }}
      <span v-if="required" class="text-red-400">*</span>
    </label>
    <div class="relative">
      <div v-if="$slots.prefix" class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
        <slot name="prefix" />
      </div>
      <input
        :id="inputId"
        :value="modelValue"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :class="[
          'input-base',
          error ? 'input-error' : '',
          $slots.prefix ? 'pl-10' : '',
          $slots.suffix ? 'pr-10' : '',
        ]"
        v-bind="$attrs"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        @blur="$emit('blur')"
      >
      <div v-if="$slots.suffix" class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400">
        <slot name="suffix" />
      </div>
    </div>
    <Transition name="fade">
      <p v-if="error" class="mt-1.5 text-xs text-red-500">{{ error }}</p>
    </Transition>
    <p v-if="hint && !error" class="mt-1.5 text-xs text-gray-400">{{ hint }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  modelValue?: string | number
  label?: string
  type?: string
  placeholder?: string
  error?: string
  hint?: string
  disabled?: boolean
  readonly?: boolean
  required?: boolean
}

withDefaults(defineProps<Props>(), {
  modelValue: '',
  type: 'text',
  placeholder: '',
  disabled: false,
  readonly: false,
  required: false,
})

defineEmits(['update:modelValue', 'blur'])

const inputId = useId()
</script>
