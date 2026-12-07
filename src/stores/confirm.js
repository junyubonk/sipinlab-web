import { defineStore } from 'pinia'
import { ref } from 'vue'

// Dipakai: if (!(await konfirmasi.tanya('Hapus data ini?'))) return
export const useConfirmStore = defineStore('confirm', () => {
  const terbuka = ref(false)
  const pesan = ref('')
  let selesai = null

  function tanya(teks) {
    pesan.value = teks
    terbuka.value = true
    return new Promise((resolve) => {
      selesai = resolve
    })
  }

  function jawab(nilai) {
    terbuka.value = false
    selesai?.(nilai)
    selesai = null
  }

  return { terbuka, pesan, tanya, jawab }
})
