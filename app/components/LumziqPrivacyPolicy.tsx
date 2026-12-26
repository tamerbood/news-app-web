const sections = [
  {
    en: 'Local creative work',
    ar: 'العمل الإبداعي المحلي',
    enBody: 'LUMZIQ processes photos, designs and collages on your device. Imported images, project files, editing history, assets and preferences may be stored in the app’s local storage. You can use guest mode without an account. When you export or share a file, the destination you choose may handle it under its own privacy policy. Clearing app data or uninstalling may remove local work, so keep independent backups of important files.',
    arBody: 'يعالج LUMZIQ الصور والتصاميم والكولاج على جهازك. قد تُحفظ الصور المستوردة والمشاريع وسجل التعديلات والأصول والتفضيلات في مساحة التطبيق المحلية. يمكنك استخدام وضع الضيف دون حساب. عند تصدير ملف أو مشاركته، قد تتعامل الجهة التي تختارها معه وفق سياسة خصوصيتها. قد يؤدي مسح بيانات التطبيق أو إزالته إلى حذف العمل المحلي، لذا احتفظ بنسخ مستقلة من الملفات المهمة.',
  },
  {
    en: 'Accounts and profile information',
    ar: 'الحساب والملف الشخصي',
    enBody: 'If you create an account or sign in, Firebase Authentication processes your email and sign-in credentials or Google sign-in information, account identifiers and session data. Firebase Realtime Database may store your display name, email, sign-in providers, verification status, profile photo URL and account timestamps. If you choose a custom profile photo, a resized copy is uploaded to your account profile. A Google profile photo URL may be requested to display your avatar.',
    arBody: 'عند إنشاء حساب أو تسجيل الدخول، تعالج Firebase Authentication بريدك وبيانات تسجيل الدخول أو معلومات تسجيل الدخول عبر Google ومعرّفات الحساب وبيانات الجلسة. قد تحفظ Firebase Realtime Database اسم العرض والبريد ومزوّدي تسجيل الدخول وحالة التحقق ورابط صورة الملف الشخصي وتواريخ الحساب. إذا اخترت صورة شخصية مخصصة، تُرفع نسخة مصغرة منها إلى ملف حسابك. وقد يُطلب رابط صورة حساب Google لعرضها.',
  },
  {
    en: 'Optional project synchronization',
    ar: 'مزامنة المشاريع الاختيارية',
    enBody: 'Signed-in Premium users can choose to synchronize project identifiers, names, types, folders, update times and editing metadata with their Firebase account. This metadata may include text entered in a design. The sync feature excludes original project media and local file paths and does not provide a complete backup of images. Guest projects remain separate unless you choose to copy them into your account workspace.',
    arBody: 'يمكن لمستخدمي Premium المسجلين اختيار مزامنة معرّفات المشاريع وأسمائها وأنواعها ومجلداتها وأوقات تحديثها وبيانات التحرير مع حساب Firebase. قد تتضمن هذه البيانات النصوص التي تكتبها في التصميم. تستبعد المزامنة وسائط المشروع الأصلية ومسارات الملفات المحلية، ولا توفر نسخة احتياطية كاملة للصور. تبقى مشاريع الضيف منفصلة ما لم تختر نسخها إلى مساحة حسابك.',
  },
  {
    en: 'Advertising and consent',
    ar: 'الإعلانات والموافقة',
    enBody: 'The free app may show Google AdMob ads. Google and its advertising partners may process advertising or device identifiers, IP address, ad interactions and diagnostic information for ad delivery, measurement, security and, where permitted, personalization. LUMZIQ uses Google’s User Messaging Platform to manage applicable consent choices before requesting ads. Available privacy options can be opened in Settings when required. Premium and temporary ad-free rewards suppress ads while active.',
    arBody: 'قد يعرض التطبيق المجاني إعلانات Google AdMob. قد تعالج Google وشركاؤها معرّفات الإعلان أو الجهاز وعنوان IP وتفاعلات الإعلانات وبيانات التشخيص لتقديم الإعلانات وقياسها وحمايتها، ولتخصيصها حيث يُسمح بذلك. يستخدم LUMZIQ منصة Google لإدارة الموافقات والخيارات المطبقة قبل طلب الإعلانات. تتوفر خيارات الخصوصية في الإعدادات عند الحاجة. يوقف Premium ومكافآت الإعفاء المؤقتة الإعلانات أثناء سريانها.',
  },
  {
    en: 'Purchases and subscription verification',
    ar: 'المشتريات والتحقق من الاشتراك',
    enBody: 'Google Play handles subscription purchases and payment information. LUMZIQ receives product information, purchase status and purchase tokens through Play Billing. Product IDs and purchase tokens are sent over HTTPS to the subscription verification service at api.madaalalam.com to check access. A verified entitlement summary may be cached in secure device storage until expiry. LUMZIQ does not receive your full payment-card details. Manage or cancel subscriptions in Google Play.',
    arBody: 'تتولى Google Play شراء الاشتراكات ومعالجة معلومات الدفع. يستقبل LUMZIQ معلومات المنتجات وحالة الشراء ورموز الشراء عبر Play Billing. تُرسل معرّفات المنتجات ورموز الشراء عبر HTTPS إلى خدمة التحقق من الاشتراكات على api.madaalalam.com للتحقق من صلاحية الوصول. قد يُحفظ ملخص الاستحقاق المتحقق منه في التخزين الآمن للجهاز حتى انتهاء صلاحيته. لا يتلقى LUMZIQ بيانات بطاقة الدفع الكاملة. يمكنك إدارة الاشتراك أو إلغاؤه عبر Google Play.',
  },
  {
    en: 'Permissions and service providers',
    ar: 'الأذونات ومزوّدو الخدمات',
    enBody: 'Photo and file selection, camera capture, saving and sharing use the device permissions or selection interfaces needed for the feature you choose. You can change permissions in Android Settings. Firebase, Google Mobile Ads, Google Play and their service providers may process data under their own policies, including technical diagnostics. Local editing can be used without signing in.',
    arBody: 'يستخدم اختيار الصور والملفات والتصوير والحفظ والمشاركة أذونات الجهاز أو واجهات الاختيار اللازمة للميزة التي تستخدمها. يمكنك تغيير الأذونات من إعدادات Android. قد تعالج Firebase وGoogle Mobile Ads وGoogle Play ومزوّدو خدماتهم بيانات وفق سياساتهم، ومنها بيانات التشخيص التقنية. يمكنك استخدام التحرير المحلي دون تسجيل الدخول.',
  },
  {
    en: 'Support, security and retention',
    ar: 'الدعم والأمان والاحتفاظ',
    enBody: 'If you contact support, we receive the information you choose to include in your message and use it to respond. Do not send passwords, purchase tokens or private images. Account and synced data may remain in Firebase until a deletion request is processed. Local files remain until removed, subject to device backup settings. Limited purchase records may be retained where needed for verification, security, disputes or legal obligations. We use authenticated account access and HTTPS for subscription verification.',
    arBody: 'عند التواصل مع الدعم، نتلقى المعلومات التي تختار تضمينها في رسالتك ونستخدمها للرد. لا ترسل كلمات المرور أو رموز الشراء أو الصور الخاصة. قد تبقى بيانات الحساب والمزامنة في Firebase حتى معالجة طلب الحذف. تبقى الملفات المحلية حتى إزالتها مع مراعاة إعدادات النسخ الاحتياطي للجهاز. قد نحتفظ بسجلات شراء محدودة للتحقق أو الأمان أو تسوية النزاعات أو الالتزامات القانونية عند الحاجة. نستخدم الوصول الموثق للحساب وHTTPS للتحقق من الاشتراكات.',
  },
  {
    en: 'Account and data deletion',
    ar: 'حذف الحساب والبيانات',
    enBody: 'To request deletion of your LUMZIQ account and associated profile and synchronized data, email contact@madaalalam.com with the subject “LUMZIQ Account Deletion Request” and the email associated with your account. You can also start a request from Help & Support → Data & Account Deletion in the app. Support will need to verify account ownership before processing the request. Deletion requests do not automatically erase local projects or cancel Google Play subscriptions. Delete local files separately and manage subscriptions in Google Play. Records required for legitimate legal or security purposes may be retained as applicable.',
    arBody: 'لطلب حذف حساب LUMZIQ وبيانات ملفه الشخصي والبيانات المتزامنة المرتبطة به، أرسل بريدًا إلى contact@madaalalam.com بعنوان «LUMZIQ Account Deletion Request» مع بريد الحساب. يمكنك أيضًا بدء الطلب من المساعدة والدعم ← حذف البيانات والحساب داخل التطبيق. يحتاج الدعم إلى التحقق من ملكية الحساب قبل معالجة الطلب. لا يحذف الطلب المشاريع المحلية تلقائيًا ولا يلغي اشتراكات Google Play. احذف الملفات المحلية بشكل منفصل وأدر اشتراكاتك عبر Google Play. قد يُحتفظ بالسجلات اللازمة لأسباب قانونية أو أمنية مشروعة حيث ينطبق ذلك.',
  },
  {
    en: 'Choices and updates',
    ar: 'خياراتك والتحديثات',
    enBody: 'You can use guest mode, manage device permissions and available ad privacy choices, and contact us about access, correction or deletion requests where applicable. We may update this policy when LUMZIQ or its services change. The revision date on this page will reflect updates.',
    arBody: 'يمكنك استخدام وضع الضيف وإدارة أذونات الجهاز وخيارات خصوصية الإعلانات المتاحة والتواصل معنا بشأن طلبات الوصول أو التصحيح أو الحذف حيث ينطبق ذلك. قد نحدّث هذه السياسة عند تغير LUMZIQ أو خدماته. يوضح تاريخ المراجعة في هذه الصفحة وقت التحديث.',
  },
];

export default function LumziqPrivacyPolicy() {
  return (
    <section id="lumziq-privacy" aria-labelledby="lumziq-privacy-heading" className="border-t border-gray-200 pt-8">
      <h2 id="lumziq-privacy-heading" className="text-2xl font-bold text-gray-900">
        LUMZIQ — Privacy Policy / سياسة الخصوصية
      </h2>
      <p className="mt-3 text-sm text-gray-600">
        Last updated: December 26, 2026 · آخر تحديث 26 ديسمبر 2026
      </p>
      <div lang="en" className="mt-8 text-left" dir="ltr">
        <h3 className="text-xl font-bold text-gray-900">LUMZIQ Privacy Policy</h3>
        <p className="mt-3 leading-7">
          This policy applies to LUMZIQ, the Android photo editing and creative design app
          with package name <strong>com.lumziq.lumziq</strong>.
          Developer contact for privacy inquiries is TAMER OTHMAN at{' '}
          <a className="font-semibold text-blue-600 underline" href="mailto:contact@madaalalam.com">contact@madaalalam.com</a>.
          This section applies specifically to LUMZIQ.
        </p>
        {sections.map((section) => (
          <div key={section.en} id={section.en === 'Account and data deletion' ? 'lumziq-data-deletion' : undefined}>
            <h4 className="mt-6 text-lg font-semibold text-gray-900">{section.en}</h4>
            <p className="mt-3 leading-7">{section.enBody}</p>
            {section.en === 'Account and data deletion' && (
              <a className="mt-3 inline-block font-semibold text-blue-600 underline" href="mailto:contact@madaalalam.com?subject=LUMZIQ%20Account%20Deletion%20Request">
                Request LUMZIQ account deletion
              </a>
            )}
          </div>
        ))}
        <p className="mt-4 leading-7">
          See <a className="text-blue-600 underline" href="https://policies.google.com/privacy">Google’s Privacy Policy</a> and{' '}
          <a className="text-blue-600 underline" href="https://support.google.com/admob/">AdMob information</a> for their practices.
        </p>
      </div>
      <div lang="ar" dir="rtl" className="mt-10 border-t border-gray-200 pt-8 text-right">
        <h3 className="text-xl font-bold text-gray-900">سياسة خصوصية LUMZIQ</h3>
        <p className="mt-3 leading-8">
          تنطبق هذه السياسة على تطبيق LUMZIQ لتحرير الصور والتصميم الإبداعي على Android،
          واسم حزمته <strong dir="ltr">com.lumziq.lumziq</strong>.
          للتواصل بشأن الخصوصية، المطور TAMER OTHMAN عبر{' '}
          <a dir="ltr" className="inline-block font-semibold text-blue-600 underline" href="mailto:contact@madaalalam.com">contact@madaalalam.com</a>.
          يخص هذا القسم تطبيق LUMZIQ تحديدًا.
        </p>
        {sections.map((section) => (
          <div key={section.ar}>
            <h4 className="mt-6 text-lg font-semibold text-gray-900">{section.ar}</h4>
            <p className="mt-3 leading-8">{section.arBody}</p>
            {section.en === 'Account and data deletion' && (
              <a className="mt-3 inline-block font-semibold text-blue-600 underline" href="mailto:contact@madaalalam.com?subject=LUMZIQ%20Account%20Deletion%20Request">
                طلب حذف حساب LUMZIQ
              </a>
            )}
          </div>
        ))}
        <p className="mt-4 leading-8">
          راجع <a className="text-blue-600 underline" href="https://policies.google.com/privacy">سياسة خصوصية Google</a> ومعلومات{' '}
          <a className="text-blue-600 underline" href="https://support.google.com/admob/">AdMob</a>.
        </p>
      </div>
    </section>
  );
}
