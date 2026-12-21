import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '代購退款怎麼約定？買之前先分清四種情境｜DUPE 嘟屁',
  description:
    '代購最怕買不到、買錯、等太久。付款前先跟賣家約定四種情境：還沒買、已經買到、缺貨買不到、收到與描述不符，各自能不能取消、退多少、多久退，寫在對話裡再付款。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/proxy-refund' },
  openGraph: {
    title: '代購退款怎麼約定？買之前先分清四種情境',
    description: '還沒買、已買到、缺貨、描述不符——四種情境先約定，代購不吵架。',
    url: 'https://dupe-one.vercel.app/guide/proxy-refund',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const CASES = [
  {
    when: '① 還沒買（賣家尚未下單採購）',
    rule: '最容易取消。先約定：這時候取消退全額，或扣除已產生的手續費多少，要先講明。',
  },
  {
    when: '② 已經買到（賣家已付款採購）',
    rule: '通常不能因買家改變心意取消，因為賣家已先墊錢買下。能不能轉賣、改買其他商品，要事先約定，不要買了才談。',
  },
  {
    when: '③ 缺貨買不到（賣家採購失敗）',
    rule: '應該退費。先約定：退全額還是扣代購費、幾天內退、退到哪個帳戶。賣家承諾「沒買到全額退費」的，以商品頁標示為準。',
  },
  {
    when: '④ 收到與描述不符（瑕疵、買錯款、假貨疑慮）',
    rule: '先約定：幾天內提出、要附開箱照片或影片、退貨運費誰出、退款還是補寄。收到先拍照留證，再聯繫賣家。',
  },
];

const CHECKS = [
  '最晚什麼時候買到、什麼時候出貨？超過期限能不能取消退費？',
  '缺貨買不到時，退全額還是扣代購費？幾天內退？',
  '已經買到之後，還能不能取消或換款？',
  '價格含不含國際運費、關稅？會不會再追加費用？',
  '收到瑕疵或買錯，怎麼處理？退貨運費誰出？',
  '退款退到哪裡、用什麼方式確認收到？',
];

const FAQ = [
  {
    q: '代購付了錢，賣家說缺貨，錢拿得回來嗎？',
    a: '看付款前的約定。DUPE 商品頁標示「賣家承諾沒買到全額退費」的賣家，買不到就應依承諾退費；平台不經手款項、不代墊退費，所以付款前把「缺貨退多少、幾天退」寫在對話裡，賣家不履行時可向客服申訴並附對話紀錄。',
  },
  {
    q: '代購已經買到了，我改變心意可以取消嗎？',
    a: '通常不行。賣家已經先墊錢採購，取消等於賣家自己吸收庫存。還沒採購前取消最容易，所以下單前先想清楚；真的要取消，越早聯繫賣家越有機會，態度誠懇、不要單方面要求。',
  },
  {
    q: '代購等很久沒出貨怎麼辦？',
    a: '先看付款前約定的最晚出貨日。沒約定的話，禮貌詢問採購與出貨進度並保留對話；超過合理時間又沒下文，透過客服詢問申訴，附商品連結與付款證明（不要附密碼或完整帳號）。',
  },
  {
    q: '在 DUPE 代購，平台會幫我保管錢嗎？',
    a: '不會。DUPE 是商品展示看板，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定。保障來自賣家的退費承諾揭露、你的付款前約定與對話紀錄，所以這頁的四種情境先約定好再付款。',
  },
];

export default function ProxyRefundPage() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return (
    <main className="max-w-3xl mx-auto px-4 py-10 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <div className="space-y-2">
        <p className="text-xs font-bold tracking-widest text-[#D94F7C]">DUPE 嘟屁・買家指南</p>
        <h1 className="text-2xl font-bold text-[#3B2B33]">代購退款怎麼約定？買之前先分清四種情境</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：代購的退款不是出事才談，是付款前就分四種情境約定好——
          還沒買、已經買到、缺貨買不到、收到與描述不符。每一種能不能取消、退多少、多久退，
          寫在對話裡再付款，雙方都安心。
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#3B2B33]">四種情境，先約定再付款</h2>
        <div className="bg-white border border-[#F3DEE7] rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#FFF9F6] text-left">
                <th className="px-4 py-3 font-bold text-[#3B2B33]">情境</th>
                <th className="px-4 py-3 font-bold text-[#3B2B33]">付款前要約定什麼</th>
              </tr>
            </thead>
            <tbody>
              {CASES.map((c) => (
                <tr key={c.when} className="border-t border-[#F3DEE7]">
                  <td className="px-4 py-3 font-bold text-[#3B2B33] align-top">{c.when}</td>
                  <td className="px-4 py-3 text-[#8C7680] leading-relaxed">{c.rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          分界點就是「賣家買了沒」：還沒買，取消容易；已經買到，賣家已墊錢，通常不能取消。
          缺貨買不到則應退費，重點是退多少、幾天退。日本大型代購平台也是這樣把情境寫在最前面，
          不是出事才翻規約。
        </p>
      </section>

      <section className="space-y-4">
        <article className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-2">
          <h2 className="text-base font-bold text-[#3B2B33]">付款前問賣家這 6 句</h2>
          <ul className="text-sm text-[#8C7680] leading-relaxed list-disc pl-5 space-y-1">
            {CHECKS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="text-sm text-[#8C7680] leading-relaxed">
            不知道怎麼開口，用
            <Link href="/guide/buyer-message" className="text-[#D94F7C] font-medium underline">買家詢問訊息產生器</Link>
            組一句禮貌的詢問；賣家的回覆就是你們的約定，截圖保留。
          </p>
        </article>
        <article className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-1">
          <h2 className="text-base font-bold text-[#3B2B33]">在 DUPE，退費責任怎麼算</h2>
          <p className="text-sm text-[#8C7680] leading-relaxed">
            DUPE 不經手款項、不代墊退費，退費是賣家承諾：商品頁標示「賣家承諾沒買到全額退費」的，
            買不到就依承諾退；沒標示的，付款前更要問清四種情境。賣家不履行約定時，
            附對話紀錄與付款證明到
            <Link href="/contact" className="text-[#D94F7C] font-medium underline">客服詢問</Link>
            申訴，平台協助聯繫並依站規處理。先看
            <Link href="/guide/safety" className="text-[#D94F7C] font-medium underline">安全交易守則</Link>
            再付款。
          </p>
        </article>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#3B2B33]">常見問題</h2>
        {FAQ.map((f) => (
          <article key={f.q} className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-1">
            <h3 className="text-sm font-bold text-[#3B2B33]">{f.q}</h3>
            <p className="text-sm text-[#8C7680] leading-relaxed">{f.a}</p>
          </article>
        ))}
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/guide/buyer-message" className="px-4 py-2 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-bold rounded-2xl">
          組一句詢問訊息
        </Link>
        <Link href="/guide/safety" className="px-4 py-2 border border-[#F3DEE7] bg-white text-sm font-medium rounded-2xl hover:text-[#D94F7C]">
          安全交易守則 →
        </Link>
        <Link href="/guide/choose-platform" className="px-4 py-2 text-sm text-[#8C7680] hover:text-[#D94F7C]">
          賣二手平台怎麼選
        </Link>
      </div>
    </main>
  );
}
