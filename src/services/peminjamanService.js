import api from './api'

// params: { status, search, page, per_page }
export async function getPeminjaman(params = {}) {
  const { data } = await api.get('/peminjaman', { params })
  return data // { data: [...], links: {...}, meta: {...} }
}
