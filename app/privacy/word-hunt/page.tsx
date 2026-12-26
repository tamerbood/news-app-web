import type { Metadata } from 'next';
import WordHuntPrivacyPolicy from '../WordHuntPrivacyPolicy';

export const metadata: Metadata = {
  title: 'Word Hunt Privacy Policy | سياسة خصوصية Word Hunt',
  description: 'Word Hunt privacy policy and account deletion information in Arabic and English.',
  alternates: { canonical: '/privacy/word-hunt' },
};

export default function WordHuntPrivacyPage() {
  return (
    <main className="mada-page min-h-screen bg-transparent">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <article className="rounded-2xl bg-white p-5 shadow-sm sm:p-10">
          <h1 className="sr-only">Word Hunt Privacy Policy</h1>
          <WordHuntPrivacyPolicy />
        </article>
      </div>
    </main>
  );
}
