import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'DUPE 嘟屁安全交易守則：面交驗貨、不先匯款、防詐騙',
  description:
    'DUPE 嘟屁安全交易守則：平台沒有官方金流綁定，買賣雙方自行聯繫。面交驗貨、不要先匯款、保留對話紀錄，遇到可疑商品請透過聯絡頁面檢舉。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/safety' },
  openGraph: {
    title: 'DUPE 嘟屁安全交易守則：面交驗貨、不先匯款、防詐騙',
    description:
      '面交驗貨、不要先匯款、保留對話紀錄。DUPE 沒有官方金流綁定，交易前先看這篇安全守則。',
    url: 'https://dupe-one.vercel.app/guide/safety',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const RULES = [
  {
    title: '1. 優先面交，當面驗貨再付款',
    body: '約在人多的公開場所，例如捷運站出口，當面檢查商品外觀、功能與配件，確認無誤再付款。預購或代購商品，請先確認等待期與沒買到全額退費的約定。',
  },
  {
    title: '2. 不要先匯款、不要點不明連結',
    body: 'DUPE 沒有官方金流綁定，也不會用簡訊或 LINE 叫你點連結付款。對方要求先匯款、提供銀行帳號驗證或點開陌生連結時，請先停下來，改約面交。',
  },
  {
    title: '3. 保留對話紀錄與匯款憑證',
    body: '價格、商品狀況、面交時間地點，盡量留在 LINE 或電話以外的文字對話裡。萬一發生爭議，這些紀錄就是你向對方求償或報警時的重要依據。',
  },
  {
    title: '4. 檢查賣家是否實名、商品資訊是否完整',
    body: 'DUPE 是實名制平台，賣場有完成實名登錄的賣家相對可信。商品頁面應寫明現貨或預購、含稅或未稅、是否可開發票，資訊越完整，風險越低。',
  },
];

export default function SafetyGuidePage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-10 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-bold tracking-widest text-[#D94F7C]">DUPE 嘟屁・買家指南</p>
        <h1 className="text-2xl font-bold text-[#3B2B33]">安全交易守則：面交驗貨，不先匯款</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          DUPE 嘟屁只做商品展示看板，不提供線上代收金流，買賣雙方自行聯繫、自行約定交易與交付細節。
          交易之前，先把這四條守則看完。
        </p>
      </div>

      <section className="space-y-4">
        {RULES.map((rule) => (
          <article key={rule.title} className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-1">
            <h2 className="text-base font-bold text-[#3B2B33]">{rule.title}</h2>
            <p className="text-sm text-[#8C7680] leading-relaxed">{rule.body}</p>
          </article>
        ))}
      </section>

      <section className="bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl p-5 space-y-2">
        <h2 className="text-base font-bold text-[#3B2B33]">看到可疑商品怎麼辦？</h2>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          價格明顯低於行情、要求先匯款、商品照片與描述對不上，都請先不要交易，
          透過<Link href="/contact" className="text-[#D94F7C] font-medium underline">聯絡與檢舉頁面</Link>告訴我們，我們會協助處理。
        </p>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/" className="px-4 py-2 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-bold rounded-2xl">
          回首頁逛逛
        </Link>
        <Link href="/guide/buyer-message" className="px-4 py-2 border border-[#F3DEE7] bg-white text-sm font-medium rounded-2xl hover:text-[#D94F7C]">
          不知道怎麼問賣家？用詢問訊息產生器 →
        </Link>
        <Link href="/guide/no-fee" className="px-4 py-2 border border-[#F3DEE7] bg-white text-sm font-medium rounded-2xl hover:text-[#D94F7C]">
          了解不抽成是怎麼回事 →
        </Link>
      </div>
    </main>
  );
}
