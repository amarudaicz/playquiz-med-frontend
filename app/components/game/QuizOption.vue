<script setup lang="ts">
const props = defineProps<{
  letter: string
  text: string
  state?: 'idle' | 'selected' | 'correct' | 'wrong' | 'dim'
  disabled?: boolean
}>()

const emit = defineEmits<{ select: [] }>()

const state = computed(() => props.state ?? 'idle')

const box = {
  idle: 'border-slate-200 bg-white hover:border-brand-400 hover:bg-brand-50',
  selected: 'border-brand-500 bg-brand-50',
  correct: 'border-emerald-500 bg-emerald-50',
  wrong: 'border-rose-500 bg-rose-50',
  dim: 'border-slate-200 bg-white opacity-60',
}
const letterBox = {
  idle: 'bg-slate-100 text-slate-600',
  selected: 'bg-brand-600 text-white',
  correct: 'bg-emerald-600 text-white',
  wrong: 'bg-rose-600 text-white',
  dim: 'bg-slate-100 text-slate-500',
}
</script>

<template>
  <button
    type="button"
    :disabled="props.disabled"
    class="flex w-full items-start gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm text-slate-900 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-default"
    :class="box[state]"
    @click="emit('select')"
  >
    <span
      class="grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold"
      :class="letterBox[state]"
    >
      {{ props.letter }}
    </span>
    <span class="flex-1 whitespace-pre-line pt-0.5">{{ props.text }}</span>

    <!-- Estado también en texto: no depender solo del color -->
    <span v-if="state === 'correct'" class="shrink-0 pt-0.5 text-xs font-semibold text-emerald-700">✓ Correcta</span>
    <span v-else-if="state === 'wrong'" class="shrink-0 pt-0.5 text-xs font-semibold text-rose-700">✗ Incorrecta</span>
    <Spinner v-else-if="state === 'selected'" size="sm" class="mt-1 shrink-0 text-brand-600" />
  </button>
</template>
