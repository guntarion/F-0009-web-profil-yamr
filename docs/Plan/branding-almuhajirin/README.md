# Branding & Marketing Plan — Muha & Irin (Kenali Kami)

Status: **Draft v1 — sudah sebagian diimplementasi** (lihat checklist di bagian bawah)

## 1. Latar Belakang

Yayasan Al Muhajirin Rewwin punya 12 unit (masjid, KBTK, TPQ, remas, LAZ, dst) yang masing-masing
punya halaman sendiri di `src/app/units/*`. Tidak ada kanal yang secara khusus memperkenalkan
Yayasan/gerakan Al Muhajirin secara keseluruhan ke publik — tiap unit "berbicara" sendiri-sendiri.

Unit PAUD/KBTK Al Muhajirin Rewwin sudah mulai menerbitkan majalah anak berseri berjudul
**"Muha & Irin"** (dua karakter maskot 3D — anak laki-laki & perempuan) dalam format
"reporter cilik" yang meliput kegiatan di lingkungan Yayasan:

- **Edisi 01 — "Meliput Keceriaan Qurban di Masjid Al Muhajirin Rewwin"** (Idul Adha 1447H/Juni 2026)
- **Edisi 02 — "Anak-anak Al Muhajirin Hebat dan Pemberani"** (kegiatan berkemah anak PAUD/KBTK)

Menariknya, karakter ini juga sudah "meloncat" ke konten unit lain di luar KBTK — muncul solo
sebagai mascot poster promosi **"Khitan Ceria 2026"** milik LAZ Muhajirin Rewwin. Ini adalah sinyal
kuat bahwa Muha & Irin punya potensi jadi **wajah bersama (shared brand identity)** untuk seluruh
Yayasan, bukan cuma milik satu unit.

Halaman `/kenali-kami` dibuat untuk menjadi kanal marketing lintas-unit tersebut, dengan Muha & Irin
sebagai pusat cerita.

### 1.1 Siapa audiensnya (koreksi penting)

Audiens `/kenali-kami` adalah **eksternal** — jamaah, orang tua murid KBTK/PAUD, orang tua santri TPQ,
pelanggan Daycare, dan masyarakat umum — **bukan** internal pengurus/kepala unit Yayasan. Nama halaman
"kenali-kami" sendiri mencerminkan ini: tempat pihak luar mengenal Yayasan lewat Muha & Irin, sebelum
(kalau perlu) menghubungi unit yang relevan langsung.

Ini mengubah beberapa keputusan desain awal — lihat catatan revisi di §3.5.



## 2. Analisis Karakter

### Muha (laki-laki)
| Aspek | Detail |
|---|---|
| Peran | Reporter foto cilik / "Press Club" — selalu membawa kamera profesional |
| Ciri khas visual | Peci/topi, kamera DSLR tergantung di leher, name-tag "Muha – Reporter", outfit menyesuaikan tema liputan (kaos kotak-kotak santai, gamis+peci untuk suasana islami, seragam pramuka coklat untuk kemah) |
| Kepribadian | Ceria, aktif, penuh rasa ingin tahu, senang mengabadikan momen |
| Tagline peran | "Yang motret & dokumentasi kegiatan" |

### Irin (perempuan)
| Aspek | Detail |
|---|---|
| Peran | Reporter tulis cilik — mencatat cerita di buku "Warta Anak" |
| Ciri khas visual | Hijab (warna menyesuaikan tema: coklat/pink/motif bunga), notes "Warta Anak" + pensil selalu di tangan, name-tag "Irin – Reporter" |
| Kepribadian | Teliti, lembut, suka bercerita & mendengarkan |
| Tagline peran | "Yang nulis & menceritakan kegiatan" |

### Kenapa duo ini efektif secara marketing
1. **Netral lintas-unit** — karena perannya adalah "meliput", bukan "mewakili" satu unit, Muha & Irin
   bisa hadir di kegiatan unit mana pun tanpa terasa aneh atau bias ke satu unit.
2. **Menyasar hati orang tua & anak** — visual ramah-anak membangun kedekatan emosional dengan
   target utama (orang tua murid PAUD/KBTK/TPQ), sekaligus tetap hangat untuk jamaah umum.
3. **Wajah yang sama, cerita yang beda-beda** — dua karakter yang sama berulang di berbagai konten
   membangun *recognition* — begitu orang melihat Muha & Irin, langsung tahu "ini konten Al Muhajirin".
4. **Sudah terbukti lintas unit secara organik** — dipakai KBTK (penerbit), untuk meliput Masjid
   (edisi 01), dan dipinjam LAZ untuk poster promosi (Khitan Ceria). Tinggal diformalkan & diperluas.
5. **Fleksibel bentuk kontennya** — bisa jadi majalah bernomor edisi, poster promosi program, halaman
   mewarnai (sudah ada di "Halaman Bonus" tiap majalah), dan ke depan bisa jadi stiker/konten media
   sosial.

## 3. Rekomendasi Strategi

### 3.1 Character bible ringan (dipakai tim konten unit)
Supaya konsisten setiap kali unit lain ingin memakai Muha & Irin di materi mereka:
- Nama, peran, dan kepribadian tetap seperti di atas — jangan diubah-ubah antar unit.
- Outfit boleh menyesuaikan tema kegiatan, tapi atribut wajib tetap ada: kamera (Muha) & notes
  "Warta Anak" (Irin), serta name-tag "Reporter".
- Nomor edisi berjalan berurutan lintas unit (01, 02, 03, ...) — bukan restart per unit — supaya
  terasa satu seri berkelanjutan milik Yayasan.

### 3.2 `/kenali-kami` sebagai *hub arsip*, bukan halaman statis
Alih-alih halaman "profil karakter" yang diam, jadikan `/kenali-kami` sebagai arsip edisi yang terus
bertambah. Setiap unit yang ingin "diliput" cukup menambah satu entri edisi baru — tidak perlu desain
ulang halaman. (Sudah diimplementasikan sebagai array data di kode, lihat §5.)

### 3.3 Cross-link ke halaman unit terkait
Setiap edisi majalah menyebutkan unit yang diliput (edisi 01 → Masjid, edisi 02 → KBTK). Kartu edisi
di `/kenali-kami` diberi tautan ke halaman unit terkait (`/units/masjid`, `/units/kbtk`, dst) supaya
traffic dari konten maskot ini benar-benar mengalir ke unit — menutup tujuan awal "marketing channel
bagi unit-unit".

Karena audiensnya eksternal (§1.1), tautan ini juga yang menggantikan kebutuhan "contact us" di
`/kenali-kami` itu sendiri: pengunjung yang tertarik pada satu unit diarahkan ke halaman unit tersebut,
yang memang sudah punya kanal kontak/WhatsApp sendiri (mis. halaman Masjid & KBTK). Tidak perlu
duplikasi kontak di halaman ini.

### 3.4 Ukuran keberhasilan (metrics)
- **Jumlah kunjungan** `/kenali-kami` — mengukur seberapa besar reach kanal ini secara keseluruhan.
- **Jumlah unduhan per edisi** — sinyal topik/unit mana yang paling diminati publik (mis. apakah
  konten Qurban lebih laku dari konten kemah anak), untuk membantu memutuskan unit mana yang
  diprioritaskan diliput berikutnya.
- Kedua metrik ini dibuat terbuka (lihat §3.6) supaya panitia/unit bisa memantau sendiri tanpa minta
  akses ke admin/database.

### 3.5 Revisi: "Contact Us" dihapus — salah asumsi audiens

Versi awal plan ini pernah merekomendasikan CTA "Ajukan kegiatan unit Anda untuk diliput Muha & Irin"
dengan tombol WhatsApp ke redaksi. **Ini keliru** — CTA tersebut ditujukan untuk pengurus/kepala unit
lain (audiens internal), padahal audiens `/kenali-kami` adalah eksternal: jamaah, orang tua murid
KBTK/PAUD, orang tua santri TPQ, pelanggan Daycare, dst (lihat §1.1). Bagi pengunjung eksternal, ajakan
"unit Anda ingin diliput?" tidak relevan sama sekali — mereka bukan mewakili unit mana pun.

**Section ini sudah dihapus dari halaman.** Kebutuhan kontak dari sisi eksternal sudah tertangani lewat
tautan cross-link ke halaman unit terkait (§3.3) — pengunjung yang penasaran soal KBTK, misalnya,
diarahkan ke `/units/kbtk` yang memang sudah punya kanal WhatsApp/kontak sendiri untuk pertanyaan
seputar unit tersebut (pendaftaran, jadwal, dll).

Jika ke depan tetap dibutuhkan CTA kontak di `/kenali-kami` sendiri, bentuknya sebaiknya
**dari sudut pandang eksternal**, misalnya "Bingung unit mana yang sesuai kebutuhan Anda? Tanya dulu di
sini" yang mengarahkan ke unit yang tepat — bukan ajakan bagi unit untuk menghubungi redaksi. Ide ini
belum diimplementasikan (lihat §4 Roadmap) karena belum diminta secara eksplisit.

### 3.6 Tracking tanpa login
Sesuai permintaan: unduhan & kunjungan dilacak tanpa mewajibkan pengunjung login, dan hasilnya bisa
dilihat lewat halaman tersembunyi (`/kenali-kami/stats`) yang tidak dicantumkan di menu navigasi mana
pun — cukup diketahui/dibagikan langsung URL-nya ke pihak yang perlu (misal panitia redaksi).

Desain teknis: satu tabel counter generik (`kenali_kami_metrics`) berisi pasangan `key` → `count`,
di-increment atomik lewat Prisma `upsert`. Key dibatasi ke allowlist tetap di server (bukan sembarang
string dari client) supaya endpoint publik tidak bisa disalahgunakan untuk menulis key baru
sembarangan ke database.

- View halaman: increment saat halaman `/kenali-kami` dibuka (client memanggil endpoint tracking saat
  mount).
- Unduhan: tombol unduh mengarah ke route `/api/kenali-kami/download/[slug]` yang meng-increment
  counter lalu redirect ke file PDF statis di `/majalah/*.pdf`. Ini memastikan hitungan unduhan
  benar-benar mencerminkan klik unduh (bukan sekadar hover/lihat halaman).

## 4. Roadmap (belum diimplementasikan — untuk didiskusikan lebih lanjut)

- CTA "unit mana yang cocok untuk Anda?" bagi pengunjung eksternal yang bingung mau menghubungi unit
  yang mana — lihat penutup §3.5. Berbeda dari CTA lama yang sudah dihapus (itu ditujukan ke unit,
  bukan ke pengunjung eksternal).
- Kanal untuk *pengurus/unit internal* mengajukan kegiatannya diliput Muha & Irin — jika suatu saat
  dibutuhkan, ini sebaiknya jadi kanal terpisah (mis. lewat rapat koordinasi unit atau halaman admin),
  bukan dicampur ke halaman publik `/kenali-kami` yang audiensnya eksternal.
- Newsletter/notifikasi edisi baru tanpa perlu akun (mis. berlangganan via WhatsApp broadcast list).
- Merchandise ringan (stiker, wallpaper HP) memakai karakter Muha & Irin.
- Polling publik "unit mana yang ingin diliput berikutnya" di halaman `/kenali-kami`.
- Statistik lebih detail (tren per minggu/bulan) — saat ini baru total kumulatif.
- Proteksi anti-spam lebih ketat pada endpoint tracking (mis. rate limit per-IP) bila trafik naik
  signifikan — untuk saat ini cukup allowlist key di server karena skala pengunjung masih kecil.

## 5. Yang sudah diimplementasikan di sesi ini

- [x] Model Prisma `KenaliKamiMetric` (counter generik `key` → `count`) + migrasi.
- [x] File majalah dipindah ke `public/majalah/` supaya bisa diunduh langsung.
- [x] Cover & potret karakter di-crop dari PDF ke `public/images/kenali-kami/`.
- [x] Route `GET /api/kenali-kami/download/[slug]` — increment counter + redirect ke file PDF
      (slug divalidasi lewat allowlist tetap, bukan bebas).
- [x] Route `POST /api/kenali-kami/track-view` — increment counter kunjungan halaman (key tetap,
      tervalidasi juga).
- [x] Halaman `/kenali-kami` — perkenalan karakter Muha & Irin, arsip edisi (data-driven, tinggal
      tambah entri untuk edisi baru), tombol unduh per edisi, dan tautan ke halaman unit terkait tiap
      edisi. Section "Contact Us" yang sempat ditambahkan sudah **dihapus** — salah asumsi audiens,
      lihat §3.5.
- [x] Halaman tersembunyi `/kenali-kami/stats` (tanpa login, tidak ada di menu navigasi) — menampilkan
      jumlah kunjungan halaman & unduhan per edisi, query langsung ke Prisma (server component).
