# Vegesiantar

Situs React untuk Vegesiantar: prasmanan vegetarian, katering acara, dan daftar
menu favorit. Halaman dibuat dengan tata letak sederhana, kontras yang jelas,
dan ukuran teks yang nyaman dibaca lintas usia.

## Halaman yang tersedia

- `/` — halaman utama Vegesiantar.
- `/favoritesmenu` — daftar Menu Favorit dengan foto, judul, dan deskripsi setiap menu.

## Jalankan di komputer Anda

Gunakan Node.js LTS dan pnpm.

```bash
pnpm install
pnpm dev
```

Buka alamat yang ditampilkan Vite di browser. Untuk membuat berkas produksi:

```bash
pnpm build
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

### Foto dan teks Menu Favorit

Tambahkan satu foto asli untuk setiap baris favorit, misalnya:

```text
public/images/menu-favorit-01.jpg
public/images/menu-favorit-02.jpg
public/images/menu-favorit-03.jpg
public/images/menu-favorit-04.jpg
```

Di `siteContent.favorites`, ganti judul dan deskripsi sementara lalu isi setiap
`photo.src`. Contoh untuk baris pertama:

```ts
{
  id: 'favorite-01',
  title: 'Nama menu asli',
  description: 'Deskripsi singkat menu asli.',
  photo: {
    id: 'favorite-01',
    src: '/images/menu-favorit-01.jpg',
    alt: 'Deskripsi foto menu asli Vegesiantar',
    label: 'Foto menu favorit 01',
  },
}
```

Simpan foto di `public/images/`, lalu gunakan path yang dimulai dengan `/images/`.
Setelah diperbarui, cek langsung halaman `/favoritesmenu` di browser.

## Deploy ke Cloudflare Workers

Konfigurasi `wrangler.jsonc` sudah diarahkan ke aset statis hasil Vite (`dist/`)
dan mendukung SPA fallback. Setelah Anda login ke akun Cloudflare yang benar,
jalankan sendiri:

```bash
pnpm run deploy
```

Perintah tersebut melakukan build lalu mengunggah ke Cloudflare Workers. Codex
tidak menjalankan deploy ini agar Anda tetap mengontrol akun dan domain
`vegesiantar.com`.

## Yang perlu diperbarui nanti

- Foto asli restoran, prasmanan, katering, dan Menu Favorit.
- Judul serta deskripsi menu favorit yang masih sementara.
- Jam buka atau informasi layanan lain—setelah informasi tersebut dikonfirmasi.
