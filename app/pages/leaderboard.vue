<script setup lang="ts">
import { useQuizApi } from '~/composables/useQuizApi'
import { shiftWeek } from '~/utils/date'

definePageMeta({ middleware: 'auth' })
useHead({ title: 'Ranking · PlayQuiz Med' })

const quiz = useQuizApi()

const week = ref<string | undefined>()
// Lunes de la semana actual (lo informa el servidor en la primera carga)
const currentWeek = ref<string | null>(null)

const { data, status, error, refresh } = useAsyncData(
  'leaderboard',
  () => quiz.getWeekly(week.value),
  { server: false, watch: [week] },
)

const board = computed(() => data.value?.data ?? null)

watch(board, (b) => {
  if (b && currentWeek.value === null && week.value === undefined) {
    currentWeek.value = b.week_start
  }
}, { immediate: true })

const canNext = computed(() =>
  !!board.value && !!currentWeek.value && board.value.week_start < currentWeek.value,
)
const isCurrentWeek = computed(() => !!board.value && board.value.week_start === currentWeek.value)

function go(delta: number) {
  if (board.value) week.value = shiftWeek(board.value.week_start, delta)
}
</script>

<template>
  <div class="space-y-4">
    <h1 class="text-2xl font-bold">
      Ranking semanal
    </h1>

    <WeekNav
      v-if="board"
      :week-start="board.week_start"
      :can-next="canNext"
      @prev="go(-1)"
      @next="go(1)"
    />

    <div
      v-if="status === 'pending' && !board"
      class="flex justify-center py-16 text-brand-600"
      role="status"
      aria-label="Cargando"
    >
      <Spinner size="lg" />
    </div>

    <Card v-else-if="error && !board">
      <Alert variant="error">
        No pudimos cargar el ranking.
      </Alert>
      <Button class="mt-4" variant="secondary" @click="() => refresh()">
        Reintentar
      </Button>
    </Card>

    <div v-else-if="board" class="space-y-4 transition-opacity" :class="{ 'opacity-60': status === 'pending' }">
      <Card v-if="board.me" class="flex items-center justify-between gap-4">
        <div>
          <p class="text-sm text-slate-500">
            Tu posición
          </p>
          <p class="text-3xl font-extrabold text-brand-700">
            #{{ board.me.rank }}
          </p>
        </div>
        <div class="text-right">
          <p class="text-2xl font-bold">
            {{ board.me.points }} pts
          </p>
          <p class="text-sm text-slate-500">
            {{ board.me.games_played }} {{ board.me.games_played === 1 ? 'partida' : 'partidas' }}
          </p>
        </div>
      </Card>
      <Alert v-else-if="isCurrentWeek" variant="info">
        Todavía no jugaste esta semana.
        <NuxtLink to="/juego" class="font-semibold underline">
          Jugá tu partida de hoy
        </NuxtLink>
        para entrar al ranking.
      </Alert>

      <Card flush>
        <LeaderboardTable v-if="board.entries.length" :entries="board.entries" />
        <p v-else class="px-5 py-10 text-center text-sm text-slate-500">
          Nadie jugó en esta semana todavía.
        </p>
      </Card>
    </div>
  </div>
</template>
