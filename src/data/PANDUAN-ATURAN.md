# Panduan Mengedit Aturan (knowledge-base.json)

Semua aturan rekoMPASI ada di `knowledge-base.json`. Program tidak perlu diubah
saat aturan berubah. Setelah mengedit, jalankan ulang aplikasi; bila ada kesalahan
penulisan, aplikasi (mode pengembangan) menampilkan pesan yang menyebut aturan
bermasalah, misalnya `K2: kategori "hewan" tidak dikenal`.

## Kategori bahan
`karbo`, `hewani`, `nabati`, `lemak`, `sayur`, `buah`, `larangan`.
Hanya nama-nama ini yang boleh dipakai di aturan.

## Jenis aturan

| Bagian | Fungsi | Isi penting |
|---|---|---|
| `aturanKelengkapan` (K1-K4) | Kartu centang kelengkapan gizi | `jikaAdaKategori`: terpenuhi bila ada minimal satu bahan dari salah satu kategori ini |
| `aturanKombinasi` (C1-C4) | Catatan kombinasi bahan | `jikaKategori` + `jumlahMinimal`: aktif bila jumlah bahan dari kategori-kategori itu mencapai batas. `status`: `good` atau `caution`. `{petunjukUsia}` di `teks` diganti petunjuk menurut usia |
| `aturanKeamanan` (S1) | Peringatan bahan berisiko | `peringatanKecualiUsia`: usia yang tidak diperingatkan. `peringatanSemuaUsiaUntukBahan`: bahan yang selalu diperingatkan di semua usia |
| `aturanRekomendasiResep` | Skor pencocokan resep | `bobotPerBahanCocok`, `bonusJikaProteinHewaniCocok`, `jumlahMaksimal`, `kataUmumDiabaikan`, `panjangKataMinimal` |

## Aturan penulisan JSON
- Teks memakai tanda kutip ganda `"..."`, dan tidak boleh ada koma setelah item terakhir.
- Tiap aturan punya `id` unik (K1, C2, S1, dan seterusnya).
- Usia yang dipakai (mengikuti pembagian Kemenkes): `6-8m`, `9-11m`, `12-23m`.
- Bila mengubah angka atau teks aturan yang bersumber dari pedoman, catat sumbernya di field `sumber`.
