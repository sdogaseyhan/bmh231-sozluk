# BMH231 Web Programlama Kavram Sözlüğü

BMH231 Web Programlama dersi final projesi kapsamında HTML, CSS, JavaScript ve JSON kullanılarak geliştirilmiş dinamik kavram sözlüğü uygulamasıdır.

## Canlı Site
[https://sdogaseyhan.github.io/bmh231-sozluk/](https://sdogaseyhan.github.io/bmh231-sozluk/)

## Özellikler
- **Dinamik Veri Yükleme:** `kavramlar.json` dosyasındaki 30 web programlama kavramı `fetch` ve `async/await` kullanılarak dinamik olarak kartlara dönüştürülür.
- **Türkçe Karakter Duyarlı Arama:** `toLocaleLowerCase("tr-TR")` ile terim, İngilizce karşılık, tanım ve örnek alanlarında anlık arama yapılır.
- **Hafta Süzgeci:** Hafta düğmeleri ile arama kutusu birlikte çalışır; seçili düğme görsel olarak vurgulanır ve `aria-pressed` ile erişilebilirlik sağlanır.
- **Açık / Koyu Tema Desteği (Ek Özellik):** Üst bölümdeki tema düğmesi ile cam efektli koyu mor tema ve açık tema arasında geçiş yapılabilir.
- **Duyarlı Tasarım (Responsive):** CSS Grid ve `@media` sorguları ile masaüstü, tablet ve mobil ekranlara uyum sağlar.

## Dosya Yapısı
- `index.html` – Sayfa iskeleti ve semantik HTML yapısı
- `stil.css` – Cam efektli koyu mor / açık tema stilleri ve duyarlı düzen
- `betik.js` – Veri çekme, filtreleme, arama, kart oluşturma ve tema geçiş mantığı
- `kavramlar.json` – 30 kavramdan oluşan yapılandırılmış JSON veri kaynağı

## Hazırlayan
- **Ad Soyad:** Sare Doğa Seyhan
- **Öğrenci No:** 16008125046
- **Üniversite:** Yozgat Bozok Üniversitesi – Bilgisayar Mühendisliği
