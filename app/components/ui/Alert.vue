<script setup lang="ts">
const props = withDefaults(defineProps<{
  variant?: 'error' | 'success' | 'info' | 'warning'
  title?: string
}>(), { variant: 'info' })

const styles = {
  error: 'border-rose-200 bg-rose-50 text-rose-800',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  info: 'border-sky-200 bg-sky-50 text-sky-800',
  warning: 'border-amber-200 bg-amber-50 text-amber-900',
}
</script>

<template>
  <div
    :role="props.variant === 'error' ? 'alert' : 'status'"
    class="rounded-lg border px-4 py-3 text-sm"
    :class="styles[props.variant]"
  >
    <p v-if="props.title" class="font-semibold">
      {{ props.title }}
    </p>
    <slot />
  </div>
</template>
