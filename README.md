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

## Foto Vegesiantar

Foto yang Anda berikan sudah dioptimalkan sebagai WebP di
`public/images/menu/`, dari `image-0.webp` sampai `image-20.webp`.

- `image-0.webp`, `image-1.webp`, dan `image-2.webp` dipakai di halaman utama.
- Semua 21 foto tampil di `/favoritesmenu`.

Nama dan deskripsi Menu Favorit memang dikosongkan untuk saat ini. Ketika teksnya
sudah siap, isi `title` dan `description` pada entri terkait di
`siteContent.favorites` di `src/content/site.ts`. Setiap `photo.src` sudah mengarah
ke aset WebP yang sesuai. Pastikan teks `alt` tetap menggambarkan foto dengan benar.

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

- Nama dan deskripsi Menu Favorit saat sudah final.
- Jam buka atau informasi layanan lain—setelah informasi tersebut dikonfirmasi.
