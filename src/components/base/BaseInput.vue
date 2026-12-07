<script setup>
import { computed, ref } from 'vue'
import AppIcon from './AppIcon.vue'

// Pemakaian: <BaseInput v-model="form.nama" label="Nama" :error="errors.nama" />
const model = defineModel({ type: [String, Number], default: '' })

const props = defineProps({
  label: { type: String, default: '' },
  type: { type: String, default: 'text' },
  placeholder: { type: String, default: '' },
  error: { type: [String, Array], default: '' },
  hint: { type: String, default: '' },
  required: { type: Boolean, default: false },
})

// id unik agar <label for> terhubung ke <input>
const id = `input-${Math.random().toString(36).slice(2, 9)}`

// Khusus kolom kata sandi: tombol mata untuk menampilkan/menyembunyikan isian
const tampil = ref(false)
const tipeInput = computed(() => (props.type === 'password' && tampil.value ? 'text' : props.type))
</script>

<template>
  <div class="field">
    <label v-if="label" :for="id" class="field-label">
      {{ label }} <span v-if="required" class="wajib">*</span>
    </label>
    <textarea
      v-if="type === 'textarea'"
      :id="id"
      v-model="model"
      class="field-control"
      :class="{ invalid: error }"
      :placeholder="placeholder"
      rows="3"
    ></textarea>
    <div v-else class="kotak">
      <input
        :id="id"
        v-model="model"
        class="field-control"
        :class="{ invalid: error, 'ada-mata': type === 'password' }"
        :type="tipeInput"
        :placeholder="placeholder"
        :required="required"
      />
      <button
        v-if="type === 'password'"
        type="button"
        class="mata"
        :aria-label="tampil ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'"
        @click="tampil = !tampil"
      >
        <AppIcon :name="tampil ? 'eye_off' : 'eye'" :size="18" />
      </button>
    </div>
    <small v-if="error" class="field-error">{{ Array.isArray(error) ? error[0] : error }}</small>
    <small v-else-if="hint" class="field-hint">{{ hint }}</small>
  </div>
</template>

<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.field-label {
  font-weight: 600;
  font-size: var(--font-size-sm);
}
.wajib {
  color: var(--color-danger);
}
.kotak {
  position: relative;
  display: flex;
}
.field-control {
  width: 100%;
  min-height: 40px;
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text);
  outline: none;
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}
.field-control.ada-mata {
  padding-right: 44px;
}
.field-control:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-soft);
}
.field-control.invalid {
  border-color: var(--color-danger);
}
.mata {
  position: absolute;
  right: 4px;
  top: 50%;
  transform: translateY(-50%);
  border: 0;
  background: none;
  color: var(--color-text-muted);
  cursor: pointer;
  padding: 8px;
  display: grid;
  place-items: center;
}
.mata:hover {
  color: var(--color-primary);
}
.field-error {
  color: var(--color-danger);
}
.field-hint {
  color: var(--color-text-muted);
}
</style>
