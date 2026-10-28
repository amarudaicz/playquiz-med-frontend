import type { AnswerResult, ApiResponse, Game, Leaderboard, NotStarted } from '~/types/api'

export function useQuizApi() {
  const api = useApi()

  return {
    getToday: () => api<ApiResponse<Game | NotStarted>>('/game/today'),

    start: () => api<ApiResponse<Game>>('/game/today', { method: 'POST' }),

    answer: (questionId: number, optionId: number) =>
      api<ApiResponse<AnswerResult>>('/game/today/answer', {
        method: 'POST',
        body: { question_id: questionId, option_id: optionId },
      }),

    getWeekly: (week?: string) =>
      api<ApiResponse<Leaderboard>>('/leaderboard/weekly', {
        query: week ? { week } : undefined,
      }),
  }
}
