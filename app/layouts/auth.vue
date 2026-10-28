<template>
  <div class="grid min-h-dvh place-items-center px-4 py-10">
    <div class="w-full max-w-sm">
      <div class="mb-6 flex items-center gap-2">
        <div class="">
          <NuxtLink
            to="/"
            class="text-2xl font-bold text-brand-700"
          >
            PlayQuiz Med
          </NuxtLink>
          <p class="mt-1 text-sm text-slate-600">
            Una partida por día. Sumá puntos toda la semana.
          </p>
        </div>
      </div>
      <slot />
    </div>
  </div>
</template>
