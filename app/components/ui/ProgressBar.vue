<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ value: number, max: number, label?: string }>()

const pct = computed(() =>
  props.max > 0 ? Math.min(100, Math.round((props.value / props.max) * 100)) : 0,
)
</script>

<template>
  <div
    role="progressbar"
    :aria-valuenow="props.value"
    aria-valuemin="0"
    :aria-valuemax="props.max"
    :aria-label="props.label ?? 'Progreso'"
    class="h-2 overflow-hidden rounded-full bg-slate-200"
  >
    <div
      class="h-full rounded-full bg-brand-500 transition-all duration-300"
      :style="{ width: `${pct}%` }"
    />
  </div>
</template>
