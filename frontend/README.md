This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.




. صفحه تک پست
getPostBySlug با "use cache" و cacheLife.
اگر بک‌اند ۴۰۴ داد، notFound().
نمایش عکس، عنوان، نویسنده، تاریخ.
content را با react-markdown رندر کن و استایلش را با @tailwindcss/typography بده.
برای SEO تابع generateMetadata را بنویس. عنوان و excerpt را از پست بگیر.
۳. صفحه دسته‌ها
/categories/[slug] که پست‌های یک دسته را نشان می‌دهد.
همان کارت و صفحه‌بندی را دوباره استفاده می‌کند.
بک‌اند را چک کن که برای این route هم limit و page دارد.
۴. صفحه لیست همه پست‌ها
/posts با همان PostList.
آن را به src/components/posts منتقل کن تا هر دو صفحه استفاده کنند.
۵. فایل‌های خطا
not-found.tsx برای ۴۰۴.
error.tsx برای خطای بک‌اند.
۶. پنل ادمین

قبل از شروع، یک تصمیم لازم است: توکن JWT را کجا نگه داری. پیشنهاد من کوکی httpOnly است که از سمت سرور Next.js ست می‌شود. مرورگر به آن دسترسی جاوااسکریپتی ندارد و امن‌تر از localStorage است. وقتی به آنجا رسیدی، با هم طراحی می‌کنیم.

ترتیب ساخت:

صفحه login.
محافظت از routeهای /admin.
لیست پست‌ها با همه وضعیت‌ها.
فرم ساخت و ویرایش پست با react-hook-form و zod.
حذف پست.
مدیریت دسته‌ها.

برای content یک textarea ساده با پیش‌نمایش Markdown کافی است.

۷. تازه شدن کش

بعد از انتشار پست باید کش صفحه اصلی پاک شود. این کار با cacheTag و revalidateTag انجام می‌شود. بعد از ساخت پنل ادمین انجامش بده.

۸. تکمیل بک‌اند
فیلد name در ثبت‌نام.
آپلود عکس واقعی، چون الان فقط آدرس نگه می‌داری.
حذف دسته‌ای که پست دارد، که قبلاً هندل کردی.
۹. آماده‌سازی انتشار
فایل .env.example برای فرانت و بک‌اند.
دیتابیس میزبانی‌شده.
origin در CORS را روی آدرس نهایی بگذار.
فرانت را روی Vercel و بک‌اند را روی سرویسی که Node.js بپذیرد منتشر کن.
برای بعد از لیمیت

شروع بعدی: گام ۱. همان گام را تمام کن، بعد صفحه تک پست.
