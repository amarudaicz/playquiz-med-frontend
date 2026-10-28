<script setup lang="ts">
const props = defineProps<{ score: number, correct: number, total: number }>()

const pct = computed(() => (props.total > 0 ? props.correct / props.total : 0))
const emoji = computed(() => (pct.value >= 0.8 ? '🏆' : pct.value >= 0.5 ? '👏' : '📚'))
</script>

<template>
  <Card class="text-center">
    <p class="text-5xl" aria-hidden="true">
      {{ emoji }}
    </p>
    <h1 class="mt-3 text-xl font-bold">
      ¡Partida completada!
    </h1>
    <p class="mt-4 text-5xl font-extrabold text-brand-700">
      {{ props.score }}
    </p>
    <p class="text-sm font-medium text-slate-500">
      puntos
    </p>
    <p class="mt-3 text-slate-700">
      {{ props.correct }} de {{ props.total }} respuestas correctas
    </p>
    <div class="mt-6 space-y-2">
      <slot />
    </div>
    <p class="mt-4 text-sm text-slate-500">
      Volvé mañana para tu próxima partida.
    </p>
  </Card>
</template>
