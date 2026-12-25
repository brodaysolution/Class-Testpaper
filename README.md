# Class Testpaper

Laman statik untuk https://class.testpaper.com.my, dihoskan di GitHub Pages.

- `kelas.js`: semua data kelas (harga, tarikh, jadual, link, kod agent). Edit di sini.
- `index.html`: reka bentuk dan paparan
- `img/covers/`: poster kelas, dinamakan ikut kod produk
- `CNAME`: domain untuk GitHub Pages, jangan padam

Link terus ke tahap: `/#tahun-4`, `/#tahun-5`, `/#tahun-6`, `/#tingkatan-1`, `/#tingkatan-2`, `/#tingkatan-3`

## Agent

Link agent: `https://class.testpaper.com.my/?code=KODAGENT`, atau terus ke tahap: `/?code=KODAGENT#tahun-6` (kod mesti sebelum `#`).
Kod dilekat pada semua link kedai (tanpa kod: `DIGI002`) dan diingat untuk lawatan seterusnya. Soalan kelas dan pendaftaran di WhatsApp pergi ke nombor agent. Hal teknikal, kod yang tiada dalam senarai dan pelanggan tanpa kod pergi ke Cikgu Amirul (`WA` dalam `kelas.js`).
Tambah atau ubah agent dalam `event/megadeals-2026/agents.js` di repo Kompas-Testpaper. Go menyalinnya setiap 4 jam dan laman ini membaca salinan Go.

## Poster

Setiap kelas perlu dua fail: `img/covers/KOD.webp` (500x696, dibuka bila ditekan) dan `img/covers/kecil/KOD.webp` (360x501, untuk kad).
