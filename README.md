# Mehmet Ensar Er — Kişisel Portfolyo

Saf HTML5, CSS3 ve Vanilla JavaScript ile geliştirilmiş, build gerektirmeyen ve GitHub Pages üzerinden doğrudan yayınlanabilen TR / EN kişisel portfolyo sitesi.

Tasarım sistemi, renk token'ları ve kısıtlar [DESIGN.md](./DESIGN.md) dosyasında tanımlanmıştır.

## Dosya Yapısı

```text
.
├── index.html      # Semantik HTML5, SEO/ARIA meta etiketleri, tema FOUC önleme
├── css/
│   └── styles.css  # Koyu/Açık tema değişkenleri, tipografi, responsive yerleşim, drawer
├── js/
│   ├── data.js     # Tüm TR/EN metinler, sosyal bağlantılar ve proje verileri
│   └── app.js      # Dil/tema geçişi, proje filtresi, detay paneli, e-posta kopyalama
├── DESIGN.md       # Tasarım kuralları ve anti-slop ilkeleri
└── README.md       # Yayınlama ve güncelleme rehberi
```

## Kişisel Bilgileri Güncelleme

`js/data.js` dosyasındaki `social` nesnesini düzenleyin:

```js
social: {
  github: "https://github.com/Mehmetensarer",
  linkedin: "https://www.linkedin.com/in/kullanici-adi/",
  instagram: "https://www.instagram.com/kullanici-adi/",
  email: "ad@ornek.com"
}
```

- Boş bırakılan (`""`) bağlantılar arayüzde gösterilmez; sahte link üretilmez.
- `email` alanı doldurulduğunda iletişim bölümünde doğrudan `mailto:` bağlantısı ve tek tıkla panoya kopyalama butonu otomatik olarak görünür.

## Yeni Proje Ekleme

`js/data.js` dosyasındaki `projects` dizisine aşağıdaki şablonu ekleyip alanları doldurun:

```js
{
  id: "proje-kisa-id",
  status: "active", // "active" (Aktif) veya "completed" (Tamamlandı)
  repoUrl: "https://github.com/Mehmetensarer/depo-adi",
  title: {
    tr: "Proje Adı (TR)",
    en: "Project Title (EN)"
  },
  context: {
    tr: "Kocaeli Üniversitesi / Kişisel Proje",
    en: "Kocaeli University / Personal Project"
  },
  date: {
    tr: "Ay Yıl",
    en: "Month Year"
  },
  summary: {
    tr: "Tek cümlelik özet.",
    en: "One-sentence summary."
  },
  problemApproach: {
    tr: "Problem ve yaklaşım açıklaması.",
    en: "Problem and approach description."
  },
  highlights: {
    tr: [
      { title: "Başlık", detail: "Teknik detay." }
    ],
    en: [
      { title: "Title", detail: "Technical detail." }
    ]
  },
  cardTags: ["Etiket 1", "Etiket 2", "Etiket 3", "Etiket 4", "Etiket 5"],
  tags: ["Etiket 1", "Etiket 2", "Etiket 3", "Etiket 4", "Etiket 5", "Etiket 6"]
}
```

## Yerelde Önizleme

`index.html` dosyasını doğrudan tarayıcıda açabilir veya yerel bir statik sunucu çalıştırabilirsiniz:

```bash
python -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresini açın.

## GitHub Pages'te Yayınlama

1. Bu klasörün içeriğini GitHub'da oluşturacağınız bir deponun (ör. `kullaniciadi.github.io` veya `portfolio`) kök dizinine yükleyin / push edin.
2. GitHub'da **Settings → Pages** bölümüne gidin.
3. **Build and deployment** altında **Source: Deploy from a branch** seçin.
4. **Branch** olarak `main` (veya `master`) ve klasör olarak `/ (root)` seçip **Save** butonuna basın.
5. Birkaç dakika içinde site GitHub tarafından verilen `https://kullaniciadi.github.io/...` adresinde yayına girer.

> Not: Bu site `my/` klasöründe geliştirildiği için yalnızca bu klasörün içeriğini ayrı bir portfolyo deposuna taşımak yeterlidir.
