<script setup lang="ts">
import type { LeaderboardEntry } from '~/types/api'

defineProps<{ entries: LeaderboardEntry[] }>()

const MEDALS: Record<number, string> = { 1: '🥇', 2: '🥈', 3: '🥉' }
</script>

<template>
  <div class="overflow-x-auto">
    <table class="w-full text-sm">
      <caption class="sr-only">
        Ranking semanal
      </caption>
      <thead class="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
        <tr>
          <th scope="col" class="w-14 px-4 py-3">
            #
          </th>
          <th scope="col" class="px-4 py-3">
            Jugador
          </th>
          <th scope="col" class="px-4 py-3 text-right">
            Partidas
          </th>
          <th scope="col" class="px-4 py-3 text-right">
            Puntos
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100">
        <tr
          v-for="e in entries"
          :key="e.rank"
          :class="e.is_me ? 'bg-brand-50 font-semibold' : ''"
        >
          <td class="px-4 py-3">
            <span v-if="MEDALS[e.rank]" :aria-label="`Puesto ${e.rank}`">{{ MEDALS[e.rank] }}</span>
            <span v-else class="text-slate-500">{{ e.rank }}</span>
          </td>
          <td class="px-4 py-3">
            {{ e.name }}
            <Badge v-if="e.is_me" variant="brand" class="ml-1">
              vos
            </Badge>
          </td>
          <td class="px-4 py-3 text-right text-slate-500">
            {{ e.games_played }}
          </td>
          <td class="px-4 py-3 text-right tabular-nums">
            {{ e.points }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
