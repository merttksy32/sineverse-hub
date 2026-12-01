# SineComic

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

## İnternette yayınlama (Render + Neon)

Bu kurulum yeni bir PostgreSQL veritabanı ve yeni bir admin hesabıyla başlar.
Yerel SQLite dosyasını, `var/` klasörünü ve şifreleri GitHub’a ekleme.

1. Bu ZIP’in içindeki dosyaları GitHub’daki `sineverse-hub` deposunun ana
   klasörüne yükle. `server.py` ile birlikte `web.py` ve `requirements.txt`
   dosyalarının da Code sekmesinde doğrudan göründüğünü doğrula.
2. [Neon Console](https://console.neon.tech/) üzerinden yeni bir proje oluştur.
   Projede **Connect** düğmesini aç ve PostgreSQL bağlantı adresini kopyala.
   Bağlantı adresindeki TLS ayarlarını koru. Adresi yalnızca Render’daki
   `DATABASE_URL` alanına yapıştır.
3. [Render Dashboard](https://dashboard.render.com/) üzerinden **New → Web Service**
   seç ve `sineverse-hub` deposunu bağla. Python ve Free planını seç.
   Dosyalar deponun ana klasöründeyse **Root Directory** alanını boş bırak.

| Render ayarı | Değer |
| --- | --- |
| Build Command | `pip install -r requirements.txt` |
| Start Command | `uvicorn web:app --host 0.0.0.0 --port $PORT` |
| Health Check Path | `/healthz` |

İlk yayına almadan önce Render’ın **Environment** bölümünde aşağıdaki değerleri gir.

| Anahtar | Değer |
| --- | --- |
| `DATABASE_URL` | Neon’dan kopyalanan bağlantı adresi |
| `SINEVERSE_ADMIN_USERNAME` | Yeni admin kullanıcı adı (2–32 karakter, `@` içermez) |
| `SINEVERSE_ADMIN_EMAIL` | Yeni admin hesabının e-posta adresi |
| `SINEVERSE_ADMIN_PASSWORD` | Yeni admin hesabının benzersiz şifresi (8–128 karakter) |

Render adresi otomatik kullanılır. Özel alan adı kullanırsan
`SINEVERSE_ORIGIN` değerini sondaki eğik çizgi olmadan HTTPS adresine ayarla.

Yayın açılınca Render’ın verdiği HTTPS adresinden yeni admin hesabıyla giriş yap.
Admin girişi çalıştıktan sonra üç `SINEVERSE_ADMIN_*` değerini Render’dan kaldır.
Admin hesabı veritabanında kalır. `DATABASE_URL` ayarını koru.

Yerelde elle eklediğin filmleri aktarmak istersen admin panelinden katalog JSON’u
indir ve yayın sürümünde içe aktar. Katalog aktarımı kullanıcıları, oturumları ve
forum mesajlarını taşımaz.


## SineComic güncellemesi

ZIP içindeki dosyaları mevcut `sineverse-hub` deposunun ana klasörüne yükle.
Render'ın bağlı olduğu dalda commit oluştur. Mevcut Render servisini ve Neon
veritabanını kullan. Başlangıçta yeni Güncel ve Galeri tabloları otomatik oluşur.

- **Admin → Film Ekle / Düzenle → Oyuncular:** Her satıra bir oyuncu ve
  istersen oynadığı rolü yaz. Film detayında oyuncular bölümü açılır.
- **Admin → Güncel & Galeri:** Haber, film veya dizi kaydı ekle, düzenle ya da sil.
  Film ve diziler tarihi gelince Yakında bölümünden Yayınlanan bölümüne geçer.
  Tarihler Türkiye saatine göre değerlendirilir. İçerikleri panelden girersin.
- Aynı sekmeden galeriye en fazla 1 MB boyutunda JPG, PNG ya da WebP yükle.
- **Ayarlar:** Açık ve koyu tema tercihi tarayıcıda saklanır. Şifre güncellemek
  için mevcut şifre gerekir. Güncelleme diğer oturumları sonlandırır.
