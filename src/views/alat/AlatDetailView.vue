<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { getAlatById } from '@/services/alatService'
import { getPeminjaman } from '@/services/peminjamanService'
import { pesanGalat } from '@/utils/errors'
import { formatTanggal } from '@/utils/format'
import BaseButton from '@/components/base/BaseButton.vue'
import StatusBadge from '@/components/base/StatusBadge.vue'
import AlertMessage from '@/components/base/AlertMessage.vue'
import EmptyState from '@/components/base/EmptyState.vue'

const props = defineProps({ id: { type: String, required: true } })
const router = useRouter()

const alat = ref(null)
const riwayat = ref([])
const loading = ref(true)
const galat = ref('')

onMounted(async () => {
  try {
    alat.value = await getAlatById(props.id)
    // API mencari berdasarkan nama alat, lalu disaring lagi agar hanya milik alat ini
    const hasil = await getPeminjaman({ search: alat.value.nama, per_page: 100 })
    riwayat.value = hasil.data.filter((p) => p.alat?.id === alat.value.id)
  } catch (error) {
    galat.value = pesanGalat(error)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1>Detail Alat</h1>
        <p><RouterLink to="/alat">← Kembali ke daftar</RouterLink></p>
      </div>
      <BaseButton v-if="alat" @click="router.push(`/alat/${alat.id}/ubah`)">Ubah</BaseButton>
    </div>

    <AlertMessage :message="galat" />
    <p v-if="loading" class="text-muted">Memuat data…</p>

    <template v-if="alat">
      <section class="card">
        <h3 class="card-title">{{ alat.nama }}</h3>
        <dl class="info">
          <dt>Kode</dt>
          <dd>{{ alat.kode }}</dd>
          <dt>Kategori</dt>
          <dd>{{ alat.kategori?.nama }}</dd>
          <dt>Merek</dt>
          <dd>{{ alat.merek || '–' }}</dd>
          <dt>Lokasi</dt>
          <dd>{{ alat.lokasi || '–' }}</dd>
          <dt>Stok</dt>
          <dd>{{ alat.jumlah_tersedia }} tersedia dari {{ alat.jumlah_total }} unit</dd>
          <dt>Kondisi</dt>
          <dd><StatusBadge :value="alat.kondisi" /></dd>
          <dt>Keterangan</dt>
          <dd>{{ alat.keterangan || '–' }}</dd>
        </dl>
      </section>

      <section class="card riwayat">
        <h3 class="card-title">Riwayat peminjaman</h3>
        <div v-if="riwayat.length" class="table-wrap">
          <table class="table">
            <thead>
              <tr>
                <th>Kode</th>
                <th>Peminjam</th>
                <th>Jumlah</th>
                <th>Pinjam</th>
                <th>Kembali</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in riwayat" :key="p.id">
                <td>
                  <code>{{ p.kode }}</code>
                </td>
                <td>{{ p.nama_peminjam }}</td>
                <td>{{ p.jumlah }}</td>
                <td>{{ formatTanggal(p.tanggal_pinjam) }}</td>
                <td>{{ formatTanggal(p.tanggal_kembali ?? p.tanggal_kembali_rencana) }}</td>
                <td><StatusBadge :value="p.terlambat ? 'terlambat' : p.status" /></td>
              </tr>
            </tbody>
          </table>
        </div>
        <EmptyState
          v-else-if="!loading"
          title="Belum ada riwayat"
          message="Alat ini belum pernah dipinjam."
        />
      </section>
    </template>
  </div>
</template>

<style scoped>
.info {
  display: grid;
  grid-template-columns: 140px 1fr;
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
.riwayat {
  margin-top: var(--space-4);
}
code {
  font-size: var(--font-size-xs);
  background: var(--color-bg);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
}
</style>
