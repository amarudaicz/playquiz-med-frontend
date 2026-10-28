<script setup lang="ts">
import { ref } from 'vue';

// Compone <InputText> agregando el botón de mostrar/ocultar. Los atributos pasan a InputText.
const model = defineModel<string>({ default: '' })

defineProps<{
  label?: string
  error?: string
  hint?: string
  placeholder?: string
  autocomplete?: 'current-password' | 'new-password'
  disabled?: boolean
  required?: boolean
}>()

const visible = ref(false)
</script>

<template>
  <InputText
    v-model="model"
    :type="visible ? 'text' : 'password'"
    :label="label"
    :error="error"
    :hint="hint"
    :placeholder="placeholder"
    :autocomplete="autocomplete"
    :disabled="disabled"
    :required="required"
  >
    <template #suffix>
      <button
        type="button"
        class="rounded-md px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-brand-600"
        :aria-pressed="visible"
        @click="visible = !visible"
      >
        {{ visible ? 'Ocultar' : 'Mostrar' }}
      </button>
    </template>
  </InputText>
</template>
