<script setup lang="ts">
const { user, isLoggedIn, fetchUser } = useAuth()

// El nombre del usuario se pierde al recargar: lo recuperamos desde /me.
onMounted(() => {
  if (isLoggedIn.value && !user.value) {
    fetchUser().catch(() => {})
  }
})
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <AppHeader />
    <main class="mx-auto w-full max-w-2xl flex-1 px-4 py-6 sm:py-10">
      <slot />
    </main>
  </div>
</template>
