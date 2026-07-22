# TerrasavrPlus → APK (Capacitor)

Folder ini sudah disusun siap pakai. Isi `www/` sudah berisi TerrasavrPlus
yang sudah dipatch (origin check + dataset.json).

## Tanpa PC (build lewat GitHub Actions, gratis)

Sudah disiapkan `.github/workflows/build-apk.yml` — begitu folder ini
di-push ke GitHub, GitHub otomatis build APK-nya di server mereka.
Kamu cuma perlu push dari HP pakai Termux.

### 1. Install Termux
Ambil dari F-Droid (bukan Play Store, versi Play Store sudah tidak dirawat):
https://f-droid.org/packages/com.termux/

### 2. Siapkan Termux
```bash
pkg update && pkg upgrade -y
pkg install git openssh unzip -y
termux-setup-storage
```

### 3. Salin & ekstrak project ini ke Termux
Taruh zip ini di folder Download HP, lalu:
```bash
cp /storage/emulated/0/Download/tsplus-capacitor-scaffold.zip ~/
cd ~
unzip tsplus-capacitor-scaffold.zip
cd tsplus-capacitor
```

### 4. Buat repo GitHub
Buat repo baru (boleh lewat app GitHub atau browser HP), kosongkan (jangan
centang "add README"). Catat URL-nya, misal:
`https://github.com/username/terrasavrplus-apk.git`

### 5. Buat Personal Access Token (dipakai sebagai "password" saat push)
Di GitHub (browser): Settings → Developer settings → Personal access tokens
→ Generate new token (classic) → centang scope `repo` → Generate → salin
tokennya (cuma muncul sekali).

### 6. Push dari Termux
```bash
git init
git add .
git commit -m "TerrasavrPlus APK wrapper"
git branch -M main
git remote add origin https://github.com/username/terrasavrplus-apk.git
git push -u origin main
```
Saat diminta username, isi username GitHub kamu. Saat diminta password,
tempel **token** dari langkah 5 (bukan password akun).

### 7. Tunggu build otomatis
Buka repo di GitHub (browser HP) → tab **Actions** → klik run yang lagi
jalan (nama "Build APK") → tunggu sampai centang hijau (biasanya 5-10
menit).

### 8. Unduh APK
Masih di halaman run yang sama, scroll ke bagian **Artifacts** → tap
`TerrasavrPlus-debug-apk` → otomatis terunduh sebagai zip → ekstrak →
dapat file `app-debug.apk`.

### 9. Install ke HP
Buka file `app-debug.apk` dari file manager → aktifkan "izinkan instal
dari sumber ini" kalau diminta → Install.

## Kalau ternyata kamu punya akses PC/laptop nanti
Lihat bagian di bawah — cara build manual lewat Android Studio.

## Langkah build manual (kalau ada PC)

```bash
cd tsplus-capacitor
npm install
npx cap add android
npx cap sync
npx cap open android
```
Lalu di Android Studio: **Build → Build Bundle(s)/APK(s) → Build APK(s)**.
APK ada di `android/app/build/outputs/apk/debug/app-debug.apk`.

## Catatan penting
- Tombol pilih file (Load character) otomatis pakai file picker asli Android.
- Iklan (AdSense) tidak akan muncul karena offline — itu wajar, bukan error.
- Update dataset item nanti: ganti `www/data/dataset.js` & `dataset.json`
  dengan versi baru, commit, push lagi — Actions otomatis build ulang.

