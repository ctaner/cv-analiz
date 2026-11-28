# Ücretsiz CV ve LinkedIn Analizi (Network & Siber Güvenlik)

Network veya siber güvenlik alanına girmek isteyen adaylar için, tamamen tarayıcıda çalışan yarı otomatik CV/LinkedIn değerlendirme sitesi. Aday CV metnini (veya PDF'ini) ve hedef rolünü girer; site becerileri rol gereksinimleriyle karşılaştırır, CV kalitesini puanlar ve 30 günlük eksik kapatma planı ile sertifika yol haritası üretir.

- Sunucu yok, veritabanı yok, çerez yok; CV metni tarayıcıdan çıkmaz.
- Yalnızca PDF yüklenirse PDF.js kütüphanesi bir CDN'den (cdnjs) indirilir.
- 7 rol: Giriş (rol belirsiz), IT Destek, Ağ Mühendisi, Ağ Güvenliği, SOC Analisti, Sızma Testi, GRC/Bilgi Güvenliği.

## GitHub Pages'e yayınlama

1. GitHub'da yeni bir depo aç (ör. `cv-analiz`), bu klasördeki dosyaları depo köküne yükle:
   `index.html`, `app.js`, `engine.js`, `data.js`, `README.md` (`test.js` isteğe bağlı).
2. Depoda **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch: `main`, klasör: `/ (root)` seç ve kaydet.
3. 1–2 dakika sonra site `https://ctaner.github.io/cv-analiz/` adresinde yayında olur.

## Yarı otomatik çalışma mantığı

1. **Otomatik:** `engine.js`, CV metnini Türkçe karakterleri normalize ederek 28 beceri başlığına ait anahtar kelimelerle tarar (Türkçe/İngilizce). Tespit edilen sertifikalar (CCNA, Security+, NSE 4 vb.) ilgili becerileri kapsanmış sayar.
2. **Manuel düzeltme:** Aday, beceri çiplerine tıklayarak yanlış tespitleri düzeltir; skor ve plan anında yeniden hesaplanır.
3. **Hedef ilan (isteğe bağlı):** İlan metni yapıştırılırsa ilandaki beceriler gereksinim listesine eklenir.
4. **Plan:** Eksikler rol önemine göre sıralanır; günlük çalışma süresi ve seviyeye göre 1.–3. haftaya dağıtılır. 3. haftada portföy projesi, 4. haftada CV/LinkedIn/mülakat/sınav planı vardır. Sığmayanlar "30 gün sonrası" olarak listelenir.

Skor: Genel hazırlık = %70 beceri uyumu + %30 CV kalitesi.

## İçeriği güncelleme (`data.js`)

- `RES`: kitap, Udemy kursu, eğitim ve ücretsiz kaynak kayıtları. `kind: 'own'` kendi içeriklerin, `kind: 'free'` ücretsiz İngilizce kaynaklar. Yeni Udemy kursu yayına girince `status: 'yakinda'` satırını silip `u:` alanına bağlantıyı yaz.
- E-kitapların `u:` alanı şimdilik Google Play arama sayfasına gidiyor; kitap sayfası bağlantıları hazır olunca tek tek değiştir.
- `SKILLS`: her becerinin anahtar kelimeleri (`kw`) ve plan modülü (`mod`: süre, görevler, kaynaklar).
- `ROLES`: rollerin beceri ağırlıkları (`req`, 1–3), sertifika sırası, portföy projesi ve mülakat soruları.
- `CERTS`: CV'de aranacak sertifika anahtar kelimeleri.

## Test

```
node test.js
```

Örnek CV'lerle motoru çalıştırır (rol skorları, sertifika tespiti, manuel düzeltme, ilan ağırlıklandırma, Türkçe büyük/küçük harf).

## Notlar

- Analiz anahtar kelime tabanlıdır; işe alım kararı veya kesin yeterlilik ölçümü değildir.
- Sertifika ücretleri, kampanyalar (ör. ISC2 CC) ve dış bağlantılar zamanla değişebilir; resmî sayfalardan doğrulanmalıdır.
