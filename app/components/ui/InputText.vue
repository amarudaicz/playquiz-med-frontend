<script setup lang="ts">
import { useId, useAttrs, computed } from 'vue';

// class/style van al contenedor; el resto de los atributos (name, autofocus, maxlength...) al <input>.
defineOptions({ inheritAttrs: false })

const model = defineModel<string>({ default: '' })

const props = withDefaults(defineProps<{
  label?: string
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url'
  error?: string
  hint?: string
  placeholder?: string
  autocomplete?: string
  disabled?: boolean
  required?: boolean
}>(), { type: 'text' })

const id = useId()
const attrs = useAttrs()
const inputAttrs = computed(() => {
  const { class: _class, style: _style, ...rest } = attrs
  return rest
})
const describedBy = computed(() => {
  if (props.error) return `${id}-error`
  if (props.hint) return `${id}-hint`
  return undefined
})
</script>

<template>
  <div :class="attrs.class as any" :style="attrs.style as any">
    <label v-if="props.label" :for="id" class="mb-1.5 block text-sm font-medium text-slate-700">
      {{ props.label }}
    </label>

    <div class="relative">
      <input
        v-bind="inputAttrs"
        :id="id"
        v-model="model"
        :type="props.type"
        :placeholder="props.placeholder"
        :autocomplete="props.autocomplete"
        :disabled="props.disabled"
        :required="props.required"
        :aria-invalid="props.error ? true : undefined"
        :aria-describedby="describedBy"
        class="block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-4 disabled:cursor-not-allowed disabled:bg-slate-100"
        :class="[
          props.error
            ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
            : 'border-slate-300 focus:border-brand-500 focus:ring-brand-100',
          $slots.suffix && 'pr-20',
        ]"
      >
      <div v-if="$slots.suffix" class="absolute inset-y-0 right-0 flex items-center pr-2">
        <slot name="suffix" />
      </div>
    </div>

    <p v-if="props.error" :id="`${id}-error`" class="mt-1.5 text-sm text-rose-600">
      {{ props.error }}
    </p>
    <p v-else-if="props.hint" :id="`${id}-hint`" class="mt-1.5 text-sm text-slate-500">
      {{ props.hint }}
    </p>
  </div>
</template>
