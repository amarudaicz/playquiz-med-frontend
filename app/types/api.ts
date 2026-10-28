export interface ApiResponse<T> {
  data: T
}

export interface User {
  id: number
  name: string
  email: string
}

export interface AuthData {
  user: User
  token: string
}

export interface QuizOptionData {
  id: number
  position: number
  text: string
}

export interface QuizQuestion {
  id: number
  text: string
  category: string | null
  image_url: string | null
  options: QuizOptionData[]
}

export interface QuizAnswer {
  selected_option_id: number
  correct_option_id: number
  is_correct: boolean
  points: number
}

export interface GameQuestion {
  position: number
  question: QuizQuestion
  answer: QuizAnswer | null
}

export type GameStatus = 'in_progress' | 'finished'

export interface Game {
  id: number
  played_on: string
  status: GameStatus
  total_questions: number
  answered: number
  correct_count: number
  score: number
  started_at: string
  finished_at: string | null
  questions: GameQuestion[]
}

export interface NotStarted {
  status: 'not_started'
}

export interface AnswerResult {
  is_correct: boolean
  correct_option_id: number
  points: number
  game: {
    status: GameStatus
    answered: number
    total_questions: number
    correct_count: number
    score: number
  }
}

export interface LeaderboardEntry {
  rank: number
  name: string
  points: number
  games_played: number
  is_me: boolean
}

export interface LeaderboardMe {
  rank: number
  points: number
  games_played: number
}

export interface Leaderboard {
  week_start: string
  entries: LeaderboardEntry[]
  me: LeaderboardMe | null
}
