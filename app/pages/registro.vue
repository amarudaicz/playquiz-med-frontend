<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'
import { parseApiError } from '~/utils/api-error'

definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Crear cuenta · PlayQuiz Med' })

const { register } = useAuth()

const form = reactive({ name: '', email: '', password: '', passwordConfirmation: '' })
const fieldErrors = ref<Record<string, string>>({})
const formError = ref('')
const loading = ref(false)

async function submit() {
  fieldErrors.value = {}
  formError.value = ''

  // Validación local (la API no pide confirmación de contraseña)
  if (form.password.length < 8) {
    fieldErrors.value.password = 'La contraseña debe tener al menos 8 caracteres.'
    return
  }
  if (form.password !== form.passwordConfirmation) {
    fieldErrors.value.passwordConfirmation = 'Las contraseñas no coinciden.'
    return
  }

  loading.value = true
  try {
    await register({ name: form.name, email: form.email, password: form.password })
    await navigateTo('/juego')
  }
  catch (e) {
    const err = parseApiError(e)
    fieldErrors.value = err.fields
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
      Crear cuenta
    </h1>

    <form class="space-y-4" novalidate @submit.prevent="submit">
      <Alert v-if="formError" variant="error">
        {{ formError }}
      </Alert>

      <InputText
        v-model="form.name"
        label="Nombre"
        name="name"
        autocomplete="name"
        hint="Es el nombre que verán los demás en el ranking."
        :error="fieldErrors.name"
        required
      />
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
        autocomplete="new-password"
        hint="Mínimo 8 caracteres."
        :error="fieldErrors.password"
        required
      />
      <InputPassword
        v-model="form.passwordConfirmation"
        label="Repetir contraseña"
        name="password_confirmation"
        autocomplete="new-password"
        :error="fieldErrors.passwordConfirmation"
        required
      />

      <Button type="submit" block :loading="loading">
        Crear cuenta
      </Button>
    </form>

    <p class="mt-5 text-center text-sm text-slate-600">
      ¿Ya tenés cuenta?
      <NuxtLink to="/login" class="font-semibold text-brand-700 hover:underline">
        Ingresá
      </NuxtLink>
    </p>
  </Card>
</template>
