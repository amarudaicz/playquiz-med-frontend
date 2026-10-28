<script setup lang="ts">
import type { GameQuestion } from '~/types/api'

const props = defineProps<{
  item: GameQuestion
  /** Número visible (1-based) */
  number: number
  total: number
  /** Opción enviada y esperando respuesta del servidor */
  pendingOptionId?: number | null
}>()

const emit = defineEmits<{ answer: [optionId: number] }>()

const LETTERS = 'ABCDEFGH'
const answered = computed(() => props.item.answer !== null)
const busy = computed(() => props.pendingOptionId != null)

function stateOf(optionId: number) {
  const a = props.item.answer
  if (a) {
    if (optionId === a.correct_option_id) return 'correct'
    if (optionId === a.selected_option_id) return 'wrong'
    return 'dim'
  }
  return props.pendingOptionId === optionId ? 'selected' : 'idle'
}
</script>

<template>
  <Card>
    <div class="mb-4 flex items-center justify-between gap-2">
      <span class="text-sm font-medium text-slate-500">Pregunta {{ props.number }} de {{ props.total }}</span>
      <Badge v-if="props.item.question.category" variant="brand">
        {{ categoryLabel(props.item.question.category) }}
      </Badge>
    </div>

    <h2 class="whitespace-pre-line text-lg font-semibold leading-snug">
      {{ props.item.question.text }}
    </h2>

    <img
      v-if="props.item.question.image_url"
      :src="props.item.question.image_url"
      alt="Imagen de la pregunta"
      loading="lazy"
      class="mt-4 max-h-72 w-full rounded-lg border border-slate-200 bg-white object-contain"
    >

    <div class="mt-5 space-y-2.5" role="group" aria-label="Opciones de respuesta">
      <QuizOption
        v-for="(opt, i) in props.item.question.options"
        :key="opt.id"
        :letter="LETTERS[i] ?? String(i + 1)"
        :text="opt.text"
        :state="stateOf(opt.id)"
        :disabled="answered || busy"
        @select="emit('answer', opt.id)"
      />
    </div>

    <Alert
      v-if="props.item.answer"
      class="mt-4"
      :variant="props.item.answer.is_correct ? 'success' : 'error'"
    >
      <template v-if="props.item.answer.is_correct">
        ¡Correcto! Sumaste {{ props.item.answer.points }} puntos.
      </template>
      <template v-else>
        Respuesta incorrecta. La opción correcta quedó marcada en verde.
      </template>
    </Alert>

    <div v-if="$slots.actions" class="mt-5 flex justify-end">
      <slot name="actions" />
    </div>
  </Card>
</template>
