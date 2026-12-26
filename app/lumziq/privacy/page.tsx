import type { Metadata } from 'next';
import LumziqPrivacyPolicy from '../../components/LumziqPrivacyPolicy';

export const metadata: Metadata = {
  title: 'LUMZIQ Privacy Policy | سياسة خصوصية LUMZIQ',
  description: 'Privacy policy and account data requests for the LUMZIQ photo editing app.',
  alternates: { canonical: '/lumziq/privacy' },
  robots: { index: true, follow: true },
};

export default function LumziqPrivacyPage() {
  return (
    <main className="mada-page min-h-screen bg-transparent">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <div className="rounded-2xl bg-white p-8 shadow-sm md:p-10">
          <h1 className="text-3xl font-bold text-gray-900">LUMZIQ Privacy Policy</h1>
          <div className="mt-6 space-y-8 text-gray-700">
            <LumziqPrivacyPolicy />
          </div>
        </div>
      </div>
    </main>
  );
}
