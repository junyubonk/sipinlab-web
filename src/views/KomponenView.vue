<script setup>
import { ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import StatusBadge from '@/components/base/StatusBadge.vue'
import StatCard from '@/components/base/StatCard.vue'

const normal = ref('')
const salah = ref('abc')
</script>

<template>
  <main class="halaman">
    <h1>Design System SIPINLAB</h1>
    <p class="text-muted">Semua varian komponen dasar.</p>

    <section class="card bagian">
      <h2 class="card-title">BaseButton</h2>
      <div class="baris">
        <BaseButton variant="primary">Primary</BaseButton>
        <BaseButton variant="secondary">Secondary</BaseButton>
        <BaseButton variant="danger">Danger</BaseButton>
        <BaseButton variant="ghost">Ghost</BaseButton>
      </div>
      <div class="baris">
        <BaseButton size="sm">Kecil</BaseButton>
        <BaseButton loading>Memuat</BaseButton>
        <BaseButton disabled>Nonaktif</BaseButton>
      </div>
    </section>

    <section class="card bagian">
      <h2 class="card-title">BaseInput</h2>
      <div class="form-grid">
        <BaseInput
          v-model="normal"
          label="Normal"
          placeholder="Ketik di sini"
          hint="Teks bantuan"
        />
        <BaseInput v-model="salah" label="Galat" error="Format tidak valid" />
      </div>
    </section>

    <section class="card bagian">
      <h2 class="card-title">StatusBadge</h2>
      <div class="baris">
        <StatusBadge value="baik" />
        <StatusBadge value="rusak_ringan" />
        <StatusBadge value="rusak_berat" />
        <StatusBadge value="dipinjam" />
        <StatusBadge value="dikembalikan" />
        <StatusBadge value="terlambat" />
      </div>
    </section>

    <section class="bagian">
      <h2 class="card-title">StatCard</h2>
      <div class="grid-stat">
        <StatCard label="Total alat" :value="15" icon="box" tone="primary" note="5 kategori" />
        <StatCard label="Tersedia" :value="42" icon="check" tone="success" />
        <StatCard label="Dipinjam" :value="8" icon="clipboard" tone="warning" />
        <StatCard label="Terlambat" :value="2" icon="alert" tone="danger" />
      </div>
    </section>
  </main>
</template>

<style scoped>
.halaman {
  max-width: 960px;
  margin: 40px auto;
  padding: 0 var(--space-4);
}
.bagian {
  margin-top: var(--space-5);
}
.baris {
  display: flex;
  gap: var(--space-3);
  flex-wrap: wrap;
  margin-bottom: var(--space-3);
}
.grid-stat {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: var(--space-4);
}
</style>
