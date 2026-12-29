import Link from 'next/link';

const sections = [
  {
    ar: 'البيانات التي تعالجها اللعبة', en: 'Information the game processes',
    arBody: 'تعالج Word Hunt معرّف اللاعب والجلسات واسم العرض إذا أُضيف، وربط حساب Mada Alalam عند اختياره. تحفظ اللعبة تقدم المراحل والنتائج والعملات والقلوب والإنجازات والمنافسات وقوائم الأصدقاء وتفضيلات الإشعارات وطلبات الدعم. قد تُحفظ بيانات الجلسة وبعض بيانات اللعب على جهازك لتشغيل اللعبة.',
    enBody: 'Word Hunt processes a player identifier, sessions, an optional display name and the link to a Mada Alalam account if you choose to link one. It stores stage progress, results, coins, hearts, achievements, competitions, friends, notification preferences and support reports. Session data and some game data may be stored on your device to run the game.',
  },
  {
    ar: 'استخدام البيانات', en: 'How information is used',
    arBody: 'نستخدم هذه البيانات لتسجيل الدخول وحفظ تقدمك ومزامنته، وتشغيل التحديات والمنافسات وتسوية المكافآت والمشتريات، وحماية الحسابات من إساءة الاستخدام والرد على طلبات الدعم. تظهر معلومات ملفك ونتائجك للآخرين وفق إعدادات الخصوصية والميزات التي تستخدمها.',
    enBody: 'We use this information to sign you in, save and synchronize progress, operate challenges and competitions, settle rewards and purchases, protect accounts against abuse and respond to support requests. Profile and result information may be visible to others according to your privacy settings and the features you use.',
  },
  {
    ar: 'الإعلانات وخيارات الخصوصية', en: 'Advertising and privacy choices',
    arBody: 'قد تعرض اللعبة إعلانات Google AdMob. قد تعالج Google وشركاؤها معرّفات الإعلان أو الجهاز وعنوان IP وتفاعلات الإعلان وبيانات التشخيص لتقديم الإعلانات وقياسها وتأمينها، وللتخصيص حيث يُسمح بذلك. تستخدم اللعبة أدوات Google لخيارات الموافقة حيث تنطبق. يمكنك فتح خيارات خصوصية الإعلانات من إعدادات اللعبة عندما تكون متاحة.',
    enBody: 'The game may display Google AdMob ads. Google and its partners may process advertising or device identifiers, IP addresses, ad interactions and diagnostics to deliver, measure and secure ads, and to personalize them where permitted. The game uses Google consent tools where applicable. Available ad privacy options can be opened in game settings.',
  },
  {
    ar: 'خدمات ألعاب Google Play', en: 'Google Play Games Services',
    arBody: 'على Android، تتصل اللعبة بخدمات ألعاب Google Play للتحقق من حالة اتصال ملف ألعاب Play وإتاحة الاتصال به. تعالج Google بيانات ملف ألعاب Play وفق سياسة خصوصيتها. يبقى حساب Word Hunt وتقدمه مستقلين عن ملف ألعاب Play.',
    enBody: 'On Android, the game connects to Google Play Games Services to check the Play Games profile connection status and allow connection. Google processes Play Games profile data under its privacy policy. The Word Hunt account and progress remain separate from the Play Games profile.',
  },
  {
    ar: 'المشتريات', en: 'Purchases',
    arBody: 'تتولى Google Play معالجة الدفع للمشتريات التي تتم عبرها. ترسل اللعبة معلومات المنتج ورمز الشراء للتحقق من المعاملة، وقد يحتفظ الخادم بمعرّف الطلب وحالة الشراء وسجل منح العناصر لمنع تكرارها. لا تتلقى اللعبة بيانات بطاقة الدفع الكاملة.',
    enBody: 'Google Play handles payment for purchases made through it. The game sends product information and purchase tokens for verification. The server may retain order identifiers, purchase status and grant records to prevent duplicate grants. The game does not receive full payment-card details.',
  },
  {
    ar: 'مشاركة البيانات وحمايتها', en: 'Sharing and protection',
    arBody: 'تُعالج البيانات عبر خوادم اللعبة ومزوّدي الخدمات اللازمين لتشغيلها، بما في ذلك خدمات Google للإعلانات والمشتريات عند استخدامها. تُرسل طلبات الحساب والتحقق عبر اتصال مشفّر في إصدار الإنتاج. قد تخضع خدمات الأطراف الأخرى لسياسات الخصوصية الخاصة بها.',
    enBody: 'Data is processed by the game servers and service providers needed to operate it, including Google services when ads and purchases are used. Account and verification requests use encrypted connections in production. Third-party services may also be subject to their own privacy policies.',
  },
  {
    ar: 'الاحتفاظ وحذف بيانات الحساب', en: 'Retention and account deletion',
    arBody: 'يمكنك طلب حذف حساب Word Hunt من إعدادات اللعبة أو من صفحة طلب الحذف على الويب. بعد تأكيد الهوية يُفصل حساب اللعبة وتُحذف بيانات الملف والجلسات والأصدقاء والتقدم القابل للتعديل. تبقى بعض سجلات المعاملات واللعب للمراجعة وفق متطلبات الأمان والاحتفاظ التي تنطبق عليها. يبقى حساب Mada Alalam المشترك مستقلاً. قد تتطلب إزالة السجلات المتبقية مراجعة إضافية.',
    enBody: 'Request deletion of your Word Hunt account in game settings or on the web. After identity confirmation, the game account is disconnected and profile, session, friend and mutable progress data is removed. Some transaction and game records remain for review under applicable security and retention requirements. The shared Mada Alalam account remains separate. Removal of remaining records may require further review.',
  },
  {
    ar: 'حقوقك والتواصل', en: 'Your rights and contact',
    arBody: 'للاستفسار عن بياناتك أو طلب الوصول إليها أو تصحيحها أو حذفها حيث ينطبق ذلك، راسلنا عبر البريد أدناه. قد نحتاج إلى التحقق من ملكية الحساب. إذا فقدت الوصول إلى حساب ضيف، تواصل معنا واشرح الحالة دون إرسال كلمات مرور أو رموز شراء.',
    enBody: 'For questions or to request access, correction or deletion where applicable, contact us using the email below. We may need to verify account ownership. If you have lost access to a guest account, contact us with a description of the issue. Do not send passwords or purchase tokens.',
  },
];

export default function WordHuntPrivacyPolicy() {
  return (
    <section id="word-hunt-privacy" aria-labelledby="word-hunt-privacy-heading" className="border-t border-gray-200 pt-8 text-gray-700">
      <h2 id="word-hunt-privacy-heading" className="text-2xl font-bold text-gray-900">Word Hunt — سياسة الخصوصية / Privacy Policy</h2>
      <p className="mt-3 text-sm text-gray-500">آخر تحديث / Last updated · 2026-12-26</p>
      <p className="mt-4 leading-8" lang="ar" dir="rtl">تخص هذه السياسة لعبة Word Hunt وخدمات حساب اللعبة المرتبطة بمنصة مدى العالم.</p>
      <p className="mt-2 leading-7" lang="en" dir="ltr">This policy covers Word Hunt and its game-account services connected to Mada Alalam.</p>
      <div className="mt-5 space-y-6">
        {sections.map((section, index) => (
          <div key={section.en} className="rounded-xl border border-slate-200 p-4 sm:p-5">
            <h3 className="text-lg font-bold text-gray-900" lang="ar" dir="rtl">{index + 1}. {section.ar}</h3>
            <p className="mt-2 leading-8" lang="ar" dir="rtl">{section.arBody}</p>
            <h4 className="mt-4 font-semibold text-gray-900" lang="en" dir="ltr">{section.en}</h4>
            <p className="mt-2 leading-7" lang="en" dir="ltr">{section.enBody}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <Link href="/privacy/word-hunt/delete" className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">طلب حذف الحساب / Request deletion</Link>
        <a href="mailto:contact@madaalalam.com?subject=Word%20Hunt%20Privacy" className="font-semibold text-blue-700 underline" dir="ltr">contact@madaalalam.com</a>
      </div>
      <p className="mt-4 text-sm"><a className="text-blue-700 underline" href="https://policies.google.com/privacy">Google Privacy Policy</a> · <a className="text-blue-700 underline" href="https://myadcenter.google.com/">Google ad settings</a></p>
    </section>
  );
}
