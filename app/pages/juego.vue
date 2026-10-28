<script setup lang="ts">
import type { Game, NotStarted } from "~/types/api";

definePageMeta({ middleware: "auth", layout: "default" });
useHead({ title: "Jugar · PlayQuiz Med" });

const quiz = useQuizApi();

type Phase = "loading" | "error" | "not_started" | "playing" | "finished";

const phase = ref<Phase>("loading");
const game = ref<Game | null>(null);
const currentIndex = ref(0);
const pendingOptionId = ref<number | null>(null);
const starting = ref(false);
const error = ref("");

const current = computed(
  () => game.value?.questions[currentIndex.value] ?? null,
);
const isLast = computed(
  () => !!game.value && currentIndex.value >= game.value.questions.length - 1,
);

function isGame(d: Game | NotStarted): d is Game {
  return "questions" in d;
}

/** Carga una partida del servidor y se posiciona en la primera pregunta sin responder. */
function applyGame(g: Game) {
  game.value = g;
  if (g.status === "finished") {
    phase.value = "finished";
    return;
  }
  phase.value = "playing";
  const firstPending = g.questions.findIndex((q) => q.answer === null);
  currentIndex.value = firstPending === -1 ? 0 : firstPending;
}

async function load() {
  phase.value = "loading";
  error.value = "";
  try {
    const { data } = await quiz.getToday();
    if (isGame(data)) applyGame(data);
    else phase.value = "not_started";
  } catch (e) {
    error.value = parseApiError(e).message;
    phase.value = "error";
  }
}

async function start() {
  starting.value = true;
  error.value = "";
  try {
    const { data } = await quiz.start();
    applyGame(data);
  } catch (e) {
    error.value = parseApiError(e).message;
  } finally {
    starting.value = false;
  }
}

async function answer(optionId: number) {
  const item = current.value;
  if (!item || item.answer || pendingOptionId.value !== null) return;

  pendingOptionId.value = optionId;
  error.value = "";
  try {
    const { data } = await quiz.answer(item.question.id, optionId);
    item.answer = {
      selected_option_id: optionId,
      correct_option_id: data.correct_option_id,
      is_correct: data.is_correct,
      points: data.points,
    };
    if (game.value) {
      game.value.status = data.game.status;
      game.value.answered = data.game.answered;
      game.value.correct_count = data.game.correct_count;
      game.value.score = data.game.score;
    }
  } catch (e) {
    const err = parseApiError(e);
    error.value = err.message;
    // 409: el servidor ya tenía esa respuesta; resincronizamos el estado.
    if (err.status === 409) await load();
  } finally {
    pendingOptionId.value = null;
  }
}

function next() {
  if (isLast.value) phase.value = "finished";
  else currentIndex.value++;
}

// Solo en el cliente: la partida depende del token del usuario.
onMounted(load);
</script>

<template>
  <div>
    <div
      v-if="phase === 'loading'"
      class="flex justify-center py-20 text-brand-600"
      role="status"
      aria-label="Cargando"
    >
      <Spinner size="lg" />
    </div>

    <Card v-else-if="phase === 'error'">
      <Alert variant="error">
        {{ error }}
      </Alert>
      <Button class="mt-4" variant="secondary" @click="load">
        Reintentar
      </Button>
    </Card>

    <Card
      v-else-if="phase === 'not_started'"
      class="flex flex-col items-center"
    >
      <img src="/logo.png" class="w-12" alt="" />
      <h1 class="mt-3 text-xl font-bold">Tu partida de hoy te espera</h1>
      <div class="text-center">
        <p
          class="mt-2 text-slate-600  line-height-1.5 text-balance"
        >
          Respondé las preguntas del día y sumá puntos para el ranking semanal.
        </p>
        <span class="w-fit text-brand-400 font-bold">
          Solo podés jugar una vez por día.
        </span>
      </div>
      <Alert v-if="error" variant="error" class="mt-4 text-left">
        {{ error }}
      </Alert>
      <Button class="mt-6" size="lg" block :loading="starting" @click="start">
        Empezar partida
      </Button>
    </Card>

    <div v-else-if="phase === 'playing' && game && current" class="space-y-4">
      <div class="flex items-center gap-3">
        <ProgressBar
          class="flex-1"
          :value="game.answered"
          :max="game.total_questions"
          label="Progreso de la partida"
        />
        <Badge>{{ game.score }} puntos</Badge>
      </div>

      <Alert v-if="error" variant="error">
        {{ error }}
      </Alert>

      <QuestionCard
        :item="current"
        :number="currentIndex + 1"
        :total="game.questions.length"
        :pending-option-id="pendingOptionId"
        @answer="answer"
      >
        <template v-if="current.answer" #actions>
          <Button @click="next">
            {{ isLast ? "Ver resultado" : "Siguiente" }}
          </Button>
        </template>
      </QuestionCard>
    </div>

    <ScoreSummary
      v-else-if="phase === 'finished' && game"
      :score="game.score"
      :correct="game.correct_count"
      :total="game.total_questions"
    >
      <Button to="/leaderboard" block> Ver ranking semanal </Button>
    </ScoreSummary>
  </div>
</template>
