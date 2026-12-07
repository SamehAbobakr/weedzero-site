# دليل النشر خطوة بخطوة (بالعربية)

> أسماء الأزرار والقوائم أدناه كما تظهر في الخدمات وقت كتابة الدليل. قد تتغير الواجهات قليلًا؛ إن لم تجد زرًا بنفس الاسم فابحث عن أقرب اسم له.
> **لا ترسل أي مفتاح سري لأي شخص.** المفاتيح الوحيدة التي ستضعها في الموقع هي المفاتيح "العامة" للقراءة فقط.

---

## 1) تثبيت Node.js
1. افتح https://nodejs.org وحمّل النسخة **LTS**.
2. ثبّتها بالضغط على Next حتى النهاية.
3. افتح Terminal (في ويندوز: ابحث عن **PowerShell**) واكتب `node -v` ثم Enter. يجب أن يظهر رقم إصدار (18 أو أعلى).

## 2) تشغيل المشروع محليًا
1. فك ضغط `WEEDZERO-Project.zip` في مجلد، مثل `Documents/WEEDZERO`.
2. افتح Terminal داخل المجلد (في ويندوز: افتح المجلد، اكتب `powershell` في شريط العنوان ثم Enter).
3. اكتب: `npm install` وانتظر حتى ينتهي.
4. اكتب: `npm run dev` ثم افتح الرابط الظاهر (غالبًا http://localhost:5173).
5. سترى الموقع ببيانات تجريبية محلية وشريطًا أصفر يوضح ذلك. هذا طبيعي قبل ربط Supabase.

## 3) إنشاء GitHub Repository
1. أنشئ حسابًا على https://github.com إن لم يكن لديك.
2. اضغط على علامة **+** أعلى الصفحة ثم **New repository**.
3. **Repository name**: اكتب `weedzero-site`.
4. اختر **Private** (أو Public كما تريد).
5. **لا** تفعّل Add a README ولا .gitignore (موجودان في المشروع).
6. اضغط **Create repository**.

## 4) رفع المشروع إلى GitHub
**الطريقة الأسهل (بدون أوامر):** في صفحة المستودع الفارغ اضغط **uploading an existing file**، واسحب محتويات مجلد المشروع (الملفات والمجلدات نفسها، وليس المجلد الأب). **لا ترفع** `node_modules` ولا `.env`. ثم اضغط **Commit changes**.
> إن كان عدد الملفات كبيرًا على الرفع من المتصفح، استخدم الطريقة التالية.

**بالأوامر:** داخل مجلد المشروع:
```
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/weedzero-site.git
git push -u origin main
```
(استبدل USERNAME باسم حسابك. سيطلب GitHub تسجيل الدخول.)
ملف `.gitignore` يمنع رفع `.env` و `node_modules` تلقائيًا.

## 5) إنشاء حساب Cloudflare
1. اذهب إلى https://dash.cloudflare.com/sign-up وأنشئ حسابًا مجانيًا وأكّد بريدك.

## 6) إنشاء مشروع Cloudflare Pages
1. من القائمة الجانبية اختر **Workers & Pages** (أو **Compute (Workers)** حسب الواجهة).
2. اضغط **Create application**.
3. اختر تبويب **Pages** ثم **Connect to Git**.

## 7) ربط GitHub بالمشروع
1. اضغط **Connect GitHub** واسمح لـ Cloudflare بالوصول (يمكنك اختيار مستودع `weedzero-site` فقط).
2. اختر المستودع ثم **Begin setup**.

## 8) إعداد Build Command
- **Project name**: اختر اسمًا (سيكون جزءًا من الرابط).
- **Production branch**: `main`.
- **Framework preset**: اختر **React (Vite)** أو **None**.
- **Build command**: `npm run build`

## 9) إعداد Output Directory
- **Build output directory**: `dist`
- (الـ Root directory اتركه فارغًا.)
- ضمن **Environment variables (advanced)** أضف الآن `NODE_VERSION` = `20` لضمان إصدار مناسب.

## 10) إنشاء رابط pages.dev
اضغط **Save and Deploy**. بعد دقائق سيظهر رابط مثل `https://weedzero-site.pages.dev`. افتحه — سيعمل بالبيانات التجريبية.
> التنقل المباشر وتحديث الصفحات الداخلية (مثل /team) يعمل لأن Cloudflare Pages يعامل المشروع كـ SPA عندما لا يوجد ملف `404.html` (ولا تضف واحدًا).
بعد معرفة الرابط: اذهب إلى **Settings > Variables and secrets** وأضف `VITE_SITE_URL` = رابطك الكامل بدون `/` في النهاية، ثم أعد النشر (الخطوة 19). هذا يفعّل canonical و sitemap.xml.

## 11) إنشاء مشروع Supabase جديد
1. أنشئ حسابًا على https://supabase.com ثم **New project**.
2. اختر Organization، واكتب **Name** (مثلًا weedzero).
3. أنشئ **Database Password** قويًا واحفظه في مكان آمن (لن تحتاجه في الموقع).
4. اختر **Region** الأقرب لك واضغط **Create new project**، وانتظر اكتمال التجهيز.

## 12) تشغيل SQL Schema
1. من القائمة الجانبية اختر **SQL Editor**.
2. اضغط **New query**.
3. افتح من المشروع ملف `supabase/run_all_in_sql_editor.sql` بأي محرر نصوص، انسخ كل محتواه وألصقه.
4. اضغط **Run**. يجب أن تظهر رسالة نجاح (Success). هذا الملف يجمع: إنشاء الجداول + سياسات RLS + بيانات Demo.
   - إن فضّلت التشغيل على مراحل: `migrations/001_schema.sql` ثم `migrations/002_rls.sql` ثم `seed.sql`.

## 13) تشغيل Demo Seed
مشمول في الخطوة 12. للتأكد: **Table Editor** > جدول `team_members` يجب أن يحتوي 24 صفًا تجريبيًا.
> شغّل الـ seed مرة واحدة فقط وإلا ستتكرر الصفوف.

## 14) إعداد Environment Variables
1. في Supabase: **Project Settings** (أيقونة الترس) > **API** (أو **API Keys**).
2. انسخ **Project URL**.
3. انسخ المفتاح العام: **anon public** (أو **Publishable key**). **لا تنسخ** `service_role` أو أي مفتاح **secret** أبدًا.
4. محليًا: انسخ `.env.example` إلى ملف باسم `.env` وعبّئه:
```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
VITE_MEDIA_BASE_URL=...   (من الخطوة 16)
VITE_SITE_URL=...
```
5. على Cloudflare: **Workers & Pages** > مشروعك > **Settings** > **Variables and secrets** > **Add** وأضف المتغيرات نفسها (النوع Text) لبيئتي **Production** و **Preview**.
6. أعد النشر (الخطوة 19) ليقرأ الموقع القيم الجديدة. بعد ذلك يختفي شريط "Supabase غير مُعدّ".

## 15) إعداد R2 Bucket
1. في Cloudflare: القائمة الجانبية > **R2 object storage** (قد تكون تحت **Storage & databases**).
2. قد يطلب تفعيل R2 وإضافة وسيلة دفع؛ الطبقة المجانية تكفي عادة لموقع عرض صغير، لكن تحقق من الأسعار الحالية.
3. اضغط **Create bucket**، **Bucket name**: `weedzero-media`، اختر الموقع الافتراضي، ثم **Create bucket**.
4. **الوصول العام**: افتح الـ bucket > **Settings** > **Public Development URL** (أو **R2.dev subdomain**) > **Enable** واكتب `allow` عند الطلب. سيظهر رابط مثل `https://pub-xxxxxxxx.r2.dev`. (هذا مناسب للتجربة؛ للإنتاج يفضّل **Custom Domains** إن كان لديك نطاق.)
5. **CORS** (مطلوب لتحميل الصوت/الفيديو والمعاينة من موقعك): في نفس صفحة **Settings** > **CORS Policy** > **Add CORS policy** والصق:
```json
[
  {
    "AllowedOrigins": ["https://YOUR-SITE.pages.dev", "http://localhost:5173"],
    "AllowedMethods": ["GET", "HEAD"],
    "AllowedHeaders": ["*"],
    "MaxAgeSeconds": 3600
  }
]
```
(استبدل YOUR-SITE برابط موقعك.)

## 16) إعداد روابط الملفات
1. افتح الـ bucket > **Objects** > **Upload** وارفع ملفاتك. نظّمها في مجلدات: `hero/`, `components/`, `gallery/`, `team/`, `documents/`, `audio/`.
2. استخدم صورًا بصيغة WebP بعرض مناسب (مثلًا 1600px كحد أقصى) لسرعة الموقع.
3. ضع في `.env` و Cloudflare: `VITE_MEDIA_BASE_URL` = رابط r2.dev (أو نطاقك) بدون `/` في النهاية.
4. في Supabase **Table Editor** اكتب في حقول الوسائط إما الرابط الكامل أو المسار داخل الـ bucket فقط، مثل `gallery/assembly-01.webp`.
   - مثال: جدول `gallery_items` > **Insert row**: `category`=development، `media_type`=image، `url`=`gallery/assembly-01.webp`، `caption_ar`/`caption_en`، `is_concept_image`=false.
- **لا تضع مفاتيح R2 (Access Key / Secret) في الموقع أو المستودع.** رفع الملفات يتم يدويًا من لوحة Cloudflare فقط.

## 17) اختبار الموقع
- افتح الموقع على الكمبيوتر والموبايل.
- بدّل اللغة (زر English / العربية) وتأكد أن الاتجاه ينعكس.
- افتح مباشرة رابطًا داخليًا مثل `/team` وحدّث الصفحة.
- جرّب المعرض (التصفية والتكبير) ومعاينة PDF في صفحة التوثيق.
- إن ظهرت رسالة "تعذر تحميل المحتوى": راجع قيم `VITE_SUPABASE_*` وأن الـ SQL (خصوصًا RLS) نُفّذ بنجاح.

## 18) تحديث المحتوى
- افتح **Table Editor** في Supabase وعدّل أو أضف صفوفًا (راجع `docs/CONTENT_GUIDE.md`). تظهر التغييرات بتحديث الصفحة دون إعادة نشر.
- لحذف بيانات Demo: شغّل `supabase/clear_demo.sql` من **SQL Editor** ثم أضف بياناتك. (يحذف كل الصفوف؛ نفّذه قبل إدخال بياناتك.)
- لتغيير اسم المشروع: عدّل `project_name` في `project_settings`.
- لإخفاء قسم: احذف صفوفه أو اجعل `is_visible` = false.

## 19) نشر التعديلات
- تعديلات المحتوى: لا تحتاج نشرًا.
- تعديلات الكود أو المتغيرات: ارفعها إلى GitHub (`git add .` ثم `git commit -m "..."` ثم `git push`) فيبني Cloudflare Pages الموقع تلقائيًا. تابع التقدم في **Workers & Pages** > مشروعك > **Deployments**.
- بعد تغيير متغيرات البيئة: افتح **Deployments** > النشر الأخير > **Retry deployment** (أو ادفع تعديلًا جديدًا).

---
### أخطاء شائعة
- **صفحة بيضاء بعد النشر**: تأكد من Build command = `npm run build` و Output = `dist`.
- **الصور لا تظهر**: تأكد من تفعيل الوصول العام للـ bucket وصحة `VITE_MEDIA_BASE_URL`.
- **الصوت/الفيديو لا يعمل**: راجع CORS في الخطوة 15.
- **معاينة PDF فارغة على الموبايل**: بعض المتصفحات لا تعرض PDF داخل الصفحة؛ زر "فتح في تبويب جديد" متوفر دائمًا.
