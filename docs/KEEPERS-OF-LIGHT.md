# Keepers Of Light entegrasyonu

Oyun kartı ve detay sayfası mevcut oyun bileşenlerini kullanır. Bilgi sayfaları kaynak Unity projesindeki İngilizce ve Türkçe HTML metinlerinden aktarılmıştır. Kaynak proje değiştirilmedi.

## Yerel doğrulama

`npm run build` statik çıktıyı üretir. `node scripts/check-keepers-export.mjs` altı sayfanın dil, başlık, açıklama, canonical ve bağlantı alanlarını kontrol eder. `npm run lint` web projesini denetler. Bağımsız Cloudflare worker projeleri kendi TypeScript yapılandırmalarıyla denetlenmelidir.

Build, çevrimdışı çalışabilmek için yerel Geist fontlarını ve Webpack kullanır. Dışa aktarma sonrası betik Türkçe sayfalarda HTML dilini ayarlar. Statik sunucunun uzantısız ve son eğik çizgili yolları ilgili .html dosyalarına yönlendirmesi gerekir.

## Görseller

İkon, Unity projesinin `Assets/_Project/Art/Brand/logo_keepers.png` ve `Assets/_Project/Art/UI/Shell/Map/Cities/city_art_london.png` dosyalarından hazırlandı. Banner ve sosyal paylaşım görseli kullanıcı tarafından sağlanan yeni Keepers Of Light görselinden hazırlandı. Londra çizimi ve oyun logosu görsel olarak incelendi. Bunlar oyun ekran görüntüsü değildir. Yayın için onaylı oynanış ekran görüntüsü doğrulanmadığından galeri gösterilmez. Detay sayfası için logo sola taşınmış ayrı bir görsel kullanılır. Oyun kartının banner’ı korunur. Görsellerin nihai yayın onayı ayrıca alınmalıdır.

## Yayın öncesi

- Veri sorumlusunun resmi adı, adresi, iletişim bilgileri, yetki bölgeleri ve politika tarihi doğrulanmalı.
- Hukuk incelemesinde yaş kapsamı, rıza, işleme dayanakları, uluslararası aktarımlar, KVKK ve GDPR yükümlülükleri değerlendirilmelidir.
- Gerçek sürümde etkin Firebase, Meta, AppLovin ve diğer SDK'lar, veri alanları, izin akışları ve saklama süreleri mağaza gizlilik beyanlarıyla karşılaştırılmalı.
- Destek ekibi e-posta ile sahiplik doğrulama, silme ve talep takibi sürecini doğrulamalı. Analitik ve çökme kayıtlarının ayrı saklama ayarları kontrol edilmeli.
- Firebase `accountDeletionPage` üretim HTTPS adresi doğrulanamadı. Bağlantı eklenmedi. Adres hazır olduğunda güvenli akış ve uygulamaya erişemeyen kullanıcıların talep süreci uçtan uca test edilmeli.
- Doğrulanmış mağaza URL'leri bulunmadığından Coming Soon rozetleri kullanılır. Yayında güncellenmeli.
