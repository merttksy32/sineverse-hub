# SineEvren

## Windows'ta başlatma

1. ZIP dosyasını bir klasöre çıkar.
2. `server.py` dosyasının bulunduğu klasörü VS Code'da aç.
3. Terminalde `py --version` ile Python 3.10 veya üstünün kurulu olduğunu kontrol et.
4. `py server.py` komutunu çalıştır ve tarayıcıdan http://127.0.0.1:8765/ adresine git.

macOS ve Linux'ta `py` yerine `python3` kullan. Proje ek Python paketi gerektirmez.
Başka port kullanmak için `py server.py --port 8766` yazabilirsin.
Siteyi sunucu adresinden aç, çünkü hesaplar ve forum sunucuya bağlanır.

## Admin hesabı oluşturma

Aynı klasörde ikinci bir terminal aç ve `py server.py create-admin` çalıştır.
Kullanıcı adını, e-postanı ve en az 8 karakterlik şifreni gir. Ardından sitedeki
giriş formunda bu hesabı kullan. Siteden kayıt olan hesaplar üye rolü alır.

## Katalog, fragman ve veri saklama

- Mevcut film, kategori ve örnek forum içeriği ilk başlatmada SQLite veritabanına
  yüklenir. Sonraki başlatmalar mevcut değişiklikleri korur.
- Admin, film düzenleme ekranında isteğe bağlı bir HTTPS YouTube fragman bağlantısı
  girebilir. YouTube oynatmayı engellerse detay ekranındaki YouTube bağlantısını kullan.
- Hesaplar, oturumlar, kişisel film listeleri, forum ve admin değişiklikleri
  varsayılan olarak `var/sineverse.sqlite3` dosyasında tutulur. Sunucuyu durdurup bu
  dosyanın bir kopyasını alarak tam yedek oluşturabilirsin.
- Admin panelindeki JSON dışa ve içe aktarma, katalog değişikliklerini ve özel
  kategorileri kapsar. Eski demo JSON yedeğini bu menüden içe aktarabilirsin.
  Demo hesapları ve forum gönderileri otomatik taşınmaz. İçe aktarma mevcut katalog
  değişikliklerini değiştireceği için önce JSON yedeği al.
- Eski tarayıcı verileri silinmez. Sitede yeni bir hesap açman gerekir.

Bu sürüm yerelde çalışmak için hazırlanmıştır. Herkese açık yayın için TLS ve kalıcı
depolama gerekir.
