import { defaultPlants } from '../data/defaultPlants'

const STORAGE_KEY = 'plants-field:data'

function readRaw() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch (err) {
    console.error('Gagal membaca data dari Local Storage:', err)
    return null
  }
}

function writeRaw(plants) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plants))
  } catch (err) {
    console.error('Gagal menyimpan data ke Local Storage:', err)
  }
}

/** Pastikan data awal (5 tanaman default) tersedia saat pertama kali dibuka. */
export function ensureSeeded() {
  const existing = readRaw()
  if (existing === null) {
    writeRaw(defaultPlants)
    return defaultPlants
  }
  return existing
}

export function getPlants() {
  const data = readRaw()
  if (data === null) {
    return ensureSeeded()
  }
  return data
}

export function getPlantById(id) {
  return getPlants().find((p) => String(p.id) === String(id)) || null
}

function generateId(existing) {
  const maxId = existing.reduce((max, p) => {
    const n = parseInt(p.id, 10)
    return Number.isFinite(n) && n > max ? n : max
  }, 0)
  return String(maxId + 1)
}

export function addPlant(plant) {
  const plants = getPlants()
  const newPlant = {
    ...plant,
    id: generateId(plants),
    tanggalDibuat: new Date().toISOString(),
  }
  const updated = [...plants, newPlant]
  writeRaw(updated)
  return newPlant
}

export function updatePlant(id, updates) {
  const plants = getPlants()
  const updated = plants.map((p) => (String(p.id) === String(id) ? { ...p, ...updates, id: p.id } : p))
  writeRaw(updated)
  return updated.find((p) => String(p.id) === String(id))
}

export function deletePlant(id) {
  const plants = getPlants()
  const updated = plants.filter((p) => String(p.id) !== String(id))
  writeRaw(updated)
  return updated
}

export function getStats() {
  const plants = getPlants()
  const sorted = [...plants].sort(
    (a, b) => new Date(b.tanggalDibuat) - new Date(a.tanggalDibuat)
  )
  return {
    total: plants.length,
    totalQR: plants.length,
    terbaru: sorted[0] || null,
  }
}
