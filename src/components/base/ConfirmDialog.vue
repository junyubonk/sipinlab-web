<script setup>
import { useConfirmStore } from '@/stores/confirm'
import BaseButton from './BaseButton.vue'

const konfirmasi = useConfirmStore()
</script>

<template>
  <div v-if="konfirmasi.terbuka" class="lapisan" @click.self="konfirmasi.jawab(false)">
    <div class="dialog card" role="dialog" aria-modal="true">
      <h3>Konfirmasi</h3>
      <p>{{ konfirmasi.pesan }}</p>
      <div class="aksi">
        <BaseButton variant="secondary" @click="konfirmasi.jawab(false)">Batal</BaseButton>
        <BaseButton variant="danger" @click="konfirmasi.jawab(true)">Ya, lanjutkan</BaseButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lapisan {
  position: fixed;
  inset: 0;
  background: rgb(15 23 42 / 45%);
  display: grid;
  place-items: center;
  z-index: 60;
  padding: var(--space-4);
}
.dialog {
  width: 100%;
  max-width: 420px;
}
.dialog p {
  margin: var(--space-2) 0 var(--space-5);
  color: var(--color-text-muted);
}
.aksi {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
}
</style>
