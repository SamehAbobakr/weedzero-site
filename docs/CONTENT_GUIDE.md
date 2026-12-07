# دليل تحديث المحتوى / Content Guide

كل المحتوى يُدار من **Supabase Dashboard > Table Editor**. التغيير يظهر بعد تحديث الصفحة دون إعادة نشر.

## قواعد عامة
- كل نص له عمودان: `*_ar` و `*_en`. إن تُرك أحدهما فارغًا يظهر الآخر.
- `sort_order` يتحكم بالترتيب (الأصغر أولًا). `is_visible = false` يخفي الصف.
- أي قسم بلا صفوف مرئية يختفي من الموقع تلقائيًا (FAQ، المعرض، المشرف، الوسائط المميزة...).
- روابط الوسائط: رابط كامل `https://...` أو مسار داخل الـ bucket مثل `gallery/photo-01.webp` (يُضاف إليه `VITE_MEDIA_BASE_URL`).
- `is_concept_image = true` يضع تنبيه "رسم تصوري" على الصورة. اجعله false للصور الحقيقية.

## الجداول
| الجدول | ماذا يعرض | ملاحظات |
|---|---|---|
| project_settings | الاسم، الوصف، الجامعة/الكلية/القسم، صورة/فيديو الـ Hero | صف واحد id=1. `is_demo_data=false` يُخفي شريط Demo |
| project_overview | صفحة عن المشروع + معاينة الرئيسية | `slug`: problem, why, solution, robot-idea, objectives, pesticides. معاينة الرئيسية تستخدم problem/solution/robot-idea |
| workflow_steps | مراحل How It Works | 4 مراحل؛ `audio_url` اختياري |
| components | المكونات | `specs` = `[{"label_ar":"..","label_en":"..","value":".."}]`، `images` = `["components/cam-1.webp"]` |
| team_members / supervisors | الفريق / المشرف | الصورة اختيارية (Avatar موحد) |
| timeline_events | الجدول الزمني | `event_date` اختياري |
| gallery_items | المعرض | `category`: components, development, team, testing, videos؛ `media_type`: image/video؛ `thumbnail_url` يستخدم كـ poster للفيديو |
| documents | التوثيق | `file_type`: pdf / image / other؛ `allow_download` |
| challenges | التحديات | `status`: implemented / in_progress / proposed |
| faqs, featured_media | اختياريان | يظهران فقط عند وجود صفوف |

## إزالة بيانات Demo
شغّل `supabase/clear_demo.sql` في SQL Editor (يحذف كل الصفوف ويُطفئ شريط Demo) ثم أضف بياناتك.
