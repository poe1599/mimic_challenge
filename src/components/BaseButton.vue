<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  fullWidth: false
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const sizeClasses = {
  sm: 'px-4 py-2 text-sm min-h-10',
  md: 'px-6 py-3 text-base min-h-12',
  lg: 'px-8 py-4 text-lg min-h-14'
}

const variantClasses = {
  primary: 'bg-[#e94560] text-white hover:opacity-90 active:scale-95 shadow-md',
  secondary: 'bg-[#0f3460] text-white hover:opacity-90 active:scale-95 shadow-md',
  outline:
    'border-2 border-[#e94560] text-[#e94560] hover:bg-[#e94560] hover:text-white active:scale-95',
  ghost: 'text-[#e0e0e0] hover:bg-white/10 active:scale-95'
}
</script>

<template>
  <button
    class="inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200 cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed"
    :class="[sizeClasses[props.size], variantClasses[props.variant], { 'w-full': props.fullWidth }]"
    :disabled="props.disabled || props.loading"
    @click="emit('click', $event)"
  >
    <span v-if="props.loading" class="mr-2 animate-spin">⟳</span>
    <slot />
  </button>
</template>
