# Çapa Mezunu Mühendisler Topluluğu — Web Sitesi & Yönetim Paneli

Bu proje, **Çapa Fen Lisesi Mezun Mühendisleri Topluluğu** web sitesi ve üye/haber yönetim sistemidir. Lovable Cloud bağımlılıklarından arındırılmış; standart cPanel hosting paketlerinde (PHP 8.x + MySQL) sıfır sunucu maliyetiyle doğrudan çalışacak şekilde optimize edilmiştir.

---

## 🚀 Turhost (cPanel) Hosting Kurulum Rehberi

Giriş Plus veya herhangi bir cPanel hosting paketine yükleme yapmak için şu adımları takip edin:

### 1. Dosyaları Derleme (Bilgisayarınızda)

Proje kök dizininde terminali açıp şu komutu çalıştırın:

```bash
npm run build
```

Bu işlem sonrasında `dist/` klasörü içinde yayına hazır tüm dosyalar (`index.html`, `assets/`, `api/`, `.htaccess`, vb.) oluşur.

---

### 2. cPanel'de Veritabanı Oluşturma

1. Turhost müşteri panelinizden **cPanel**'e girin.
2. **"MySQL Veritabanı Sihirbazı"** veya **"MySQL Veritabanları"** bölümüne tıklayın.
3. Yeni bir veritabanı adı belirleyin (Örn: `capamezm_db`).
4. Yeni bir kullanıcı ve güçlü bir şifre oluşturun (Örn: `capamezm_user`).
5. Kullanıcıyı veritabanına ekleyin ve **"Tüm Ayrıcalıklar" (ALL PRIVILEGES)** kutucuğunu işaretleyip kaydedin.

---

### 3. Dosyaları Sunucuya Yükleme

1. cPanel'de **"Dosya Yöneticisi" (File Manager)**'a girin.
2. `public_html` klasörünü açın.
3. Bilgisayarınızdaki `dist/` klasörünün **içindeki tüm dosya ve klasörleri** `public_html` içine yükleyin:
   - `index.html`
   - `.htaccess` _(Gizli dosyaların görünür olduğundan emin olun)_
   - `assets/`
   - `api/`
   - `uploads/`
   - `favicon.png`, `robots.txt`, `sitemap.xml`, `llms.txt`, `.md` dosyaları

---

### 4. Veritabanı ve Yönetici Şifresi Ayarı

1. `public_html/api/` klasörüne girin.
2. `config.sample.php` dosyasının adını `config.php` yapın (veya kopyalayın).
3. `config.php` dosyasını düzenleyip 2. adımda oluşturduğunuz bilgileri girin:
   ```php
   return [
       'db_host' => 'localhost',
       'db_name' => 'cpanelkullanici_capamezm_db',
       'db_user' => 'cpanelkullanici_capamezm_user',
       'db_pass' => 'VERITABANI_SIFRENIZ',
       'db_port' => 3306,

       // Admin paneli (/admin) giriş şifreniz
       'admin_password' => 'BelirlediginizGucluSifre',
   ];
   ```

---

### 5. Tek Tıkla Tabloları Oluşturma (Kurulum)

Tarayıcınızda şu adresi açın:

```
https://capamezunmuhendisler.com.tr/api/install.php
```

Bu sayfa veritabanınızda `members`, `news` ve `page_views` tablolarını otomatik olarak saniyeler içinde oluşturur ve başarı mesajı verir.

**Tebrikler! Siteniz tamamen hazır ve yayında.**

---

## 🔒 Yönetim Paneli (/admin)

Yönetici paneline erişmek için:

- Adres: `https://capamezunmuhendisler.com.tr/admin`
- `config.php` dosyasında belirlediğiniz yönetici şifresiyle giriş yapabilirsiniz.
- **Özellikler:**
  - **Üyeler:** Kaydolan mezunların listesi, kayıt tarihi, KVKK açık rıza zamanı ve tek tıkla Excel (`.xlsx`) indirme.
  - **Haberler:** Topluluk haberleri ekleme, düzenleme, yayından kaldırma, otomatik WebP görsel optimizasyonu.
  - **Ziyaret İstatistikleri:** Son 3 aylık ziyaret grafiği.

---

## 📁 Proje Yapısı

```
├── dist/                   # Yayına hazır derlenmiş üretim dosyaları
├── public/                 # Statik dosyalar, sitemap, SEO ve API kaynakları
│   ├── .htaccess           # Apache / SPA yönlendirme ve önbellek kuralları
│   ├── sitemap.xml         # Arama motorları için site haritası
│   ├── robots.txt          # Arama motoru ve yapay zeka bot izinleri
│   └── api/                # PHP MySQL Backend API'leri
│       ├── _bootstrap.php  # Veritabanı ve güvenlik çekirdeği
│       ├── config.php      # Veritabanı bağlantı ayarları
│       ├── install.php     # Otomatik tablo kurucu
│       ├── register.php    # Üye kayıt uç noktası
│       ├── news.php        # Ziyaretçiler için haber listeleme
│       ├── admin.php       # Yönetici işlemleri (üyeler, haberler, istatistikler)
│       └── pageview.php    # Ziyaret sayacı
├── src/                    # React + TypeScript + Tailwind CSS kaynak kodları
│   ├── assets/             # Optimize edilmiş videolar ve logo
│   ├── components/         # Arayüz bileşenleri (Header, Footer, UI)
│   ├── routes/             # TanStack Router sayfaları
│   └── lib/                # API istemcisi ve yardımcı fonksiyonlar
```

Geliştirme yaparken işinizi çok hızlandıracak ve her seferinde uğraştırmayacak **en pratik geliştirme & canlıya alma iş akışı** şu şekildedir:

---

### 1. Kural: Geliştirmeyi Kendi Bilgisayarınızda Yapın (En Hızlısı)

Sitede her renk veya metin değiştirdiğinizde sunucuya dosya yüklemenize gerek yoktur.

1. Proje terminalinde şu komutu çalıştırın:
   ```bash
   npm run dev
   ```
2. Tarayıcınızda **`http://localhost:5173`** adresini açın.
3. Kodda bir şey değiştirdiğiniz an, sayfayı bile yenilemenize gerek kalmadan tarayıcınızda canlı olarak değiştiğini görürsünüz (Hot Reload).

---

### 2. Kural: Canlıya Gönderme (Deploy) Zamanı Geldiğinde

Geliştirmenizi tamamladınız ve yeni özellikleri canlıdaki siteye aktarmak istiyorsunuz. Sadece **2 adım** sürer:

#### Adım A: Yeni Dosyaları Derleyin

Terminalde şu komutu verin:

```bash
npm run build
```

_(Bu komut, yazdığınız React ve Tailwind kodlarını sunucunun anlayacağı hızlı dosyalara dönüştürüp `dist/` klasörüne yazar)._

#### Adım B: Canlıya Yükleme (2 Pratik Yoldan Biri)

- **1. Kolay Yol (Sadece `assets` Klasörü ve `index.html`):**

  - Sitede yapılan değişikliklerin %95'i tasarım ve sayfa kodlarıdır.
  - cPanel Dosya Yöneticisi'ne girin.
  - Bilgisayarınızdaki `dist/` klasöründen:
    - **`index.html`** dosyasını
    - **`assets`** klasörünü
      `public_html` içine sürükleyip eskisinin üzerine yazdırın. **Anında güncellenir!**

- **2. Toplu Yol (Tüm Siteyi ZIP ile Güncelleme):**

  - Eğer API veya yeni sayfalar gibi çok kapsamlı bir güncelleme yaptıysanız:
  - Terminalde şu komutla yeni bir zip oluşturun:
    ```powershell
    Get-ChildItem -Path "dist\*" -Force | Compress-Archive -DestinationPath "site_yayina_hazir.zip" -Force
    ```
  - `public_html` içine bu zip'i yükleyip **Extract (Çıkar)** deyin.

---

### ⚠️ Güncelleme Yaparken 3 Altın Kural:

1. **`api/install.php`'yi tekrar çalıştırmayın:** Veritabanınız ve tablolarınız zaten kuruldu, bir daha kurulum sayfasına gitmenize gerek yoktur.
2. **`config.php` dosyanızı koruyun:** Sunucudaki `public_html/api/config.php` dosyası veritabanına bağlıdır, üzerine boş dosya yazmamaya dikkat edin.
3. **`uploads/` klasörünü silmeyin:** Admin panelinden yüklediğiniz haber fotoğrafları bu klasörde saklanır, silinirse görseller kaybolur.

---

> 💡 **İpucu:** Eğer güncellemeleri Dosya Yöneticisi ile uğraşmadan **tek tuşla** sunucuya göndermek isterseniz; cPanel'deki **FTP bilgilerinizi** kullanarak **FileZilla** veya VS Code içindeki bir FTP eklentisi (örn: `SFTP` / `ftp-simple`) kurabiliriz. Böylece derlediğiniz dosyalar tek tıkla otomatik sunucuya aktarılır.
