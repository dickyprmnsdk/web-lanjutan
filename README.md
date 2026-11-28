# API Laravel — Web Admin & REST API Mobile

Aplikasi **Laravel 13** yang menyediakan dua hal sekaligus:

1. **Web admin** (Inertia + React) untuk mengelola **User** dan **Produk**.
2. **REST API** berbasis token **Laravel Sanctum** untuk aplikasi mobile (register, login, profil, dashboard, logout).

---

## Daftar Isi

- [Fitur](#-fitur)
- [Teknologi](#-teknologi)
- [Kebutuhan Sistem](#-kebutuhan-sistem)
- [Instalasi di Lokal](#-instalasi-di-lokal)
- [Menjalankan Aplikasi](#-menjalankan-aplikasi)
- [Akun Default](#-akun-default)
- [Dokumentasi API](#-dokumentasi-api)
- [Testing & Kualitas Kode](#-testing--kualitas-kode)
- [Struktur Folder](#-struktur-folder)
- [Troubleshooting](#-troubleshooting)

---

## fitur

**Web Admin**
- Autentikasi lengkap (login, register, lupa password, verifikasi email, 2FA) via Laravel Fortify
- CRUD **User** dengan role `admin`, `manager`, `user`
- CRUD **Produk** (SKU, nama, kategori, harga, stok, deskripsi)
- Pengaturan profil, keamanan, dan tampilan (light/dark mode)

**REST API Mobile**
- Register & login dengan token Sanctum
- Ambil data user yang sedang login
- Statistik dashboard
- Logout (hapus token aktif)
- Rate limit 5 request/menit untuk register & login

---

## 🛠 Teknologi

| Bagian    | Teknologi                                                    |
| --------- | ------------------------------------------------------------ |
| Backend   | PHP 8.3+, Laravel 13, Fortify, Sanctum, Wayfinder            |
| Frontend  | React 19, Inertia.js v3, TypeScript, Tailwind CSS v4, shadcn/ui |
| Build     | Vite (Vite+)                                                 |
| Database  | SQLite (default) — bisa diganti MySQL/MariaDB                |
| Testing   | Pest 5, Larastan (PHPStan), Laravel Pint                     |

---

## Kebutuhan Sistem

Pastikan sudah terpasang:

- **PHP** `>= 8.3` dengan ekstensi: `pdo_sqlite` (atau `pdo_mysql`), `mbstring`, `openssl`, `fileinfo`, `curl`, `xml`
- **Composer** `>= 2.x`
- **Node.js** `>= 20` dan **npm**
- **Git**
- (Opsional) **MySQL / MariaDB** jika tidak memakai SQLite

> 💡 Pengguna Windows bisa memakai [Laragon](https://laragon.org/) atau [Laravel Herd](https://herd.laravel.com/) agar PHP, Composer, dan MySQL langsung tersedia.

Cek versi:

```bash
php -v
composer -V
node -v
npm -v
```

---

## Instalasi di Lokal

### 1. Clone repository

```bash
git clone https://github.com/dickyprmnsdk/web-lanjutan.git
cd web-lanjutan
```

### 2. Install dependency PHP

```bash
composer install
```

### 3. Salin file environment & generate key

**Linux / macOS / Git Bash**

```bash
cp .env.example .env
php artisan key:generate
```

**Windows (PowerShell / CMD)**

```powershell
copy .env.example .env
php artisan key:generate
```

### 4. Siapkan database

#### Opsi A — SQLite (default, paling mudah)

Buat file database kosong:

```bash
# Linux / macOS / Git Bash
touch database/database.sqlite
```

```powershell
# Windows PowerShell
New-Item database/database.sqlite
```

Tidak perlu mengubah `.env`, karena `DB_CONNECTION=sqlite` sudah menjadi default.

#### Opsi B — MySQL / MariaDB

Buat database baru (misal `api_laravel`), lalu ubah bagian berikut di `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=api_laravel
DB_USERNAME=root
DB_PASSWORD=
```

### 5. Jalankan migrasi & seeder

```bash
php artisan migrate --seed
php artisan db:seed --class=ProductSeeder
```

- `--seed` membuat akun contoh (lihat [Akun Default](#-akun-default)).
- `ProductSeeder` mengisi 10 data produk contoh.

### 6. Install dependency frontend & build

```bash
npm install
npm run build
```

### Cara cepat (opsional)

Langkah 2 – 6 (kecuali seeder) bisa dijalankan sekaligus dengan:

```bash
composer run setup
```

> Pastikan file `database/database.sqlite` sudah dibuat (jika memakai SQLite) sebelum menjalankan perintah ini.

---

## ▶️ Menjalankan Aplikasi

### Mode development (disarankan)

```bash
composer run dev
```

Perintah ini menjalankan server Laravel, queue, log, dan Vite secara bersamaan.

### Atau jalankan manual di dua terminal

```bash
# Terminal 1 — server Laravel
php artisan serve

# Terminal 2 — Vite (hot reload frontend)
npm run dev
```

Buka di browser: **http://localhost:8000**

Base URL API: **http://localhost:8000/api**

---

## Akun Default

Setelah menjalankan `php artisan migrate --seed`:

| Email              | Password   | Role   |
| ------------------ | ---------- | ------ |
| `test@example.com` | `password` | `user` |

> Untuk membuat akun **admin**, ubah kolom `role` menjadi `admin` lewat database, atau melalui tinker:
>
> ```bash
> php artisan tinker --execute 'App\Models\User::where("email", "test@example.com")->update(["role" => "admin"]);'
> ```

---

## Dokumentasi API

Semua endpoint berada di prefix `/api`. Kirim header berikut di setiap request:

```http
Accept: application/json
Content-Type: application/json
```

Endpoint yang dilindungi butuh header token:

```http
Authorization: Bearer {token}
```

### Ringkasan Endpoint

| Method | Endpoint         | Auth | Keterangan                          |
| ------ | ---------------- | :--: | ----------------------------------- |
| POST   | `/api/register`  |  ❌  | Daftar user baru (maks 5x/menit)    |
| POST   | `/api/login`     |  ❌  | Login & dapatkan token (maks 5x/menit) |
| GET    | `/api/me`        |  ✅  | Data user yang sedang login         |
| GET    | `/api/dashboard` |  ✅  | Statistik dashboard                 |
| POST   | `/api/logout`    |  ✅  | Logout & hapus token aktif          |

### POST `/api/register`

**Body**

```json
{
  "name": "Budi",
  "email": "budi@example.com",
  "password": "rahasia123",
  "password_confirmation": "rahasia123",
  "device_name": "android"
}
```

`device_name` bersifat opsional (default: `mobile`).

**Response `201`**

```json
{
  "message": "Registrasi berhasil",
  "token": "1|xxxxxxxxxxxxxxxxxxxxxxxx",
  "user": {
    "id": 2,
    "name": "Budi",
    "email": "budi@example.com",
    "role": "user"
  }
}
```

### POST `/api/login`

**Body**

```json
{
  "email": "test@example.com",
  "password": "password",
  "device_name": "android"
}
```

**Response `200`**

```json
{
  "message": "Login berhasil",
  "token": "2|xxxxxxxxxxxxxxxxxxxxxxxx",
  "user": {
    "id": 1,
    "name": "Test User",
    "email": "test@example.com",
    "role": "user"
  }
}
```

**Response `422`** (email/password salah)

```json
{
  "message": "Email atau password salah.",
  "errors": {
    "email": ["Email atau password salah."]
  }
}
```

### GET `/api/me`

**Response `200`**

```json
{
  "data": {
    "id": 1,
    "name": "Test User",
    "email": "test@example.com",
    "role": "user"
  }
}
```

### GET `/api/dashboard`

**Response `200`**

```json
{
  "totalUser": 1,
  "totalRuangan": 15,
  "totalBooking": 42,
  "ruanganTersedia": 8
}
```

> ⚠️ Nilai `totalRuangan`, `totalBooking`, dan `ruanganTersedia` masih **placeholder** karena tabel ruangan/booking belum tersedia.

### POST `/api/logout`

**Response `200`**

```json
{
  "message": "Logout berhasil"
}
```

### Contoh dengan cURL

```bash
# Login
curl -X POST http://localhost:8000/api/login \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password"}'

# Ambil data user (ganti TOKEN dengan token dari login)
curl http://localhost:8000/api/me \
  -H "Accept: application/json" \
  -H "Authorization: Bearer TOKEN"
```

> 📱 **Testing dari emulator Android:** gunakan `http://10.0.2.2:8000/api` sebagai base URL. Untuk HP fisik di jaringan yang sama, jalankan `php artisan serve --host=0.0.0.0` lalu akses lewat IP komputer, misal `http://192.168.1.10:8000/api`.

---

## Testing & Kualitas Kode

```bash
# Jalankan semua test
php artisan test

# Jalankan test tertentu
php artisan test tests/Feature/MobileApiTest.php

# Format kode PHP (Pint)
composer run lint

# Analisis statis (PHPStan / Larastan)
composer run types:check

# Cek TypeScript
npm run types:check
```

---

## 📁 Struktur Folder

```
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Api/            # AuthController, DashboardController (REST API)
│   │   │   ├── Settings/       # Profil & keamanan
│   │   │   ├── ProductController.php
│   │   │   └── UserController.php
│   │   └── Resources/          # UserResource (format JSON)
│   └── Models/                 # User, Product
├── database/
│   ├── migrations/
│   └── seeders/                # DatabaseSeeder, ProductSeeder
├── resources/js/pages/         # Halaman React (Inertia)
│   ├── Products/
│   ├── Users/
│   ├── auth/
│   └── settings/
├── routes/
│   ├── api.php                 # Route REST API
│   ├── web.php                 # Route web admin
│   └── settings.php
└── tests/                      # Test Pest
```

---

## Troubleshooting

| Masalah | Solusi |
| ------- | ------ |
| `Unable to locate file in Vite manifest` | Jalankan `npm run build` atau `npm run dev` |
| `No application encryption key has been specified` | Jalankan `php artisan key:generate` |
| `Database file at path [...] does not exist` | Buat file `database/database.sqlite` lalu jalankan `php artisan migrate` |
| `could not find driver` | Aktifkan ekstensi `pdo_sqlite` / `pdo_mysql` di `php.ini` |
| API mengembalikan HTML, bukan JSON | Tambahkan header `Accept: application/json` |
| `429 Too Many Requests` saat login | Rate limit tercapai, tunggu 1 menit |
| Perubahan config tidak terbaca | Jalankan `php artisan optimize:clear` |

---

