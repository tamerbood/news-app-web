import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fashique – Fashion Show Privacy Policy | سياسة الخصوصية',
  description: 'Privacy policy for Fashique – Fashion Show, covering game data, advertising, purchases and privacy requests.',
  alternates: { canonical: '/privacy/fashique' },
};

const sections = [
  {
    ar: 'نطاق السياسة', en: 'About this policy',
    arBody: 'تشرح هذه السياسة كيفية التعامل مع البيانات في لعبة Fashique – Fashion Show، بما في ذلك اللعب والإعلانات والمشتريات الاختيارية. للتواصل بشأن الخصوصية استخدم البريد في نهاية الصفحة.',
    enBody: 'This policy explains how data is handled in Fashique – Fashion Show, including gameplay, advertising and optional purchases. For privacy questions, use the email at the end of this page.',
  },
  {
    ar: 'بيانات اللعب على الجهاز', en: 'Game data on your device',
    arBody: 'تحفظ اللعبة تقدمك والعملات والعناصر والإطلالات والإعدادات على جهازك لتشغيل اللعبة واستعادة حالتها. قد يُحفظ سجل محلي للاستحقاقات ومعرّفات مشتقة من رموز الشراء لمنع تكرار منح العناصر. يؤدي مسح بيانات التطبيق إلى حذف البيانات المحلية وقد تفقد تقدمًا غير محفوظ في مكان آخر.',
    enBody: 'The game saves progress, currency, items, outfits and settings on your device to run and restore the game. It may keep a local record of entitlements and identifiers derived from purchase tokens to prevent duplicate grants. Clearing app data removes local data and may erase progress that is not backed up elsewhere.',
  },
  {
    ar: 'الإعلانات وخيارات الموافقة', en: 'Advertising and consent',
    arBody: 'عند تفعيل الإعلانات تستخدم اللعبة Google Mobile Ads. قد تعالج Google وشركاؤها عنوان IP الذي قد يشير إلى موقع تقريبي، ومعرّفات الجهاز والإعلانات، والتفاعل مع التطبيق والإعلانات، وبيانات التشخيص. تُستخدم هذه البيانات لعرض الإعلانات وقياسها وتحليل الأداء ومنع الاحتيال. قد تُستخدم لتخصيص الإعلانات حيث تسمح إعداداتك وموافقتك والقوانين بذلك. تعرض اللعبة خيارات الموافقة وخصوصية الإعلانات عندما تكون مطلوبة. يمكنك أيضًا إدارة معرّف الإعلانات من إعدادات جهازك.',
    enBody: 'When ads are enabled, the game uses Google Mobile Ads. Google and its partners may process IP addresses, which can indicate approximate location, device and advertising identifiers, interactions with the app and ads, and diagnostic data. These are used to deliver and measure ads, analyze performance and prevent fraud. They may be used for personalization where your consent, settings and applicable law permit. The game offers consent and ad privacy options when required. You can also manage your advertising ID in device settings.',
  },
  {
    ar: 'المشتريات والاشتراكات', en: 'Purchases and subscriptions',
    arBody: 'عند تفعيل المشتريات تعالج متاجر التطبيقات الدفع. قد ترسل اللعبة معرّف المنتج ورمز الشراء أو الإيصال ومعرّف الحساب الاختياري إلى خدمة التحقق لاسترجاع المشتريات ومنح الاستحقاقات ومنع الاحتيال. لا تحتاج اللعبة إلى رقم بطاقتك الكامل. يمكنك إدارة اشتراك إزالة الإعلانات أو إلغاؤه من إعدادات الاشتراكات في المتجر. حذف بيانات اللعبة لا يلغي الاشتراك.',
    enBody: 'When purchases are enabled, the app store processes payment. The game may send the product ID, purchase token or receipt and optional account ID to its verification service to validate purchases, restore entitlements and prevent fraud. The game does not need your full card number. Manage or cancel an ad-removal subscription in your store subscription settings. Deleting game data does not cancel a subscription.',
  },
  {
    ar: 'الحساب والمزامنة الاختيارية', en: 'Optional accounts and sync',
    arBody: 'يمكن اللعب دون حساب. إذا استخدمت خدمات الحساب أو المزامنة عند توفرها، فقد تعالج الخدمة اسم المستخدم وتجزئة كلمة المرور ومعرّف الحساب وبيانات تقدم اللعبة التي تختار مزامنتها وسجلات التحقق من المشتريات. تُستخدم هذه البيانات لتسجيل الدخول والمزامنة والتحقق من الاستحقاقات وحماية الخدمة.',
    enBody: 'You can play without an account. If you use account or sync services when available, the service may process your username, password hash, account ID, game progress you choose to sync and purchase verification records. This data is used for sign-in, synchronization, entitlement verification and service security.',
  },
  {
    ar: 'الاحتفاظ بالبيانات وطلبات الحذف', en: 'Retention and deletion requests',
    arBody: 'تبقى البيانات المحلية على جهازك حتى تمسحها. قد تُحتفظ بيانات الحساب والمزامنة ما دام الحساب مستخدمًا، وسجلات المعاملات للمدة اللازمة للتحقق ومنع الاحتيال والالتزامات القانونية. لطلب الوصول إلى بيانات الحساب أو تصحيحها أو حذف الحساب والبيانات المرتبطة به، راسلنا عبر البريد أدناه مع ذكر اسم اللعبة واسم المستخدم إن وجد. قد نطلب التحقق من ملكية الحساب. لا ترسل كلمة المرور أو رموز الشراء. يمكنك إدارة بيانات الإعلانات عبر إعدادات الجهاز وخيارات Google.',
    enBody: 'Local data remains on your device until you clear it. Account and sync data may be retained while the account is in use, and transaction records as needed for verification, fraud prevention and legal obligations. To request access, correction or deletion of your account and associated data, email us below with the game name and your username if applicable. We may need to verify ownership. Do not send passwords or purchase tokens. Manage advertising data through device settings and Google privacy controls.',
  },
  {
    ar: 'تحديثات السياسة', en: 'Policy updates',
    arBody: 'قد نحدّث هذه السياسة عند تغيير اللعبة أو خدماتها. يظهر تاريخ آخر تحديث في أعلى الصفحة.',
    enBody: 'We may update this policy when the game or its services change. The date at the top shows the latest update.',
  },
];

export default function FashiquePrivacyPage() {
  return (
    <main className="mada-page min-h-screen px-4 py-10 sm:px-6">
      <article className="mx-auto max-w-4xl rounded-2xl bg-white p-6 text-gray-800 shadow-sm sm:p-10">
        <header className="border-b border-gray-200 pb-6" dir="rtl">
          <p className="text-sm font-semibold text-blue-700" lang="en" dir="ltr">Fashique – Fashion Show</p>
          <h1 className="mt-2 text-3xl font-bold text-gray-950">سياسة الخصوصية <span lang="en" dir="ltr" className="block text-xl">Privacy Policy</span></h1>
          <p className="mt-3 text-sm text-gray-600">آخر تحديث / Last updated · <time dateTime="2027-01-02">2027-01-02</time></p>
        </header>
        <div className="space-y-8 py-8">
          {sections.map((section, index) => (
            <section key={section.en} aria-labelledby={`section-${index}`}>
              <h2 id={`section-${index}`} dir="rtl" className="text-xl font-bold text-gray-950">{section.ar} <span className="text-base font-semibold text-gray-600" lang="en" dir="ltr">· {section.en}</span></h2>
              <p lang="ar" dir="rtl" className="mt-3 leading-8">{section.arBody}</p>
              <p lang="en" dir="ltr" className="mt-2 leading-7">{section.enBody}</p>
            </section>
          ))}
        </div>
        <aside className="rounded-xl bg-gray-50 p-5" dir="rtl" aria-label="Privacy contact and resources">
          <h2 className="text-xl font-bold">التواصل والموارد / Contact and resources</h2>
          <p className="mt-2"><a className="font-semibold text-blue-700 underline" href="mailto:contact@madaalalam.com?subject=Fashique%20Privacy%20Request" dir="ltr">contact@madaalalam.com</a></p>
          <ul className="mt-3 list-disc space-y-2 pr-5 text-sm">
            <li><a className="text-blue-700 underline" href="https://policies.google.com/privacy">Google Privacy Policy</a></li>
            <li><a className="text-blue-700 underline" href="https://developers.google.com/admob/android/privacy/play-data-disclosure">Google Mobile Ads data disclosure</a></li>
            <li><a className="text-blue-700 underline" href="https://play.google.com/store/account/subscriptions">Google Play subscriptions</a></li>
          </ul>
        </aside>
      </article>
    </main>
  );
}
