import LumziqPrivacyPolicy from '../components/LumziqPrivacyPolicy';
import WordHuntPrivacyPolicy from './WordHuntPrivacyPolicy';

export default function PrivacyPolicyPage() {
  return (
    <main className="mada-page min-h-screen bg-transparent">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <div className="rounded-2xl bg-white p-8 shadow-sm md:p-10">
          <h1 className="text-3xl font-bold text-gray-900">
            Privacy Policy
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Last updated: August 26, 2026
          </p>

          <nav aria-label="App-specific privacy policies" className="mt-5 flex flex-wrap gap-3 text-sm">
            <a href="/privacy/fashique" className="font-semibold text-blue-600 underline-offset-4 hover:underline">Fashique privacy / خصوصية Fashique</a>
            <a href="#word-hunt-privacy" className="font-semibold text-blue-600 underline-offset-4 hover:underline">Word Hunt privacy / خصوصية Word Hunt</a>
            <a href="#lumziq-privacy" className="font-semibold text-blue-600 underline-offset-4 hover:underline">
              LUMZIQ privacy / خصوصية LUMZIQ
            </a>
            <a href="#riwaq-pdf-privacy" className="font-semibold text-blue-600 underline-offset-4 hover:underline">
              Riwaq PDF privacy
            </a>
            <a href="#cvmada-privacy" className="font-semibold text-blue-600 underline-offset-4 hover:underline">
              CVMada privacy / خصوصية CVMada
            </a>
            <a href="/privacy/mysti-jewels" className="font-semibold text-blue-600 underline-offset-4 hover:underline">Mysti Jewels privacy / خصوصية Mysti Jewels</a>
          </nav>

          <div className="mt-8 space-y-8 text-gray-700">
            <section>
              <h2 className="text-xl font-bold text-gray-900">
                1. Introduction
              </h2>

              <p className="mt-3 leading-7">
                Welcome to Mada Alalam. We respect your privacy and are
                committed to protecting the information you provide when using
                our website and application.
              </p>

              <p className="mt-3 leading-7">
                This Privacy Policy explains what information we collect or
                process, how we use it, and how we protect it.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900">
                2. Information We Collect
              </h2>

              <p className="mt-3 leading-7">
                When you create or use an account, we may collect:
              </p>

              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Email address</li>
                <li>Password credentials</li>
                <li>Account creation and update information</li>
                <li>Account-related activity, such as favorite articles, followed news sources, sports teams, interests, and article reactions such as likes or dislikes</li>
                <li>Authentication information and account identifiers used to manage your account, including when signing in with Google through Firebase Authentication</li>
              </ul>

              <p className="mt-4 leading-7">
                If you enable notifications, Mada Alalam uses Firebase Cloud
                Messaging (FCM) and may process a device notification token
                and device platform information to deliver notifications to
                your device.
              </p>

              <p className="mt-4 leading-7">
                When you use personalized features, the application may store
                your selected interests, followed sports teams, and article
                reactions such as likes or dislikes in connection with your
                account.
              </p>

              <p className="mt-4 leading-7">
                When you use the weather feature, the application may request
                access to your approximate device location to provide weather
                information relevant to your location.
              </p>

              <p className="mt-4 leading-7">
                Some guest favorites and certain notification-related data may
                be stored locally on your device.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900">
                3. Password Security
              </h2>

              <p className="mt-3 leading-7">
                Your password is not stored as plain text. Passwords are
                securely hashed before being stored in our database.
              </p>

              <p className="mt-3 leading-7">
                You should never share your account password with another
                person.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900">
                4. How We Use Your Information
              </h2>

              <p className="mt-3 leading-7">
                We use the information we collect to:
              </p>

              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Create and manage your account</li>
                <li>Authenticate your account, including Google sign-in through Firebase Authentication</li>
                <li>Provide personalized features based on your selected interests and preferences</li>
                <li>Save and manage your favorite articles</li>
                <li>Manage followed news sources and sports teams</li>
                <li>Record article reactions such as likes or dislikes</li>
                <li>Provide weather information</li>
                <li>Deliver news notifications</li>
                <li>Maintain and improve the application</li>
                <li>Protect the security of our services</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900">
                5. Notifications and Location
              </h2>

              <p className="mt-3 leading-7">
                If you enable notifications, we use Firebase Cloud Messaging
                to deliver news notifications to your device. A device
                notification token may be sent to our server together with
                device platform information for this purpose.
              </p>

              <p className="mt-3 leading-7">
                When you use the weather feature, we may use your approximate
                location to provide weather information relevant to your
                location. You can control notification and location permissions
                through your device settings.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900">
                6. News Content
              </h2>

              <p className="mt-3 leading-7">
                Mada Alalam aggregates news information from third-party news
                sources and RSS feeds.
              </p>

              <p className="mt-3 leading-7">
                News articles, images, trademarks, logos, and other
                third-party content may belong to their respective owners.
              </p>

              <p className="mt-3 leading-7">
                Where available, Mada Alalam provides a link to the original
                article so that users can access the original publisher&apos;s
                website.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900">
                7. Third-Party Services
              </h2>

              <p className="mt-3 leading-7">
                Mada Alalam uses third-party services to provide certain
                features, including Firebase Authentication for account
                authentication, Firebase Cloud Messaging for notifications,
                and services used to provide weather information.
              </p>

              <p className="mt-3 leading-7">
                The application may also display news content, links, and
                YouTube content provided by third parties.
              </p>

              <p className="mt-3 leading-7">
                When you access third-party websites, content, or services
                through Mada Alalam, those services may have their own privacy
                policies and terms of service. Mada Alalam does not control the
                privacy practices of third-party services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900">
                8. Account Data
              </h2>

              <p className="mt-3 leading-7">
                You can update certain account information through your
                account settings.
              </p>

              <p className="mt-3 leading-7">
                You can also request deletion of your account through the
                account deletion feature provided by the application.
              </p>

              <p className="mt-3 leading-7">
                You may also request account deletion through our official
                website if you cannot access your account through the
                application.
              </p>

              <p className="mt-3 leading-7">
                When an account is deleted, associated account data is removed
                from our application database, subject to any technical, legal,
                security, or other legitimate requirements that may require
                limited retention.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900">
                9. Data Security
              </h2>

              <p className="mt-3 leading-7">
                We take reasonable technical and organizational measures to
                protect your information from unauthorized access, alteration,
                disclosure, or destruction.
              </p>

              <p className="mt-3 leading-7">
                However, no internet service can guarantee complete security of
                information transmitted or stored online.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900">
                10. Children&apos;s Privacy
              </h2>

              <p className="mt-3 leading-7">
                Mada Alalam is not intended to knowingly collect personal
                information from children.
              </p>

              <p className="mt-3 leading-7">
                If you believe that a child has provided personal information
                to us, please contact us so that we can review and take
                appropriate action.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900">
                11. Changes to This Privacy Policy
              </h2>

              <p className="mt-3 leading-7">
                We may update this Privacy Policy from time to time to reflect
                changes to our services, technology, or legal requirements.
              </p>

              <p className="mt-3 leading-7">
                Any updated version will be published on this page with a
                revised &quot;Last updated&quot; date.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900">
                12. Contact Us
              </h2>

              <p className="mt-3 leading-7">
                If you have questions about this Privacy Policy or how your
                information is handled, you can contact us through our
                official website:
              </p>

              <a
                href="https://madaalalam.com/contact"
                className="mt-3 inline-block font-semibold text-blue-600 hover:text-blue-800"
              >
                https://madaalalam.com/contact
              </a>

              <p className="mt-3 leading-7">
                You may also contact us using the support email address
                provided on our Contact Us page.
              </p>
            </section>
            {/* App-specific policy: this section is an addition; Mada Alalam policy above remains unchanged. */}
            <section className="border-t border-gray-200 pt-8" id="riwaq-pdf-privacy">
              <h2 className="text-2xl font-bold text-gray-900">
                13. Riwaq PDF — App-Specific Privacy Policy
              </h2>

              <p className="mt-3 text-sm text-gray-500">
                Last updated for Riwaq PDF: October 11, 2026
              </p>

              <p className="mt-4 leading-7">
                This section applies specifically to Riwaq PDF (Android),
                package name <strong>com.riwaq.riwaq_pdf</strong>. The sections
                above describe Mada Alalam&apos;s news and website services.
                Features described there, such as news personalization,
                weather, and news notifications, should not be understood
                as features of Riwaq PDF merely because both services share
                this privacy-policy page.
              </p>

              <h3 className="mt-6 text-lg font-semibold text-gray-900">
                13.1. Documents and On-Device Processing
              </h3>
              <p className="mt-3 leading-7">
                Riwaq PDF is designed to open, create, scan, convert, edit,
                organize, and analyze documents on your Android device.
                PDF processing and OCR (including supported Arabic and English
                text recognition) are performed locally. Document contents,
                scanned pages, and extracted OCR text are not uploaded to our
                servers as part of normal document processing.
              </p>
              <p className="mt-3 leading-7">
                The app may keep locally stored files, temporary working
                copies, thumbnails, recent-file references, preferences,
                and editing drafts as needed for the features you use.
                If you choose to share, export, or print a document,
                the destination app, printer, or service you select may
                receive that document at your direction.
              </p>

              <h3 className="mt-6 text-lg font-semibold text-gray-900">
                13.2. Camera, Photos, and File Access
              </h3>
              <p className="mt-3 leading-7">
                The document scanner uses the camera when you choose to scan.
                Riwaq PDF may also request access to photos or documents
                that you select or authorize through Android&apos;s file and
                photo selection interfaces. These permissions are used for
                scanning, importing, processing, saving, and sharing files.
                You can manage applicable permissions in Android settings.
              </p>

              <h3 className="mt-6 text-lg font-semibold text-gray-900">
                13.3. Advertising and Consent
              </h3>
              <p className="mt-3 leading-7">
                The free version of Riwaq PDF may show advertisements
                delivered by Google AdMob. Depending on your device,
                region, consent choices, and applicable settings,
                Google and its advertising partners may process information
                such as advertising identifiers, IP address, device and app
                information, ad interactions, and diagnostic data for ad
                delivery, measurement, security, and, where permitted,
                personalization. Consent options may be presented through
                Google&apos;s consent-management tools where required.
              </p>
              <p className="mt-3 leading-7">
                A qualifying active Premium subscription is intended to
                remove ads within Riwaq PDF. You can review Google&apos;s
                data practices in its{' '}
                <a
                  href="https://policies.google.com/privacy"
                  className="font-semibold text-blue-600 hover:text-blue-800"
                >
                  Privacy Policy
                </a>
                {' '}and{' '}
                <a
                  href="https://policies.google.com/technologies/ads"
                  className="font-semibold text-blue-600 hover:text-blue-800"
                >
                  advertising information
                </a>
                .
              </p>

              <h3 className="mt-6 text-lg font-semibold text-gray-900">
                13.4. Premium Subscriptions and Purchases
              </h3>
              <p className="mt-3 leading-7">
                If you choose a Premium subscription, purchases and payments
                are handled by Google Play. We do not receive your complete
                payment-card details from Google Play. To verify a purchase
                and manage Premium access, the app and our subscription
                verification service may process purchase tokens,
                subscription product identifiers, transaction status,
                the application package identifier, and an account or
                entitlement identifier where applicable. Purchase status
                may also be temporarily stored on your device.
              </p>
              <p className="mt-3 leading-7">
                Subscription availability and verification depend on the
                Google Play and app-backend integration enabled for your
                version of Riwaq PDF. Google Play handles payment processing
                under its own policies.
              </p>

              <h3 className="mt-6 text-lg font-semibold text-gray-900">
                13.5. Other Services and Network Access
              </h3>
              <p className="mt-3 leading-7">
                Core document-processing tools are designed for offline use.
                An internet connection may be used for advertising,
                consent management, Google Play billing, and subscription
                validation. Third-party SDKs may process limited technical
                or diagnostic information in accordance with their own
                privacy practices. These connections are separate from
                the local processing of your document contents.
              </p>

              <h3 className="mt-6 text-lg font-semibold text-gray-900">
                13.6. Storage, Retention, and Deletion
              </h3>
              <p className="mt-3 leading-7">
                You can delete documents and drafts that you no longer need.
                Files saved in locations you choose, including shared device
                storage, may remain there after uninstalling Riwaq PDF until
                you delete them. App-private local data is generally managed
                by Android when the app is uninstalled. Purchase-verification
                records, if processed by our service, may be retained as
                necessary to maintain entitlements, resolve disputes,
                prevent misuse, or meet legal obligations.
              </p>

              <h3 className="mt-6 text-lg font-semibold text-gray-900">
                13.7. Your Choices and Privacy Requests
              </h3>
              <p className="mt-3 leading-7">
                You control which documents you select, scan, export, or
                share. You can change device permissions through Android
                settings and manage available ad-privacy options through
                the controls presented to you and your device settings.
                You can contact us to ask questions about personal
                information associated with subscription verification,
                request access or deletion where applicable, or raise
                a privacy concern. Some records may need to be retained
                for legitimate or legal reasons.
              </p>

              <h3 className="mt-6 text-lg font-semibold text-gray-900">
                13.8. Security and Children&apos;s Privacy
              </h3>
              <p className="mt-3 leading-7">
                We aim to protect information processed by Riwaq PDF using
                reasonable safeguards. No software or storage system is
                entirely free from risk. Riwaq PDF is a general-purpose
                document utility; if you believe a child&apos;s personal
                information has been collected improperly in connection
                with the app, please contact us.
              </p>

              <h3 className="mt-6 text-lg font-semibold text-gray-900">
                13.9. Changes and Contact
              </h3>
              <p className="mt-3 leading-7">
                We may update this Riwaq PDF section to reflect changes
                to the app, its integrations, or applicable requirements.
                The revision date above will be updated when this section
                changes. For Riwaq PDF privacy inquiries, contact{' '}
                <a
                  href="mailto:contact@madaalalam.com"
                  className="font-semibold text-blue-600 hover:text-blue-800"
                >
                  contact@madaalalam.com
                </a>
                .
              </p>
            </section>

            {/* Additive, app-specific CVMada policy. Policies above are preserved. */}
            <section className="border-t border-gray-200 pt-8" id="cvmada-privacy" aria-labelledby="cvmada-privacy-heading">
              <h2 id="cvmada-privacy-heading" className="text-2xl font-bold text-gray-900">
                14. CVMada — App-Specific Privacy Policy / سياسة خصوصية CVMada
              </h2>
              <p className="mt-3 text-sm text-gray-500">
                Last updated for CVMada: October 24, 2026 / آخر تحديث: 24 أكتوبر 2026
              </p>

              <div lang="en">
                <h3 className="mt-6 text-xl font-bold text-gray-900">
                  CVMada Privacy Policy — English
                </h3>
                <p className="mt-3 leading-7">
                  This section applies specifically to CVMada (CV Mada), the Android
                  resume and cover-letter application with package name{' '}
                  <strong>com.mada.cvmada</strong>. It is separate from the Mada
                  Alalam news/website policy and the Riwaq PDF policy above.
                  Features described for those services do not automatically apply
                  to CVMada.
                </p>

                <h4 className="mt-6 text-lg font-semibold text-gray-900">14.1. Documents and Local Processing</h4>
                <p className="mt-3 leading-7">
                  CVMada helps you create and edit resumes and cover letters,
                  extract text from selected PDF, DOCX and image files (including
                  on-device OCR), and export PDF documents. Information you enter
                  or import may include your name, email address, phone number,
                  education, work history, skills and other personal details.
                  Resume and letter content is processed and stored in the
                  app&apos;s private Android storage. The document-editing and
                  import workflow does not normally upload that content to a
                  CVMada server. Template selections, preferences and local
                  recovery data may also be stored on your device.
                </p>

                <h4 className="mt-6 text-lg font-semibold text-gray-900">14.2. Files, Sharing and Backups</h4>
                <p className="mt-3 leading-7">
                  You choose which documents to import, export or share. When
                  you share or save a file outside the app, the selected storage
                  provider, app or recipient may handle that copy under its own
                  privacy practices. A backup exported from CVMada is an
                  <strong> unencrypted JSON file</strong> that may contain personal
                  information, so you should keep it in a secure location.
                </p>

                <h4 className="mt-6 text-lg font-semibold text-gray-900">14.3. Advertising and Consent</h4>
                <p className="mt-3 leading-7">
                  The Android app includes Google Mobile Ads (AdMob) and Google&apos;s
                  User Messaging Platform (UMP) for ads and consent or privacy
                  choices where required. Depending on your region, device and
                  settings, these services and advertising partners may process
                  technical data such as IP addresses, device or advertising
                  identifiers, ad interactions and diagnostics, and may infer
                  approximate location from network information. Applicable
                  privacy options appear in the app when required by UMP.
                  Google&apos;s practices are described in its{' '}
                  <a href="https://policies.google.com/privacy" className="font-semibold text-blue-600 hover:text-blue-800">
                    Privacy Policy
                  </a>.
                </p>

                <h4 className="mt-6 text-lg font-semibold text-gray-900">14.4. Optional Premium Subscriptions</h4>
                <p className="mt-3 leading-7">
                  If you use Google sign-in and a Premium subscription, CVMada
                  uses Google Play Billing and a subscription-verification
                  service. A signed Google identity token, Google Play purchase
                  token, subscription product identifier and entitlement
                  information may be processed to verify your subscription,
                  prevent misuse and maintain access. The verification service
                  may retain your Google account identifier and purchase or
                  subscription records. Verification requests do not include
                  your resume or cover-letter text. Google handles payment-card
                  information; CVMada&apos;s verification request does not include
                  your full payment-card details.
                </p>

                <h4 className="mt-6 text-lg font-semibold text-gray-900">14.5. Storage, Security and Retention</h4>
                <p className="mt-3 leading-7">
                  Local documents are kept in app-private Android storage, and
                  subscription-verification requests use HTTPS. We do not claim
                  that exported backups have separate encryption. Local data
                  remains until deleted by you or removed with the app&apos;s data,
                  subject to Android behavior. Subscription-related server
                  records, where created, may be retained as necessary for
                  entitlement checks, security, disputes or legal obligations.
                  Files you have exported or shared are not automatically
                  deleted when you uninstall CVMada.
                </p>

                <h4 className="mt-6 text-lg font-semibold text-gray-900">14.6. Your Choices and Requests</h4>
                <p className="mt-3 leading-7">
                  You can edit or delete resumes and letters within CVMada.
                  Uninstalling the app or clearing its data generally removes
                  its local private content but does not remove exported copies.
                  You may manage your Premium subscription through Google Play.
                  You may contact us to request information about subscription
                  records, request their correction or deletion where applicable,
                  or raise a privacy concern.
                </p>

                <h4 className="mt-6 text-lg font-semibold text-gray-900">14.7. Changes and Contact</h4>
                <p className="mt-3 leading-7">
                  We may update this CVMada section when the app or its service
                  providers change, and will update the revision date above.
                  For CVMada privacy questions or data requests, contact{' '}
                  <a href="mailto:contact@madaalalam.com" className="font-semibold text-blue-600 hover:text-blue-800">
                    contact@madaalalam.com
                  </a>.
                </p>
              </div>

              <div lang="ar" dir="rtl" className="mt-10 border-t border-gray-200 pt-8 text-right">
                <h3 className="text-xl font-bold text-gray-900">سياسة خصوصية تطبيق CVMada — العربية</h3>
                <p className="mt-3 leading-8">
                  تنطبق هذه السياسة تحديدًا على تطبيق CVMada لإنشاء السير الذاتية
                  والخطابات على Android، واسم حزمته <strong dir="ltr">com.mada.cvmada</strong>.
                  وهي مستقلة عن سياسة موقع وأخبار مدى العالم وسياسة Riwaq PDF
                  أعلاه، ولا تعني مشاركة صفحة الخصوصية أن وظائف تلك التطبيقات
                  أو ممارساتها تنطبق تلقائيًا على CVMada.
                </p>

                <h4 className="mt-6 text-lg font-semibold text-gray-900">14.1. المستندات والمعالجة المحلية</h4>
                <p className="mt-3 leading-8">
                  يتيح CVMada إنشاء السير الذاتية والخطابات وتعديلها، واستخراج النص
                  من ملفات PDF وDOCX والصور التي تختارها، بما في ذلك التعرف الضوئي
                  على النصوص (OCR) على الجهاز، وتصدير ملفات PDF. قد تتضمن البيانات
                  التي تضيفها اسمك وبريدك الإلكتروني ورقم هاتفك وتعليمك وخبراتك
                  ومهاراتك وأي معلومات شخصية أخرى. تُعالج بيانات السير والخطابات
                  وتُحفظ في مساحة التطبيق الخاصة على Android، ولا يرفع مسار التحرير
                  والاستيراد المعتاد محتوى هذه المستندات إلى خادم CVMada.
                  وقد تُحفظ إعداداتك وتفضيلات القوالب وبيانات الاسترداد محليًا أيضًا.
                </p>

                <h4 className="mt-6 text-lg font-semibold text-gray-900">14.2. الملفات والمشاركة والنسخ الاحتياطية</h4>
                <p className="mt-3 leading-8">
                  أنت من يختار الملفات التي يستوردها التطبيق أو يصدرها أو يشاركها.
                  وعند مشاركة ملف أو حفظه خارج التطبيق، قد تتعامل معه خدمة التخزين
                  أو التطبيق أو الجهة التي اخترتها وفق سياسة الخصوصية الخاصة بها.
                  ملف النسخة الاحتياطية المصدّر من CVMada هو ملف JSON
                  <strong> غير مشفّر</strong> وقد يحتوي على بيانات شخصية، لذلك يجب
                  الاحتفاظ به في مكان آمن.
                </p>

                <h4 className="mt-6 text-lg font-semibold text-gray-900">14.3. الإعلانات والموافقة</h4>
                <p className="mt-3 leading-8">
                  يتضمن إصدار Android خدمات Google Mobile Ads (AdMob) وGoogle
                  User Messaging Platform (UMP) لعرض الإعلانات وإدارة الموافقة
                  وخيارات الخصوصية عند الحاجة. وبحسب المنطقة والجهاز والإعدادات،
                  قد تعالج Google وشركاؤها بيانات تقنية مثل عنوان IP ومعرّفات الجهاز
                  والإعلانات والتفاعل والتشخيص، وقد يُستنتج موقع تقريبي من الشبكة.
                  تظهر خيارات خصوصية الإعلانات داخل التطبيق عندما تتطلبها UMP.
                  تخضع ممارسات Google أيضًا لـ{' '}
                  <a href="https://policies.google.com/privacy" className="font-semibold text-blue-600 hover:text-blue-800">
                    سياسة خصوصية Google
                  </a>.
                </p>

                <h4 className="mt-6 text-lg font-semibold text-gray-900">14.4. اشتراكات Premium الاختيارية</h4>
                <p className="mt-3 leading-8">
                  عند استخدام تسجيل الدخول بحساب Google والاشتراك الاختياري في
                  Premium، يستخدم التطبيق Google Play Billing وخدمة للتحقق من
                  الاشتراك. قد تُعالج رموز هوية Google الموقّعة ورموز شراء Google
                  Play ومعرّفات المنتجات ومعلومات صلاحية الاشتراك بغرض التحقق من
                  الاشتراك والحماية من إساءة الاستخدام وتوفير المزايا المدفوعة.
                  وقد تحتفظ خدمة التحقق بمعرّف حساب Google وسجلات الشراء والاشتراك.
                  لا تتضمن طلبات التحقق محتوى سيرتك الذاتية أو خطابك. تعالج Google
                  بيانات بطاقات الدفع، ولا يتضمن طلب التحقق بيانات بطاقتك الكاملة.
                </p>

                <h4 className="mt-6 text-lg font-semibold text-gray-900">14.5. التخزين والأمان والاحتفاظ</h4>
                <p className="mt-3 leading-8">
                  تُحفظ المستندات داخل مساحة التطبيق الخاصة على Android، وتستخدم
                  طلبات التحقق من الاشتراكات اتصالات HTTPS. لا ندّعي وجود تشفير
                  مستقل للنسخ الاحتياطية المصدّرة. تبقى البيانات المحلية حتى تحذفها
                  أو تُحذف بيانات التطبيق وفق سلوك Android. وقد يلزم الاحتفاظ
                  بسجلات الاشتراكات على الخادم، إن أُنشئت، للتحقق من الاستحقاق أو
                  الأمان أو تسوية النزاعات أو الالتزامات القانونية. ولا تُحذف
                  الملفات التي سبق أن صدّرتها أو شاركتها تلقائيًا عند إزالة التطبيق.
                </p>

                <h4 className="mt-6 text-lg font-semibold text-gray-900">14.6. خياراتك وطلبات الخصوصية</h4>
                <p className="mt-3 leading-8">
                  يمكنك تعديل السير والخطابات أو حذفها من داخل CVMada. وتؤدي إزالة
                  التطبيق أو مسح بياناته عادةً إلى حذف ملفاته الخاصة المحلية، لكنها
                  لا تحذف النسخ المصدّرة. يمكنك إدارة اشتراك Premium عبر Google
                  Play. ويمكنك التواصل معنا للاستفسار عن سجلات اشتراكك أو طلب
                  تصحيحها أو حذفها حيثما ينطبق، أو لإبلاغنا بأي مخاوف تتعلق بالخصوصية.
                </p>

                <h4 className="mt-6 text-lg font-semibold text-gray-900">14.7. التحديثات والتواصل</h4>
                <p className="mt-3 leading-8">
                  قد نحدّث سياسة CVMada إذا تغير التطبيق أو مزوّدو خدماته، وسنحدّث
                  تاريخ المراجعة أعلاه. للاستفسارات وطلبات الخصوصية الخاصة بالتطبيق
                  يرجى مراسلتنا على{' '}
                  <a href="mailto:contact@madaalalam.com" dir="ltr" className="inline-block font-semibold text-blue-600 hover:text-blue-800">
                    contact@madaalalam.com
                  </a>.
                </p>
              </div>
            </section>
            <WordHuntPrivacyPolicy />
            <LumziqPrivacyPolicy />
          </div>
        </div>
      </div>
    </main>
  );
}
