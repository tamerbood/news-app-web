'use client';

import { useActionState } from 'react';
import { submitDeletionRequest, type DeletionState } from './actions';

const initial: DeletionState = { status: 'idle' };

export default function DeletionForm() {
  const [state, action, pending] = useActionState(submitDeletionRequest, initial);
  return (
    <form action={action} className="mt-6 space-y-3 rounded-xl border border-slate-200 p-4 sm:p-6">
      <label htmlFor="word-hunt-email" className="block font-semibold text-gray-900">بريد حساب Mada Alalam المرتبط / Linked account email</label>
      <input id="word-hunt-email" name="email" type="email" dir="ltr" autoComplete="email" required maxLength={254} className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-gray-900" />
      <button disabled={pending} type="submit" className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60">
        {pending ? 'جارٍ الإرسال / Sending…' : 'إرسال طلب الحذف / Submit request'}
      </button>
      <div role="status" aria-live="polite" className="text-sm leading-7">
        {state.status === 'invalid' && 'أدخل بريداً إلكترونياً صحيحاً. / Enter a valid email address.'}
        {state.status === 'unavailable' && 'تعذر إرسال الطلب الآن. حاول لاحقاً أو تواصل معنا عبر البريد أدناه. / Unable to submit now. Try again later or email us below.'}
        {state.status === 'received' && 'تم استلام الطلب للمراجعة إذا كان البريد مرتبطاً بحساب اللعبة. قد نطلب التحقق من الملكية. / If the email is linked to a game account, the request was received for review. Ownership verification may be required.'}
      </div>
    </form>
  );
}
