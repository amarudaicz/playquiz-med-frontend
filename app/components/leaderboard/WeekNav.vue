<script setup lang="ts">
const props = defineProps<{ weekStart: string, canNext: boolean }>()
const emit = defineEmits<{ prev: [], next: [] }>()
</script>

<template>
  <div class="flex items-center justify-between gap-2">
    <Button variant="secondary" aria-label="Semana anterior" @click="emit('prev')">
      ←
    </Button>
    <p class="text-center text-sm font-medium text-slate-700">
      Semana del {{ formatWeek(props.weekStart) }}
    </p>
    <Button variant="secondary" :disabled="!props.canNext" aria-label="Semana siguiente" @click="emit('next')">
      →
    </Button>
  </div>
</template>
