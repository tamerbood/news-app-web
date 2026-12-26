import type { Metadata } from 'next';
import Link from 'next/link';
import DeletionForm from './DeletionForm';

export const metadata: Metadata = {
  title: 'Word Hunt Account Deletion | طلب حذف حساب Word Hunt',
  description: 'Request deletion of Word Hunt game account data.',
  alternates: { canonical: '/privacy/word-hunt/delete' },
};

export default function WordHuntDeletionPage() {
  return (
    <main className="mada-page min-h-screen bg-transparent">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <article className="rounded-2xl bg-white p-5 text-gray-700 shadow-sm sm:p-10">
          <h1 className="text-3xl font-bold text-gray-900">طلب حذف حساب Word Hunt</h1>
          <p className="mt-3 leading-8" lang="ar" dir="rtl">أدخل بريد حساب Mada Alalam المرتبط باللعبة. نتحقق من ملكية الحساب قبل معالجة الطلب. يُفصل حساب اللعبة وتُحذف بيانات الملف والجلسات والأصدقاء والتقدم القابل للتعديل. قد تبقى سجلات معاملات ولعب قيد مراجعة الاحتفاظ. يبقى حساب Mada Alalam المشترك مستقلاً.</p>
          <h2 className="mt-5 text-xl font-bold text-gray-900" lang="en" dir="ltr">Request Word Hunt account deletion</h2>
          <p className="mt-2 leading-7" lang="en" dir="ltr">Enter the email of the Mada Alalam account linked to the game. Ownership is verified before processing. The game account is disconnected and profile, session, friend and mutable progress data is removed. Some transaction and game records remain for retention review. Your shared Mada Alalam account is separate.</p>
          <DeletionForm />
          <p className="mt-5 leading-8">للحسابات الضيفة، استخدم إعدادات اللعبة لطلب الحذف. إذا فقدت الوصول، تواصل معنا عبر البريد دون إرسال كلمات مرور أو رموز شراء. / Guest players can request deletion in game settings. If you have lost access, contact us without sending passwords or purchase tokens.</p>
          <a href="mailto:contact@madaalalam.com?subject=Word%20Hunt%20Account%20Deletion" className="mt-3 inline-block font-semibold text-blue-700 underline" dir="ltr">contact@madaalalam.com</a>
          <p className="mt-5"><Link href="/privacy/word-hunt" className="font-semibold text-blue-700 underline">سياسة الخصوصية / Privacy policy</Link></p>
        </article>
      </div>
    </main>
  );
}
