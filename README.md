# Implementasi REST API + PostgreSQL + ORM (Prisma)

Proyek ini merupakan lanjutan pengembangan aplikasi katalog film MovieWeb (`katalog-film-backend` berbasis NestJS dan `katalog-film-frontend` berbasis React). Pada tahap ini, backend REST API dihubungkan ke basis data PostgreSQL menggunakan Prisma ORM sehingga seluruh data film tersimpan secara permanen).

---

## 1. Persiapan Server PostgreSQL Lokal dan Basis Data

Server PostgreSQL lokal disiapkan dan dibuat basis data bernama `film` sebagai tempat penyimpanan permanen data katalog film.

![Database PostgreSQL](docs/screenshots/langkah/db_postgresql.png)

---

## 2. Instalasi dan Inisiasi Prisma ORM

Paket `prisma`, `@prisma/client`, serta adapter PostgreSQL (`@prisma/adapter-pg`, `pg`, `dotenv`) di-install di dalam folder `katalog-film-backend`, kemudian koneksi PostgreSQL dikonfigurasi melalui `DATABASE_URL` pada `.env` dan `prisma7.config.ts`.

1. Instalasi Prisma pada `katalog-film-backend`:

![Instalasi Prisma](docs/screenshots/langkah/install_prisma.png)

2. Inisiasi dan konfigurasi koneksi PostgreSQL:

![Inisiasi Prisma dengan PostgreSQL](docs/screenshots/langkah/inisiasi_prisma_dg_postgresql.png)

---

## 3. Perancangan Model Prisma (`schema.prisma`)

Model utama `Film` dirancang pada `katalog-film-backend/prisma/schema.prisma` sesuai entitas pada aplikasi:

- `id` (`Int`, primary key auto-increment)
- `judul` (`String`, unik untuk mencegah duplikasi judul)
- `sutradara` (`String`)
- `tahun` (`Int`)
- `genre` (`String`)
- `rating` (`Float`)
- `createdAt` & `updatedAt` (`DateTime`)

![Model Prisma Film](docs/screenshots/langkah/model_prisma.png)

---

## 4. Migrasi Awal ke PostgreSQL

Migrasi awal dijalankan dengan perintah `npx prisma migrate dev --name init` di dalam `katalog-film-backend` sehingga tabel `Film` terbentuk di basis data PostgreSQL dan Prisma Client ter-generate.

![Migrasi dan Pembuatan Tabel](docs/screenshots/langkah/migrasi_buat_tabel.png)

---

## 5. Implementasi `PrismaService` dan Integrasi ke `FilmService`

- `PrismaService` & `PrismaModule` (`src/prisma/prisma.service.ts` dan `src/prisma/prisma.module.ts`): `PrismaService` meng-extend `PrismaClient` (menggunakan `PrismaPg` adapter) serta mengimplementasikan `OnModuleInit` (`$connect()`) dan `OnModuleDestroy` (`$disconnect()`).
- `FilmService` (`src/film/film.service.ts`): Meng-inject `PrismaService` dan mengganti array in-memory dengan query Prisma (`create`, `findMany`, `findUnique`, `update`, `delete`) secara `async` tanpa mengubah kode pada `FilmController`. Penanganan error `ConflictException` (judul duplikat) dan `NotFoundException` (ID tidak ditemukan) tetap dipertahankan.

---

## 6. Pengujian CRUD dan Persistensi Data

Operasi CRUD dasar (`POST`, `GET`, `PATCH`, `DELETE`) diuji menggunakan REST API, kemudian server dihentikan dan dijalankan ulang untuk memastikan data tetap tersimpan di PostgreSQL.

1. Pengujian endpoint CRUD (`POST`, `GET`, `PATCH`, `DELETE`):

![Pengujian API CRUD](docs/screenshots/langkah/test_api.png)

2. Verifikasi `GET /film` setelah server di-restart (data tetap tersimpan permanen):

![Pengujian Persistensi GET Setelah Restart](docs/screenshots/langkah/test_get_tersimpan.png)

---

## 7. Endpoint Query Lanjutan (`GET /film/stats`)

Ditambahkan endpoint `GET /film/stats` yang memanfaatkan query lanjutan Prisma (`count`, `aggregate`, dan `groupBy`) untuk menampilkan total film, rata-rata rating, rating tertinggi/terendah, serta jumlah film per genre.

![Endpoint Tambahan Statistik Film](docs/screenshots/langkah/endpoint_tambahan.png)

---

## 8. Tampilan Antarmuka Frontend (Desktop & Mobile)

Backend yang telah terhubung ke PostgreSQL diintegrasikan dengan frontend React (`katalog-film-frontend`).

1. Tampilan Desktop:

![Tampilan Halaman Desktop](docs/screenshots/page/page_dekstop.png)

2. Tampilan Mobile:

![Tampilan Halaman Mobile](docs/screenshots/page/page_mobile.png)
