<script setup lang="ts">
const { user, isLoggedIn, logout } = useAuth()
const loggingOut = ref(false)

async function onLogout() {
  loggingOut.value = true
  try {
    await logout()
  }
  finally {
    loggingOut.value = false
  }
}

const linkClass = 'rounded-md px-3 py-1.5 font-medium text-slate-600 hover:bg-slate-100 aria-[current=page]:bg-brand-50 aria-[current=page]:text-brand-700'
</script>

<template>
  <header class="border-b border-slate-200 bg-white">
    <div class="mx-auto flex w-full flex-col md:flex-row max-w-2xl items-center justify-between gap-3 px-4 py-3">
      <NuxtLink to="/" class="font-bold text-brand-700 flex items-center gap-2">
        <img src="/logo.png" alt="Logo" class="h-5 w-auto"> PlayQuiz Med
      </NuxtLink>

      <nav v-if="isLoggedIn" class="flex items-center gap-1 text-sm" aria-label="Principal">
        <NuxtLink to="/juego" :class="linkClass">
          Jugar
        </NuxtLink>
        <NuxtLink to="/leaderboard" :class="linkClass">
          Ranking
        </NuxtLink>
        <span v-if="user" class="px-2 text-slate-500">{{ user.name }}</span>
        <Button  variant="ghost" :loading="loggingOut" @click="onLogout">
          Cerrar Session
        </Button>
      </nav>
    </div>
  </header>
</template>
