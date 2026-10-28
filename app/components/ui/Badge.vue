<script setup lang="ts">
const props = withDefaults(defineProps<{
  variant?: 'neutral' | 'brand' | 'success' | 'danger'
}>(), { variant: 'neutral' })

const styles = {
  neutral: 'bg-slate-100 text-slate-700',
  brand: 'bg-brand-100 text-brand-800',
  success: 'bg-emerald-100 text-emerald-800',
  danger: 'bg-rose-100 text-rose-800',
}
</script>

<template>
  <span
    class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold"
    :class="styles[props.variant]"
  >
    <slot />
  </span>
</template>
