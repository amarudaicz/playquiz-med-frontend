<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'
import { parseApiError } from '~/utils/api-error'

definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Practica tus conocimientos sobre medicina - Ingresar' })

const { login } = useAuth()

const form = reactive({ email: '', password: '' })
const fieldErrors = ref<Record<string, string>>({})
const formError = ref('')
const loading = ref(false)

async function submit() {
  loading.value = true
  fieldErrors.value = {}
  formError.value = ''
  try {
    await login(form)
    await navigateTo('/juego')
  }
  catch (e) {
    const err = parseApiError(e)
    fieldErrors.value = err.fields
    // Si el error no es de un campo puntual, se muestra arriba del formulario
    if (Object.keys(err.fields).length === 0) formError.value = err.message
  }
  finally {
    loading.value = false
  }
}
</script>

<template>
  <Card>
    <h1 class="mb-5 text-xl font-bold">
      Ingresar
    </h1>

    <form class="space-y-4" novalidate @submit.prevent="submit">
      <Alert v-if="formError" variant="error">
        {{ formError }}
      </Alert>

      <InputText
        v-model="form.email"
        label="Email"
        type="email"
        name="email"
        autocomplete="email"
        :error="fieldErrors.email"
        required
      />
      <InputPassword
        v-model="form.password"
        label="Contraseña"
        name="password"
        autocomplete="current-password"
        :error="fieldErrors.password"
        required
      />

      <Button type="submit" block :loading="loading">
        Ingresar
      </Button>
    </form>

    <p class="mt-5 text-center text-sm text-slate-600">
      ¿No tenés cuenta?
      <NuxtLink to="/registro" class="font-semibold text-brand-700 hover:underline">
        Registrate
      </NuxtLink>
    </p>
  </Card>
</template>
