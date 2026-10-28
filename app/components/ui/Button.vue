<script setup lang="ts">
import { resolveComponent } from 'vue';

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  /** Si se pasa, se renderiza como NuxtLink */
  to?: string
  loading?: boolean
  disabled?: boolean
  block?: boolean
}>(), { variant: 'primary', size: 'md', type: 'button' })

const NuxtLink = resolveComponent('NuxtLink')

const variants = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700',
  secondary: 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50',
  ghost: 'text-slate-700 hover:bg-slate-100',
  danger: 'bg-rose-600 text-white hover:bg-rose-700',
}
const sizes = { md: 'px-4 py-2.5 text-sm', lg: 'px-5 py-3 text-base' }
</script>

<template>
  <component
    :is="props.to ? NuxtLink : 'button'"
    :to="props.to"
    :type="props.to ? undefined : props.type"
    :disabled="props.to ? undefined : (props.disabled || props.loading)"
    class="inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
    :class="[variants[props.variant], sizes[props.size], props.block && 'w-full']"
  >
    <Spinner v-if="props.loading" size="sm" />
    <slot />
  </component>
</template>
