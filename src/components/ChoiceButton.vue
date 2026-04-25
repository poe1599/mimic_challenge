<script setup lang="ts">
import type { Choice } from '@/types/game'

interface Props {
  choice: Choice
  index: number
  disabled?: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  select: [choice: Choice]
}>()
</script>

<template>
  <button
    class="w-full text-left p-4 rounded-xl border-2 border-white/20 bg-white/5 hover:border-[#e94560] hover:bg-[#e94560]/10 transition-all duration-200 cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed"
    :disabled="props.disabled"
    @click="emit('select', props.choice)"
  >
    <div class="flex items-start gap-3">
      <span
        class="flex-shrink-0 w-8 h-8 rounded-full bg-[#e94560]/20 text-[#e94560] flex items-center justify-center text-sm font-bold"
      >
        {{ props.index + 1 }}
      </span>
      <span class="text-[#e0e0e0] text-base leading-relaxed pt-0.5">
        {{ props.choice.text }}
      </span>
    </div>
  </button>
</template>
