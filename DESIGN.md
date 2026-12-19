# DESIGN.md — Tasarım Sistemi ve Anti-Slop Kuralları

Bu belge, **Mehmet Ensar Er** kişisel portfolyo web sitesi için kalıcı tasarım kurallarını, görsel token'ları, tipografi hiyerarşisini ve kesin yasakları tanımlar. Tüm HTML, CSS ve JavaScript geliştirmeleri bu kurallara sıkı sıkıya bağlı kalır.

---

## 1. Karakter ve Ton

- **Kimlik:** Kocaeli Üniversitesi — Robotik ve Yapay Zekâ öğrencisi.
- **Unvan Kuralı:** "Mühendis" / "Engineer" unvanı kullanılmaz. Öğrenci ve odak alanları (gömülü sistemler, bilgisayarlı görü, yazılım geliştirme) sade ve gerçekçi şekilde ifade edilir.
- **Dil Tonu:** Doğrudan, sakin, teknik ve olgusal. Abartı, pazarlama dili veya yapay coşku içermez.
- **Görsel Kimlik:** Mat, düşük gürültülü, mimari çizgilere dayalı, yüksek okunabilirlikli editoryal-teknik tasarım.

---

## 2. Anti-AI Slop Kuralları (Kesin Yasaklar)

1. **Renk ve Efekt Yasakları**
   - Mor-mavi gradyanlar, çok renkli mesh gradyanlar ve neon/cyberpunk vurgular yasaktır.
   - Parlama veren `box-shadow` (glow) efektleri yasaktır.
   - Abartılı cam efektleri (`backdrop-filter: blur(...)`) yasaktır.
   - Arka planda dönen/yüzen blob şekilleri, parçacık ağları veya Matrix tarzı efektler yasaktır.

2. **Geometri Yasakları**
   - Kart, buton ve etiketlerde aşırı yuvarlatma (`border-radius: 16px`, `24px`, `9999px` hap yığını) yasaktır.
   - İzin verilen köşe yarıçapları yalnızca `--radius-sm: 4px` ve `--radius-md: 6px` değerleridir. Tek istisna, yalnızca `7px` boyutundaki durum noktasıdır (`border-radius: 50%`).
   - Derin gölgeler yerine `1px solid var(--border)` ince, mimari sınır çizgileri kullanılır.

3. **İçerik ve Kopya Yasakları**
   - "Tutkulu geliştirici", "Geleceği kodluyorum", "Yenilikçi çözümler", "Merhaba, ben X!" gibi klişe ifadeler yasaktır.
   - Başlıklarda, navigasyonda, butonlarda veya madde işaretlerinde emoji kullanılmaz.
   - Sahte istatistik kutuları ("10+ Proje", "%100 Tutku" vb.) eklenmez.
   - Yüzde çubuklu yetenek göstergeleri (`HTML %80` barları) eklenmez.
   - Sahte referans veya alıntı bölümleri eklenmez.
   - Hiçbir yere gitmeyen `href="#"` bağlantıları bırakılmaz.
   - CV / Özgeçmiş indir butonu veya bölümü eklenmez.
   - Profil fotoğrafı, avatar veya sahte illüstrasyon eklenmez; giriş (hero) alanı tamamen tipografi ve yapısal denge üzerine kurulur.
   - Çalışmayan sahte iletişim formu (`<form>`) eklenmez.

---

## 3. Teknik Mimari Kısıtları

- Saf HTML5, modern CSS3 (Custom Properties, Grid, Flexbox) ve Vanilla JavaScript (ES6+).
- React, Tailwind CSS, Bootstrap veya harici ağır kütüphaneler kullanılmaz.
- Build adımı olmadan doğrudan GitHub Pages üzerinde (ve yerel `file://` veya statik sunucuda) çalışır.
- Tüm metinler (TR/EN), sosyal bağlantılar ve proje verileri tek bir `js/data.js` dosyasından yönetilir.

---

## 4. Renk Token'ları

### Koyu Tema (Varsayılan — `:root` / `[data-theme="dark"]`)

| Token | Değer | Kullanım |
| --- | --- | --- |
| `--bg` | `#101211` | Ana arka plan (mat koyu antrasit) |
| `--surface` | `#161917` | Kart, panel ve ikincil blok yüzeyi |
| `--surface-hover` | `#1D211F` | Etkileşimli hover yüzeyi |
| `--border` | `#252B28` | İnce mimari kenarlıklar ve ayırıcı çizgiler |
| `--text-primary` | `#E6EBE8` | Ana başlık ve okuma metni |
| `--text-secondary` | `#929E98` | Açıklama, tarih ve meta metin |
| `--accent` | `#5BA88E` | Mat su yeşili ana vurgu |
| `--accent-subtle` | `rgba(45, 106, 79, 0.22)` | Vurgulu rozet / aktif durum arka planı |
| `--accent-border` | `rgba(91, 168, 142, 0.35)` | Vurgulu rozet / aktif durum kenarlığı |

### Açık Tema (`[data-theme="light"]`)

| Token | Değer | Kullanım |
| --- | --- | --- |
| `--bg` | `#F4F6F5` | Ana arka plan (mat sıcak açık gri) |
| `--surface` | `#FFFFFF` | Kart ve okuma paneli yüzeyi |
| `--surface-hover` | `#EBF0ED` | Etkileşimli hover yüzeyi |
| `--border` | `#D8E0DC` | İnce mimari kenarlıklar ve ayırıcı çizgiler |
| `--text-primary` | `#151A18` | Ana başlık ve okuma metni |
| `--text-secondary` | `#526059` | Açıklama, tarih ve meta metin |
| `--accent` | `#1F6B52` | Yüksek kontrastlı mat koyu çam / su yeşili |
| `--accent-subtle` | `rgba(31, 107, 82, 0.09)` | Vurgulu rozet / aktif durum arka planı |
| `--accent-border` | `rgba(31, 107, 82, 0.22)` | Vurgulu rozet / aktif durum kenarlığı |

---

## 5. Tipografi

Yüklenen Google Fonts aileleri ve kullanım rolleri:

- **Başlıklar (`--font-display`):** `Space Grotesk` (`500`, `600`) — teknik, net, karakterli.
- **Gövde Metni (`--font-sans`):** `IBM Plex Sans` (`400`, `500`) — uzun teknik açıklamalar için rahat okuma.
- **Teknik Etiketler ve Meta Veriler (`--font-mono`):** `JetBrains Mono` (`400`, `500`) — tarihler, durum göstergeleri, teknoloji etiketleri ve bölüm etiketleri.

Okuma satır genişliği gövde metinlerinde `65ch` civarında tutulur.

---

## 6. Yerleşim ve Boşluk

- Maksimum içerik genişliği: `880px` (ortalanmış).
- Bölümler arası belirgin ve sakin dikey boşluk (`padding-block: 72px`–`96px`).
- Sıkışık çok sütunlu kart ızgaraları yerine rahat taranabilir tek sütun proje listesi.
- Köşe yarıçapları: `--radius-sm: 4px`, `--radius-md: 6px`.
- Odak göstergesi: Klavye erişilebilirliği için tüm etkileşimli öğelerde belirgin `:focus-visible` `2px solid var(--accent)` dış çizgi.

---

## 7. Etkileşim ve Hareket İlkeleri

- **Tema Geçişi:** `background-color`, `color`, `border-color` üzerinde `250ms ease`. İlk yüklemede tema parlamasını (FOUC) önlemek için `<head>` içinde inline script çalıştırılır.
- **Dil Geçişi (`TR / EN`):** `150ms–200ms` süren yumuşak `opacity` ve `translateY(2px)` fade-swap geçişi. Seçim `localStorage`'a kaydedilir ve `<html lang>` özniteliği güncellenir.
- **Proje Durum Göstergesi:** Yalnızca aktif projelerin `7px` mat yeşil noktasında çok hafif nefes alma animasyonu (`status-pulse`). Tamamlanan projeler sabittir.
- **Proje Detay Paneli:** Sağdan açılan okuma çekmecesi (slide-over drawer). Dışarı tıklama, kapatma butonu ve `ESC` tuşu ile kapanır; odağı tetikleyen karta geri verir.
- **Azaltılmış Hareket:** `@media (prefers-reduced-motion: reduce)` aktif olduğunda tüm geçişler ve animasyonlar devre dışı kalır.
