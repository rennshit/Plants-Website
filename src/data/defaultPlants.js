// Data awal (default) yang otomatis tersedia saat website pertama kali dibuka.
// Gambar menggunakan placeholder gradient bawaan (lihat components/PlantImage.jsx)
// sehingga tidak bergantung pada aset eksternal.

const now = new Date().toISOString()

export const defaultPlants = [
  {
    id: '1',
    nama: 'Kumis Kucing',
    namaLatin: 'Orthosiphon aristatus',
    kategori: 'Tanaman Obat',
    deskripsi:
      'Tanaman obat yang terkenal di Indonesia dan sering dimanfaatkan dalam pengobatan tradisional.',
    manfaat: [
      'Melancarkan saluran kemih',
      'Membantu kesehatan ginjal',
      'Antioksidan',
    ],
    habitat: 'Tumbuh subur di dataran rendah hingga menengah dengan cahaya matahari cukup.',
    perawatan: 'Siram secara teratur, tempatkan di area yang terkena sinar matahari langsung, dan pangkas daun tua secara berkala.',
    gambar: '',
    tanggalDibuat: now,
  },
  {
    id: '2',
    nama: 'Jeruk Bali',
    namaLatin: 'Citrus maxima',
    kategori: 'Tanaman Buah',
    deskripsi: 'Tanaman buah berukuran besar dengan kandungan vitamin C yang tinggi.',
    manfaat: [
      'Menjaga daya tahan tubuh',
      'Kaya vitamin C',
      'Baik untuk kesehatan kulit',
    ],
    habitat: 'Cocok ditanam di dataran rendah tropis dengan curah hujan cukup sepanjang tahun.',
    perawatan: 'Butuh penyiraman rutin, pemupukan berkala, dan pemangkasan cabang agar buah tumbuh optimal.',
    gambar: '',
    tanggalDibuat: now,
  },
  {
    id: '3',
    nama: 'Rambutan',
    namaLatin: 'Nephelium lappaceum',
    kategori: 'Tanaman Buah',
    deskripsi: 'Tanaman buah tropis dengan rasa manis dan kaya nutrisi.',
    manfaat: ['Sumber vitamin C', 'Menambah energi', 'Kaya antioksidan'],
    habitat: 'Tumbuh baik di iklim tropis lembap dengan tanah subur dan drainase baik.',
    perawatan: 'Siram rutin terutama saat musim kemarau, beri pupuk organik setiap beberapa bulan.',
    gambar: '',
    tanggalDibuat: now,
  },
  {
    id: '4',
    nama: 'Bluntas',
    namaLatin: 'Pluchea indica',
    kategori: 'Tanaman Obat',
    deskripsi: 'Tanaman perdu yang sering dimanfaatkan sebagai tanaman obat.',
    manfaat: ['Mengurangi bau badan', 'Antibakteri', 'Membantu kesehatan pencernaan'],
    habitat: 'Mudah tumbuh di pekarangan rumah maupun lahan terbuka dengan sinar matahari cukup.',
    perawatan: 'Perawatan minim, cukup disiram teratur dan dipangkas agar tidak tumbuh liar.',
    gambar: '',
    tanggalDibuat: now,
  },
  {
    id: '5',
    nama: 'Lidah Mertua',
    namaLatin: 'Dracaena trifasciata',
    kategori: 'Tanaman Hias',
    deskripsi: 'Tanaman hias yang mampu membantu menyaring polutan udara di dalam ruangan.',
    manfaat: ['Membersihkan udara', 'Tanaman hias', 'Mudah dirawat'],
    habitat: 'Dapat tumbuh baik di dalam maupun luar ruangan dengan cahaya rendah hingga sedang.',
    perawatan: 'Siram secukupnya setiap 2-3 minggu, hindari penyiraman berlebihan agar akar tidak busuk.',
    gambar: '',
    tanggalDibuat: now,
  },
]
