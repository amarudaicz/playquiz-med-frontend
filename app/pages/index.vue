<script setup lang="ts">
const token = useAuthToken()
await navigateTo(token.value ? '/juego' : '/login', { replace: true })
</script>

<template>
  <div />
</template>
