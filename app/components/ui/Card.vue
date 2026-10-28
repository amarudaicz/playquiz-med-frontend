<script setup lang="ts">
/** `flush` quita el padding (útil para tablas a ancho completo). */
defineProps<{ flush?: boolean }>()
</script>

<template>
  <div
    class="rounded-2xl border border-slate-200 bg-white shadow-sm"
    :class="flush ? 'overflow-hidden' : 'p-5 sm:p-6'"
  >
    <slot />
  </div>
</template>
