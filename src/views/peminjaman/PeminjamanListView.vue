<script setup>
import { onMounted, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useToastStore } from '@/stores/toast'
import { getPeminjaman, kembalikanPeminjaman } from '@/services/peminjamanService'
import { pesanGalat } from '@/utils/errors'
import { formatTanggal } from '@/utils/format'
import AppIcon from '@/components/base/AppIcon.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import StatusBadge from '@/components/base/StatusBadge.vue'
import PaginationBar from '@/components/base/PaginationBar.vue'
import EmptyState from '@/components/base/EmptyState.vue'
import AlertMessage from '@/components/base/AlertMessage.vue'

const router = useRouter()
const toast = useToastStore()

const tabs = [
  { value: '', label: 'Semua' },
  { value: 'dipinjam', label: 'Dipinjam' },
  { value: 'terlambat', label: 'Terlambat' },
  { value: 'dikembalikan', label: 'Dikembalikan' },
]

const daftar = ref([])
const meta = ref({ current_page: 1, last_page: 1, total: 0 })
const filter = reactive({ status: '', search: '', page: 1 })
const loading = ref(false)
const galat = ref('')
const prosesId = ref(null) // id baris yang sedang diproses pengembaliannya

async function muat() {
  loading.value = true
  galat.value = ''
  try {
    const hasil = await getPeminjaman({ ...filter, per_page: 8 })
    daftar.value = hasil.data
    meta.value = hasil.meta
  } catch (error) {
    galat.value = pesanGalat(error)
  } finally {
    loading.value = false
  }
}

function pilihTab(status) {
  filter.status = status
  filter.page = 1
  muat()
}

let penunda
watch(
  () => filter.search,
  () => {
    clearTimeout(penunda)
    penunda = setTimeout(() => {
      filter.page = 1
      muat()
    }, 400)
  },
)

async function kembalikan(p) {
  if (!confirm(`Catat pengembalian ${p.jumlah} unit ${p.alat.nama} dari ${p.nama_peminjam}?`)) return
  prosesId.value = p.id
  try {
    const hasil = await kembalikanPeminjaman(p.id)
    toast.success(hasil.message)
    muat()
  } catch (error) {
    toast.error(pesanGalat(error))
  } finally {
    prosesId.value = null
  }
}

function hariTerlambat(p) {
  if (!p.terlambat) return '–'
  const rencana = new Date(`${p.tanggal_kembali_rencana}T00:00:00`)
  const hariIni = new Date()
  hariIni.setHours(0, 0, 0, 0)
  return Math.round((hariIni - rencana) / 86400000) + ' hari'
}

async function unduhCsv() {
  try {
    const hasil = await getPeminjaman({ status: filter.status, search: filter.search, per_page: 1000 })
    const baris = [['Kode', 'Peminjam', 'NIM', 'Alat', 'Jumlah', 'Pinjam', 'Rencana kembali', 'Status']]
    hasil.data.forEach((p) => baris.push([
      p.kode, p.nama_peminjam, p.nim, p.alat?.nama, p.jumlah,
      p.tanggal_pinjam, p.tanggal_kembali_rencana, p.terlambat ? 'terlambat' : p.status,
    ]))
    const csv = baris
      .map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    a.download = `peminjaman-${filter.status || 'semua'}.csv`
    a.click()
  } catch (error) {
    toast.error(pesanGalat(error))
  }
}

const cetak = () => window.print()

onMounted(muat)
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1>Peminjaman</h1>
        <p>Catat dan pantau peminjaman alat.</p>
      </div>
      <div class="header-actions no-print">
        <BaseButton variant="secondary" @click="cetak">Cetak</BaseButton>
        <BaseButton variant="secondary" @click="unduhCsv">Unduh CSV</BaseButton>
        <BaseButton @click="router.push('/peminjaman/tambah')">
          <AppIcon name="plus" :size="18" /> Catat Peminjaman
        </BaseButton>
      </div>
    </div>

    <section class="card">
      <div class="tabs no-print" role="tablist">
        <button v-for="t in tabs" :key="t.value" role="tab" class="tab"
          :class="{ active: filter.status === t.value }" @click="pilihTab(t.value)">
          {{ t.label }}
        </button>
      </div>
      <div class="toolbar no-print">
        <BaseInput v-model="filter.search" placeholder="Cari kode, nama peminjam, NIM, atau alat…" />
      </div>
      <AlertMessage :message="galat" />

      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Kode</th><th>Peminjam</th><th>Alat</th><th>Tgl pinjam</th>
              <th>Rencana kembali</th><th>Terlambat</th><th>Status</th>
              <th class="text-right no-print">Aksi</th>
            </tr>
          </thead>
          <tbody :class="{ memuat: loading }">
            <tr v-for="p in daftar" :key="p.id">
              <td><code>{{ p.kode }}</code></td>
              <td>
                <strong>{{ p.nama_peminjam }}</strong>
                <div class="text-muted">{{ p.nim }}</div>
              </td>
              <td>{{ p.alat?.nama }} <span class="text-muted">× {{ p.jumlah }}</span></td>
              <td class="nowrap">{{ formatTanggal(p.tanggal_pinjam) }}</td>
              <td class="nowrap">
                {{ formatTanggal(p.tanggal_kembali_rencana) }}
                <div v-if="p.tanggal_kembali" class="text-muted">Kembali {{ formatTanggal(p.tanggal_kembali) }}</div>
              </td>
              <td>{{ hariTerlambat(p) }}</td>
              <td><StatusBadge :value="p.terlambat ? 'terlambat' : p.status" /></td>
              <td class="no-print">
                <div class="actions">
                  <BaseButton v-if="p.status === 'dipinjam'" variant="secondary" size="sm"
                    :loading="prosesId === p.id" @click="kembalikan(p)">
                    <AppIcon name="undo" :size="16" /> Kembalikan
                  </BaseButton>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <EmptyState v-if="!loading && !galat && daftar.length === 0" message="Belum ada data peminjaman." />
      <PaginationBar class="no-print" :meta="meta" @change="(h) => ((filter.page = h), muat())" />
    </section>
  </div>
</template>

<style scoped>
.tabs { display: flex; gap: var(--space-1); border-bottom: 1px solid var(--color-border); margin-bottom: var(--space-4); overflow-x: auto; }
.tab {
  border: 0; background: none; padding: var(--space-2) var(--space-4); font-weight: 600;
  color: var(--color-text-muted); border-bottom: 2px solid transparent; cursor: pointer; white-space: nowrap;
}
.tab.active { color: var(--color-primary); border-bottom-color: var(--color-primary); }
.memuat { opacity: 0.5; }
.header-actions { display: flex; gap: var(--space-2); flex-wrap: wrap; }
code { white-space: nowrap; font-size: var(--font-size-xs); background: var(--color-bg); padding: 2px 6px; border-radius: var(--radius-sm); }
</style>

<!-- Tanpa "scoped": dipakai saat mencetak (sidebar/topbar ada di komponen layout lain) -->
<style>
@media print {
  .sidebar, .topbar, .no-print { display: none !important; }
  body { background: #fff; }
}
</style>