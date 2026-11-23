# Laporan Praktikum Pemrograman Web: Backend REST API MVC NestJS dan Integrasi Frontend

Proyek ini merupakan implementasi backend REST API berbasis arsitektur Model View Controller menggunakan framework NestJS yang diintegrasikan dengan frontend React bertema katalog streaming film MovieWeb.

---

## 1. Penentuan Data Utama dan Entitas

Data utama yang dikelola oleh backend adalah entitas Film dengan enam atribut bertipe data variatif sebagai berikut:

- id bertipe number sebagai penanda unik film
- judul bertipe string untuk nama karya film
- sutradara bertipe string untuk nama sutradara pembuat film
- tahun bertipe number integer untuk tahun rilis film
- genre bertipe string untuk kategori film
- rating bertipe number float untuk skor penilaian skala nol sampai sepuluh

Struktur entitas ini didefinisikan pada file katalog film backend src film entities film entity.

---

## 2. Implementasi Service dan Operasi CRUD

Operasi CRUD lengkap disimpan sementara pada array di dalam memori pada file katalog film backend src film film service:

- Operasi create bertugas menambahkan film baru ke dalam array dan memberikan id otomatis
- Operasi findAll bertugas mengembalikan seluruh daftar film yang tersimpan
- Operasi findOne bertugas mencari satu film berdasarkan id
- Operasi update bertugas memperbarui sebagian data pada film yang dipilih
- Operasi remove bertugas menghapus film dari array berdasarkan id

---

## 3. Implementasi Controller dan Dependency Injection

Controller pada file katalog film backend src film film controller menangani seluruh HTTP method yang sesuai:

- Method GET film untuk mengambil seluruh data film
- Method GET film dengan parameter id untuk mengambil data film spesifik
- Method POST film untuk menerima request body dan membuat data baru
- Method PATCH film dengan parameter id untuk memperbarui data film spesifik
- Method DELETE film dengan parameter id untuk menghapus data film spesifik

Setiap endpoint memanggil FilmService melalui Dependency Injection pada constructor dan tidak membuat instance service sendiri.

---

## 4. DTO dan Validasi dengan Class Validator

Validasi input dikelola menggunakan library class validator dan diaktifkan secara global melalui ValidationPipe pada main.

Aturan validasi yang diterapkan pada CreateFilmDto:

- Judul harus berupa teks dan minimal dua karakter serta tidak boleh kosong
- Sutradara harus berupa teks dan tidak boleh kosong
- Tahun rilis harus berupa bilangan bulat dengan batas minimal tahun 1888 dan maksimal tahun 2030
- Genre harus berupa salah satu pilihan kategori yang sudah ditentukan yaitu Drama, Action, Comedy, Horror, Sci Fi, Romance, Animation, Crime
- Rating harus berupa angka desimal dengan batas minimal nol dan maksimal sepuluh

DTO update mewarisi seluruh aturan validasi tersebut menggunakan PartialType sehingga field menjadi opsional saat operasi pembaruan data. ValidationPipe global diaktifkan dengan pengaturan whitelist dan transform.

---

## 5. Penanganan Error Exception NestJS

Dua skenario error bawaan NestJS diterapkan pada service:

- Skenario pertama adalah ConflictException status 409 yang dilempar saat judul film yang ditambahkan sudah pernah terdaftar di dalam sistem
- Skenario kedua adalah NotFoundException status 404 yang dilempar saat mencari, mengubah, atau menghapus film dengan id yang tidak ada pada memori backend

---

## 6. Pengujian Endpoint dengan REST Client

Pengujian seluruh endpoint dilakukan menggunakan file api test http pada katalog film backend.

### A. Method GET

Pengujian GET All Film status 200 OK:

Request:
![Request GET All](docs/screenshots/req_res/req_get.png)

Response:
![Response GET All](docs/screenshots/req_res/res_get.png)

Pengujian GET One Film by ID status 200 OK:

Request:
![Request GET By ID](docs/screenshots/req_res/req_get_1.png)

Response:
![Response GET By ID](docs/screenshots/req_res/res_get_1.png)

Pengujian GET One Film saat ID tidak ditemukan status 404 NotFoundException:

Request:
![Request GET Fail](docs/screenshots/req_res/req_get_fail.png)

Response:
![Response GET Fail](docs/screenshots/req_res/res_get_fail.png)

---

### B. Method POST

Pengujian POST Create Film berhasil status 201 Created:

Request:
![Request POST](docs/screenshots/req_res/req_post.png)

Response:
![Response POST](docs/screenshots/req_res/res_post.png)

Pengujian POST Create Film saat judul duplikat status 409 ConflictException:

Request:
![Request POST Duplikat](docs/screenshots/req_res/req_post_duplikat.png)

Response:
![Response POST Duplikat](docs/screenshots/req_res/res_post_duplikat.png)

Pengujian POST Create Film saat data tidak valid status 400 Bad Request dari ValidationPipe:

Request:
![Request POST Bad Request](docs/screenshots/req_res/req_post_badreq.png)

Response:
![Response POST Bad Request](docs/screenshots/req_res/res_post_badreq.png)

---

### C. Method PATCH

Pengujian PATCH Update Film berhasil status 200 OK:

Request:
![Request PATCH](docs/screenshots/req_res/req_patch.png)

Response:
![Response PATCH](docs/screenshots/req_res/res_patch.png)

---

### D. Method DELETE

Pengujian DELETE Film berhasil status 200 OK:

Request:
![Request DELETE](docs/screenshots/req_res/req_delete.png)

Response:
![Response DELETE](docs/screenshots/req_res/res_delete.png)

Pengujian DELETE Film saat ID tidak ditemukan status 404 NotFoundException:

Request:
![Request DELETE Not Found](docs/screenshots/req_res/req_delete_notfound.png)

Response:
![Response DELETE Not Found](docs/screenshots/req_res/res_delete_notfound.png)

---

## 7. Integrasi Frontend dan Alur Penuh

Backend NestJS disambungkan ke frontend React MovieWeb dan berhasil menjalankan tiga alur operasi penuh:

Alur pertama adalah menambah data baru melalui formulir:

Form input tambah film:
![Input Form Tambah Data](docs/screenshots/page/input_post.png)

Hasil film baru muncul di katalog:
![Hasil Tambah Data](docs/screenshots/page/result_post.png)

Alur kedua adalah mengubah data film yang sudah ada:

Form input ubah film pada mode edit:
![Input Form Edit Data](docs/screenshots/page/input_patch.png)

Alur ketiga adalah menghapus film dari katalog:

Bukti konfirmasi dan keberhasilan hapus film:
![Bukti Hapus Data Berhasil](docs/screenshots/page/delete_sucess.png)
