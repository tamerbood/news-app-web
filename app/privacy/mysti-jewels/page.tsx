import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mysti Jewels Privacy Policy | سياسة خصوصية Mysti Jewels',
  description: 'Privacy policy for the Mysti Jewels Android game, including ads, purchases, data retention and contact information.',
  alternates: { canonical: '/privacy/mysti-jewels' },
};

const sections = [
  {
    ar: 'من تشمل هذه السياسة',
    en: 'About this policy',
    arBody: 'توضح هذه السياسة كيفية معالجة البيانات عند استخدام لعبة Mysti Jewels على Android، بما في ذلك الخدمات التي تستخدمها اللعبة للإعلانات والمشتريات. للاستفسارات المتعلقة بالخصوصية، يمكنك التواصل معنا عبر البريد في أسفل الصفحة.',
    enBody: 'This policy explains how data is handled when you use Mysti Jewels on Android, including the services used for advertising and purchases. For privacy questions, contact us using the email below.',
  },
  {
    ar: 'بيانات اللعب على الجهاز',
    en: 'Game data on your device',
    arBody: 'تحفظ اللعبة بيانات مثل تقدم المراحل والعملات والعناصر والإعدادات على جهازك لتشغيل اللعبة واستعادة حالتها. قد تحفظ أيضًا سجلًا محليًا لمعرفات مشتريات مشتقة من رموز الشراء وحالة العناصر المملوكة لمنع منحها مرتين. يمكنك حذف بيانات اللعبة المحلية من إعدادات Android، وقد يؤدي ذلك إلى فقدان تقدم غير محفوظ في مكان آخر.',
    enBody: 'The game stores information such as level progress, currency, items and settings on your device to run the game and restore its state. It may also keep a local record of identifiers derived from purchase tokens and owned items to prevent duplicate grants. You can clear local game data in Android settings, which may remove progress that is not saved elsewhere.',
  },
  {
    ar: 'الإعلانات وخيارات الموافقة',
    en: 'Advertising and consent',
    arBody: 'تستخدم اللعبة Google Mobile Ads لعرض الإعلانات. قد تعالج Google وشركاؤها عنوان IP الذي قد يدل على موقع تقريبي، ومعرّفات الجهاز والإعلانات، والتفاعل مع الإعلانات والتطبيق، وبيانات التشخيص. تُستخدم هذه البيانات لعرض الإعلانات وقياسها وتحليل الأداء ومكافحة الاحتيال، وقد تُستخدم لتخصيص الإعلانات حيث تسمح الموافقة والإعدادات والقوانين. تعرض اللعبة خيارات الموافقة عبر أدوات Google عندما تكون مطلوبة. يمكنك تغيير معرّف الإعلانات أو تقييد استخدامه من إعدادات Android، وتتوفر خيارات خصوصية الإعلانات داخل إعدادات اللعبة عندما تكون مطلوبة.',
    enBody: 'The game uses Google Mobile Ads to display ads. Google and its partners may process your IP address, which can indicate an approximate location, device and advertising identifiers, interactions with ads and the app, and diagnostic information. This data is used to deliver and measure ads, analyze performance and prevent fraud. It may also be used for ad personalization where consent, settings and law permit. The game uses Google consent tools when required. You can reset or limit your advertising ID in Android settings. Ad privacy options are available in game settings when required.',
  },
  {
    ar: 'المشتريات وخدمات المنصة',
    en: 'Purchases and platform services',
    arBody: 'تعالج Google Play الدفع للمشتريات داخل اللعبة. تستخدم اللعبة وUnity In-App Purchasing معلومات المنتج وإيصال أو رمز الشراء للتحقق من المعاملة ومنح العناصر واستعادة المشتريات المؤهلة. لا تتلقى اللعبة رقم بطاقتك المصرفية الكامل. قد تعالج خدمات Unity بيانات تقنية مثل معرّفات الجهاز وإصدار النظام وأحداث الجلسة وسجلات الأعطال والأداء وتاريخ الشراء، بحسب الخدمات وإعداداتها.',
    enBody: 'Google Play processes payments for in-game purchases. The game and Unity In-App Purchasing use product information and a receipt or purchase token to verify transactions, grant items and restore eligible purchases. The game does not receive your full payment-card number. Depending on the services and their settings, Unity may process technical information such as device identifiers, operating system attributes, session events, crash logs, performance data and purchase history.',
  },
  {
    ar: 'المشاركة والحماية',
    en: 'Sharing and protection',
    arBody: 'تُعالج البيانات لدى مزوّدي الخدمات مثل Google وUnity بالقدر اللازم لتقديم الخدمات الموضحة أعلاه وفق سياساتهم. تستخدم خدمات الإعلانات والمشتريات اتصالًا مشفّرًا أثناء النقل وفق وثائق مزوّديها. تعتمد حماية البيانات أيضًا على جهازك وإعداداتك. لا توجد وسيلة تخزين أو نقل مضمونة الأمان بالكامل.',
    enBody: 'Service providers such as Google and Unity process data to provide the services described above under their respective policies. Advertising and purchasing services use encryption in transit as described in their documentation. Protection also depends on your device and settings. No method of storage or transmission is completely secure.',
  },
  {
    ar: 'الاحتفاظ والحذف والحقوق',
    en: 'Retention, deletion and rights',
    arBody: 'تبقى بيانات اللعب المحلية على جهازك حتى تحذفها أو تمسح بيانات التطبيق. قد يحتفظ مزوّدو الخدمات ببياناتهم وفق سياساتهم وللأغراض اللازمة لتشغيل الخدمة والأمان والالتزامات القانونية. يمكنك مراسلتنا لطلب الوصول إلى البيانات التي نتحكم بها أو تصحيحها أو حذفها حيث ينطبق ذلك. قد نحتاج إلى التحقق من الطلب، وقد يلزم التواصل مع مزوّد الخدمة بشأن البيانات التي يتحكم بها. لإدارة مشترياتك، استخدم حساب Google Play الخاص بك.',
    enBody: 'Local game data remains on your device until you delete it or clear app data. Service providers may retain data under their policies for service operation, security and legal obligations. You may contact us to request access, correction or deletion of data we control where applicable. We may need to verify your request. For data controlled by a provider, you may need to contact that provider. Manage purchases through your Google Play account.',
  },
  {
    ar: 'التواصل وتحديث السياسة',
    en: 'Contact and updates',
    arBody: 'لأي سؤال أو طلب متعلق بالخصوصية، راسلنا على contact@madaalalam.com. لا ترسل كلمات مرور أو رموز شراء في رسالتك. قد نحدّث هذه السياسة عند تغيير اللعبة أو خدماتها، وسنغيّر تاريخ التحديث في أعلى الصفحة.',
    enBody: 'For privacy questions or requests, email contact@madaalalam.com. Do not send passwords or purchase tokens in your message. We may update this policy as the game or its services change and will update the date shown above.',
  },
];

export default function MystiJewelsPrivacyPage() {
  return (
    <main className="mada-page min-h-screen bg-transparent">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <article className="rounded-2xl bg-white p-5 text-gray-700 shadow-sm sm:p-10">
          <h1 className="text-3xl font-bold text-gray-900">Mysti Jewels — Privacy Policy</h1>
          <p className="mt-2 text-2xl font-bold text-gray-900" lang="ar" dir="rtl">سياسة خصوصية Mysti Jewels</p>
          <p className="mt-3 text-sm text-gray-500">Last updated / آخر تحديث · 2026-12-29</p>
          <div className="mt-8 space-y-6">
            {sections.map((section, index) => (
              <section key={section.en} className="rounded-xl border border-slate-200 p-4 sm:p-5">
                <h2 className="text-lg font-bold text-gray-900" lang="ar" dir="rtl">{index + 1}. {section.ar}</h2>
                <p className="mt-3 leading-8" lang="ar" dir="rtl">{section.arBody}</p>
                <h3 className="mt-4 font-semibold text-gray-900" lang="en">{index + 1}. {section.en}</h3>
                <p className="mt-2 leading-7" lang="en">{section.enBody}</p>
              </section>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-blue-700 underline">
            <a href="mailto:contact@madaalalam.com?subject=Mysti%20Jewels%20Privacy">Privacy contact</a>
            <a href="https://policies.google.com/privacy">Google privacy policy</a>
            <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Unity privacy policy</a>
            <a href="https://myadcenter.google.com/">Google ad settings</a>
          </div>
        </article>
      </div>
    </main>
  );
}
