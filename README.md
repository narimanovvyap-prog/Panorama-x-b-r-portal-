# PANORAMA — Xəbər Saytı (Supabase + Vercel)

Bu, tam işlək bir xəbər saytıdır: admin paneldən xəbər əlavə et, sayt avtomatik yenilənsin.

Aşağıdakı addımları ardıcıl et. Hər addımda ekran görüntüsü göndərsən, birlikdə yoxlaya bilərik.

---

## 1-Cİ ADDIM — Supabase layihəsi yarat

1. https://supabase.com ünvanına get, **Start your project** düyməsinə bas.
2. GitHub və ya e-poçtla qeydiyyatdan keç.
3. **New project** düyməsinə bas.
4. Layihəyə ad ver (məs. `xeber-sayti`), bir verilənlər bazası şifrəsi seç (yadda saxla!), region seç (Avropa üçün `eu-central` uyğundur).
5. **Create new project** düyməsinə bas və 1-2 dəqiqə gözlə.

## 2-Cİ ADDIM — SQL sxemini işə sal

1. Sol menyudan **SQL Editor** bölməsinə keç.
2. **New query** düyməsinə bas.
3. Bu layihədəki `supabase-schema.sql` faylının **tam məzmununu** kopyala və oraya yapışdır.
4. **Run** düyməsinə bas. "Success" mesajı görməlisən.

Bu, cədvəlləri, RLS qaydalarını və baxış sayğacını yaradır. Admin yazma hüquqları yalnız `admin_users` cədvəlindəki e-poçtlara verilir.

## 3-CÜ ADDIM — Media üçün Storage bucket-ları yarat

1. Sol menyudan **Storage** bölməsinə keç.
2. **New bucket** düyməsinə bas.
3. Aşağıdakı iki bucket-ı yarat (məhz bu adlarla):
   - `xeber-sekiller`
   - `xeber-videolari`
4. Hər ikisi üçün **Public bucket** seçimini AÇIQ et (toggle-ı yaşıl et).
5. **Create bucket** düyməsinə bas.

(Bucket policy-ləri artıq `supabase-schema.sql` faylında var, avtomatik işə düşür.)

## 4-CÜ ADDIM — Admin istifadəçisi yarat

1. Sol menyudan **Authentication** → **Users** bölməsinə keç.
2. **Add user** → **Create new user** düyməsinə bas.
3. Öz e-poçtunu və bir şifrə yaz.
4. **Auto Confirm User** seçimini aktiv et (əks halda təsdiq e-poçtu gözləməli olacaqsan).
5. Yarat.

Bu, admin panelə giriş üçün istifadə edəcəyin hesabdır.

Admin e-poçtunu Supabase **SQL Editor**-də icazə siyahısına əlavə et. E-poçtu layihə fayllarına yazma:

```sql
insert into public.admin_users (email)
values (lower(trim('ADMIN_EMAIL_HERE')))
on conflict (email) do nothing;
```

Auth hesabının e-poçtu bu siyahıda olmalıdır.

## 5-Cİ ADDIM — API açarlarını götür

1. Sol menyudan **Project Settings** → **API** bölməsinə keç.
2. **Project URL** və **anon public** açarını kopyala.
3. Bu layihədəki `.env.local.example` faylını `.env.local` adı ilə köçür (kopyala, adını dəyiş).
4. İçindəki iki dəyəri öz Supabase məlumatlarınla doldur:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
```

## 6-CI ADDIM — Kompüterdə sına (könüllü, amma tövsiyə olunur)

Node.js quraşdırılmış olmalıdır (https://nodejs.org).

```bash
npm install
npm run dev
```

Sonra brauzerdə `http://localhost:3000` aç. `/admin` ünvanından daxil ol və ilk xəbərini əlavə et.

## 7-Cİ ADDIM — Vercel-ə yerləşdir

1. Bu layihəni GitHub-a yüklə (yeni repository yarat, faylları push et).
   - Əgər GitHub bilmirsənsə, mənə de — addım-addım göstərərəm.
2. https://vercel.com ünvanına get, GitHub hesabınla daxil ol.
3. **Add New Project** → az əvvəl yaratdığın repository-ni seç.
4. **Environment Variables** bölməsində eyni iki dəyəri əlavə et:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. **Deploy** düyməsinə bas. 1-2 dəqiqəyə saytın canlı olacaq.

---

## Admin təhlükəsizliyi və şifrə bərpası

- Admin girişinin qorunması üçün `supabase-schema.sql` faylının yenilənmiş tam məzmununu Supabase SQL Editor-də yenidən işə sal. Sonra yuxarıdakı SQL əmri ilə icazəli admin e-poçtunu əlavə et.
- Supabase **Authentication → URL Configuration → Redirect URLs** bölməsinə aşağıdakı ünvanları əlavə et:
  - `https://panoramaxeber.info.az/admin/reset-password`
  - `http://localhost:3000/admin/reset-password` (lokal sınaq üçün)
- Vercel layihəsinin **Environment Variables** bölməsində bu server açarlarını əlavə et:
  - `SUPABASE_SERVICE_ROLE_KEY` — Supabase Project Settings → API-dən; `NEXT_PUBLIC_` prefiksi vermə.
  - `RESEND_API_KEY` — Resend hesabından.
  - `ADMIN_LOGIN_ALERT_FROM` — Resend-də təsdiqlənmiş göndərən ünvan.
  - `ADMIN_LOGIN_ALERT_EMAIL` — təhlükəsizlik bildirişlərinin alınacağı ünvan.
- E-poçt bildirişi yalnız icazəli admin hesabına 15 dəqiqə ərzində 3 ardıcıl uğursuz girişdən sonra göndərilir; uğurlu giriş sayğacı sıfırlayır. Şifrələr saxlanılmır. Resend-də göndərən domenini təsdiqlə və env dəyişənlərindən sonra Vercel-i yenidən deploy et.
- Supabase Authentication sazlamalarında ictimai qeydiyyatı söndürmək tövsiyə olunur.

## Google axtarışı və indekslənmə

- Saytın `robots.txt` və `sitemap.xml` faylları avtomatik yaradılır. Sitemap xəbərləri, kateqoriyaları və şəkil keçidlərini ehtiva edir.
- Google Search Console-da `panoramaxeber.info.az` üçün **Domain** property əlavə et və Google-un verdiyi DNS TXT qeydini domenin DNS idarəetmə panelində yerləşdirərək təsdiqlə.
- Search Console-un **Sitemaps** bölməsinə `https://panoramaxeber.info.az/sitemap.xml` ünvanını daxil et.
- Əsas səhifəni və vacib xəbər səhifələrini **URL Inspection** vasitəsilə yoxlayıb indekslənmə istə; nəticə dərhal görünməyə bilər.
- Xəbər səhifələrində Google-un məzmunu başa düşməsinə kömək edən `NewsArticle` strukturlaşdırılmış məlumatı var.
- Sitemap və strukturlaşdırılmış məlumat indekslənməni asanlaşdırır, amma Google-da konkret mövqeyə və ya birinci yerə zəmanət vermir. Sıralama üçün faydalı, orijinal və dəqiq məzmun, müəllif/mənbə məlumatları və saytın etibarlılığı da vacibdir.

## Sayt necə işləyir?

- **Admin panel** (`/admin`): daxil ol, xəbər əlavə et/redaktə et/sil, bir xəbərə 10-a qədər şəkil və ya video yüklə, "Baş xəbər" işarələ. Xəbərdə ilk şəkil üz qabığı, qalanları məqalə mətnindən sonra göstərilir.
- **Əsas səhifə**: baş xəbər + Gündəm + kateqoriyalar + video xəbərlər + "Ən çox oxunanlar".
- **Bütün xəbərlər** (`/xeberler`): bütün paylaşımlar səhifələnmiş siyahıda görünür.
- **Kateqoriya səhifələri** (`/gundem`, `/siyaset`, `/idman`, `/texnologiya` və s.): həmin kateqoriyadakı xəbərlər. Kateqoriyalar admin paneldə də eyni siyahıdan seçilir.
- **Xəbər səhifəsi** (`/article/xeber-slug`): tam mətn, foto qalereyası, baxış sayğacı avtomatik artır, "bunları da oxu" bölməsi.
- **Axtarış** (`/axtar?q=...`): başlıq, qısa təsvir və mətn üzrə axtarır.

Yeni xəbər əlavə etdiyin kimi, sayt dərhal (səhifə yenilənəndə) göstərəcək — ayrıca heç nə etməyə ehtiyac yoxdur.

---

## Kömək lazımdırsa

Hər addımda ilişsən, elə o addımın ekran görüntüsünü göndər — birlikdə davam edərik.
