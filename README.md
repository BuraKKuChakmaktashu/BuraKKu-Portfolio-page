# BuraKKu Portfolio

Burak Çakmaktaş'ın kişisel portfolyo sitesi. React, TypeScript ve Vite ile yazıldı; sunucusu (backend) yok.

Genel görünüm için [Metegultekin98/portfolio-site](https://github.com/Metegultekin98/portfolio-site) örnek alındı. Kod ve çizimler bu siteye özel.

## Çalıştırma

Node.js 22.12 veya üstü gerekir.

```bash
npm install
npm run dev
```

Site http://localhost:5173 adresinde açılır. Yayın sürümü için `npm run build`; çıktı `dist/` klasörüne yazılır.

## Yayın

`main` dalına gönderilen her değişiklik GitHub Actions ile otomatik yayınlanır:
https://burakkuchakmaktashu.github.io/BuraKKu-Portfolio-page/

Bunun için repoda bir kez **Settings → Pages → Source: GitHub Actions** seçilmelidir.

## Neyi nerede değiştiririm?

| Dosya | İçerik |
|---|---|
| `src/data/profile.ts` | İsim, hakkımda, eğitim, diller, iletişim |
| `src/data/work.ts` | İş ve stajlar |
| `src/data/projects.ts` | Projeler |
| `src/data/skills.ts` | Yetenekler |
| `src/styles.css` | Renkler (en üstteki `:root`) ve görünüm |
| `src/components/Scene.tsx` | Girişteki güneş, İstanbul silueti ve ızgara |
| `src/components/Companion.tsx` | AI karakterin küçük demosu |

`src/assets/companion.png`, AI karakter projesinin kendi çizim koduyla (`draw_chibi`) üretildi.

`shot-*.jpg` dosyaları projelerin gerçekten çalıştırılmış hâlinin ekran görüntüleridir. Yenisini eklemek için resmi `src/assets/` klasörüne koyup `projects.ts` içindeki ilgili projeye `shot` alanını ekle.

## Yazı tipleri

Dela Gothic One, Chakra Petch ve DotGothic16 (hepsi SIL Open Font License).
