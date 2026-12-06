<script setup>
import StatusBadge from '@/components/base/StatusBadge.vue'

// Sementara data tetap. Pada Modul 6 diganti data dari store Pinia.
const user = { name: 'Admin Laboratorium', email: 'admin@sipinlab.test', role: 'admin' }
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1>Profil</h1>
        <p>Informasi akun yang sedang masuk.</p>
      </div>
    </div>
    <div class="card">
      <dl class="profil">
        <dt>Nama</dt>
        <dd>{{ user.name }}</dd>
        <dt>Surel</dt>
        <dd>{{ user.email }}</dd>
        <dt>Peran</dt>
        <dd><StatusBadge :value="user.role" /></dd>
      </dl>
    </div>
  </div>
</template>

<style scoped>
.profil {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: var(--space-3) var(--space-4);
  margin: 0;
}
dt {
  color: var(--color-text-muted);
  font-weight: 600;
}
dd {
  margin: 0;
}
</style>
