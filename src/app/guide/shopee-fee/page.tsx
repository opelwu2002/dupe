import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '蝦皮抽成怎麼算？成交手續費、免運專案、金流費一次算清｜DUPE 嘟屁',
  description:
    '蝦皮賣家被抽的不只成交手續費：2026-12-11 新制後，成交手續費＋免運專案＋金流費層層疊加，賣 NT$1,000 實拿多少？促銷檔期再加多少？逐項拆給你看，再對照 DUPE 嘟屁 0% 抽成。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/shopee-fee' },
  openGraph: {
    title: '蝦皮抽成怎麼算？四層費用一次算清',
    description: '成交手續費、免運專案、金流費、活動費逐項拆，賣 NT$1,000 實拿多少先算再定價。',
    url: 'https://dupe-one.vercel.app/guide/shopee-fee',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const LAYERS = [
  {
    name: '① 成交手續費（基本費率）',
    how: '售出金額 × 商品分類費率，依品類與一般賣家／商城身分不同；促銷檔期當天成立的訂單，一般賣家再加 4%、商城再加 5%（參加長期蝦幣回饋可免）。',
  },
  {
    name: '② 免運及進階賣家專案活動服務費',
    how: '全平台賣家都在專案裡：方案一按商品成交金額收 6.5%，方案二每單固定 NT$65（NT$99 以下訂單改按 6.5%）。沒自己報名的，系統會替你加入方案二。',
  },
  {
    name: '③ 金流與系統處理費',
    how: '平台交易金額（含運費）× 2.5%，買家用信用卡、貨到付款等付款方式時由賣家負擔；分期付款另計。',
  },
  {
    name: '④ 自己選的活動費',
    how: '蝦幣回饋（5% 方案收 1.5%、10% 方案收 3.0%，同時參加免運專案降為 2.5%）、預購訂單服務費（備貨 2 天 2%、3 天以上 3%）、站內廣告——沒選就沒有，選了每筆都算。',
  },
];

const FAQ = [
  {
    q: '蝦皮抽成到底是幾 %？',
    a: '沒有單一數字。成交手續費依商品分類與賣家身分不同，還要再加免運專案（6.5% 或每單 NT$65）、金流費 2.5%，促銷檔期與自選活動再往上疊。先到賣家中心查你的分類費率，再把四層逐項加總，才是你真正的抽成。',
  },
  {
    q: '賣 NT$1,000，蝦皮實拿大概多少？',
    a: '以分類基本費率 5%、免運方案一、買家刷卡一次付清的假設為例：成交手續費 NT$50＋免運專案 NT$65＋金流費 NT$25＝NT$140，實拿 NT$860；若訂單落在促銷檔期、又沒參加長期蝦幣回饋，再加 4%（NT$40），實拿變 NT$820。這還沒扣商品成本、包材與廣告費。',
  },
  {
    q: '免運專案可以不參加嗎？',
    a: '依 2026 年的公告，全平台賣家都參與免運及進階賣家專案，沒報名的系統會替你加入方案二（每單 NT$65）。超重、超材、冷藏或虛擬商品等無法參加的情況，要找業務經理或客服處理。',
  },
  {
    q: 'DUPE 嘟屁 0% 抽成，跟蝦皮差在哪？',
    a: 'DUPE 不抽成、平台不經手款項，買賣雙方直接聯繫、自行約定交易與交付，退費是賣家承諾、平台要求揭露並協助申訴。蝦皮的抽成買到的是流量、代收金流與免運標籤。想實拿全保留、多一個曝光，可以兩個平台同時刊登，賣掉記得兩邊都下架。',
  },
];

export default function ShopeeFeePage() {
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
        <p className="text-xs font-bold tracking-widest text-[#D94F7C]">DUPE 嘟屁・賣家指南</p>
        <h1 className="text-2xl font-bold text-[#3B2B33]">蝦皮抽成怎麼算？四層費用一次算清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：蝦皮手續費不是一個百分比，是四層疊起來的。2026-12-11 新制上路後，
          一般賣家一筆非促銷檔期的訂單，通常同時被收成交手續費、免運專案費與金流費；
          只看「成交手續費幾 %」定價，賣掉才發現實拿少一截。下面逐層拆，數字依蝦皮官方公告整理（2026-12 查），
          費率會調整，實際以你的賣家中心與訂單進帳明細為準。
        </p>
      </div>

      <section className="space-y-4">
        {LAYERS.map((l) => (
          <article key={l.name} className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-1">
            <h2 className="text-base font-bold text-[#3B2B33]">{l.name}</h2>
            <p className="text-sm text-[#8C7680] leading-relaxed">{l.how}</p>
          </article>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#3B2B33]">賣 NT$1,000，實拿多少？</h2>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          假設分類基本費率 5%、參加免運方案一、買家刷卡一次付清（各品類費率不同，這是示範算法）：
        </p>
        <div className="bg-white border border-[#F3DEE7] rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#FFF9F6] text-left">
                <th className="px-4 py-3 font-bold text-[#3B2B33]">費用項目</th>
                <th className="px-4 py-3 font-bold text-[#3B2B33]">金額</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-[#F3DEE7]">
                <td className="px-4 py-3 text-[#8C7680]">成交手續費（1,000 × 5%）</td>
                <td className="px-4 py-3 text-[#8C7680]">NT$ 50</td>
              </tr>
              <tr className="border-t border-[#F3DEE7]">
                <td className="px-4 py-3 text-[#8C7680]">免運專案方案一（1,000 × 6.5%）</td>
                <td className="px-4 py-3 text-[#8C7680]">NT$ 65</td>
              </tr>
              <tr className="border-t border-[#F3DEE7]">
                <td className="px-4 py-3 text-[#8C7680]">金流與系統處理費（1,000 × 2.5%）</td>
                <td className="px-4 py-3 text-[#8C7680]">NT$ 25</td>
              </tr>
              <tr className="border-t border-[#F3DEE7]">
                <td className="px-4 py-3 font-bold text-[#3B2B33]">平日合計被抽／實拿</td>
                <td className="px-4 py-3 font-bold text-[#3B2B33]">NT$ 140／NT$ 860</td>
              </tr>
              <tr className="border-t border-[#F3DEE7]">
                <td className="px-4 py-3 text-[#8C7680]">促銷檔期再加 4%（未參加長期蝦幣回饋）</td>
                <td className="px-4 py-3 text-[#8C7680]">再扣 NT$ 40，實拿 NT$ 820</td>
              </tr>
              <tr className="border-t border-[#F3DEE7]">
                <td className="px-4 py-3 text-[#8C7680]">同價在 DUPE 嘟屁刊登（0% 抽成）</td>
                <td className="px-4 py-3 font-bold text-[#3B2B33]">實拿 NT$ 1,000</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          定價記得從「想實拿多少」往回推，不要從售價往下扣；包材、運費誰出、廣告費也要另外算。
          用<Link href="/fee-calculator" className="text-[#D94F7C] font-medium underline">抽成試算器</Link>
          把你自己的價格與費率代進去算一次最準；平台怎麼選，看
          <Link href="/guide/choose-platform" className="text-[#D94F7C] font-medium underline">賣二手平台怎麼選</Link>。
        </p>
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
        <Link href="/become-seller" className="px-4 py-2 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-bold rounded-2xl">
          免費成為賣家（0% 抽成）
        </Link>
        <Link href="/guide/no-fee" className="px-4 py-2 border border-[#F3DEE7] bg-white text-sm font-medium rounded-2xl hover:text-[#D94F7C]">
          為什麼可以不抽成 →
        </Link>
        <Link href="/fee-calculator" className="px-4 py-2 text-sm text-[#8C7680] hover:text-[#D94F7C]">
          抽成試算器
        </Link>
      </div>
    </main>
  );
}
