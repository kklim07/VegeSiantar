# Vegesiantar

Landing page React untuk Vegesiantar: prasmanan vegetarian, katering acara, dan
kemitraan usaha makanan vegetarian. Desain memakai tema teal, jade, krem, dan
merah bata yang dipilih untuk tetap nyaman dibaca oleh semua usia.

## Jalankan di komputer Anda

Gunakan Node.js LTS dan npm.

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite di browser. Untuk membuat berkas produksi:

```bash
npm run build
```

Hasilnya ada di folder `dist/`.

> Jika macOS menampilkan error code-signing untuk Rollup saat memakai Node bawaan
> aplikasi ChatGPT, gunakan Node.js LTS standar yang diinstal untuk development;
> Node bawaan aplikasi tersebut bukan runtime development yang direkomendasikan.

## Tambahkan foto asli Vegesiantar

Simpan foto original yang sudah Anda pilih di `public/images/`. Contoh nama yang
mudah dikelola:

```text
public/images/hero.jpg
public/images/prasmanan.jpg
public/images/katering.jpg
```

Kemudian buka `src/content/site.ts` dan isi properti `src` pada foto yang sesuai.
Pastikan teks `alt` tetap menggambarkan foto dengan benar.

```ts
{
  id: 'hero',
  src: '/images/hero.jpg',
  alt: 'Sajian prasmanan vegetarian Vegesiantar',
  label: 'Foto utama Vegesiantar',
}
```

Tanpa `src`, situs sengaja menampilkan slot foto yang rapi—tidak ada foto AI yang
diklaim sebagai foto restoran.

## Deploy ke Cloudflare Workers

Konfigurasi `wrangler.jsonc` sudah diarahkan ke aset statis hasil Vite (`dist/`)
dan mendukung SPA fallback. Setelah Anda login ke akun Cloudflare yang benar,
jalankan sendiri:

```bash
npm run deploy
```

Perintah tersebut melakukan build lalu mengunggah ke Cloudflare Workers. Codex
tidak menjalankan deploy ini agar Anda tetap mengontrol akun dan domain
`vegesiantar.com`.

## Yang perlu diperbarui nanti

- Foto asli restoran, prasmanan, dan katering.
- Nomor WhatsApp atau email bisnis jika Anda ingin tombol pesan langsung.
- Menu, harga, jam buka, atau area layanan—setelah informasi tersebut dikonfirmasi.
