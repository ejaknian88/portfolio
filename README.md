# EjakNian Portfolio

Landing page portfolio developer dengan tema dark glassmorphism dan aksen gradien ungu. Dibangun dengan HTML, CSS, dan JavaScript murni — tanpa framework, bisa langsung dibuka di browser.

## Fitur

- Loader animasi + efek partikel canvas
- Toggle bahasa Indonesia / English (i18n ringan via atribut `data-en` / `data-id`)
- Typing effect di hero, counter statistik animasi
- Section: Skills, Projects, Products (store), Testimonials (slider), Contact
- Modal order produk dengan konfirmasi via WhatsApp
- Scroll reveal animation, back-to-top, responsif (desktop/tablet/mobile)

## Menjalankan

Buka `index.html` di browser mana pun, atau jalankan server lokal:

```bash
# Python
python -m http.server 8000

# atau Node
npx serve .
```

## Struktur

```
web008/
├── index.html      # Struktur halaman
├── style.css       # Gaya & animasi
├── script.js       # Interaksi & logika
├── favicon.svg     # Ikon situs
├── assets/         # Thumbnail project (screenshot)
└── tools/          # Generator thumbnail (Node + Microlink API)
```

## Generator Thumbnail

Thumbnail project dibuat otomatis dari screenshot website:

```bash
node tools/gen-thumbs.js
```

Isi daftar website di `tools/projects.json` dengan format:

```json
[{ "name": "Nama Project", "url": "https://contoh.com" }]
```
