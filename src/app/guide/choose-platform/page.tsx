import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '賣二手平台怎麼選？先算實拿、再看流量與保障｜DUPE 嘟屁',
  description:
    '賣二手不只比抽成：同樣賣 NT$3,000，抽 0%、5%、10% 實拿差多少？運費誰出、買家多不多、交易保障到哪裡，三個基準一次看懂，再決定要不要用不抽成的 DUPE 嘟屁。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/choose-platform' },
  openGraph: {
    title: '賣二手平台怎麼選？先算實拿、再看流量與保障',
    description: '抽成、運費、流量、保障四件事算清楚，賣二手才不會賣了才發現沒賺。',
    url: 'https://dupe-one.vercel.app/guide/choose-platform',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const ROWS = [
  { rate: '0%（DUPE 嘟屁）', fee: 'NT$ 0', keep: 'NT$ 3,000' },
  { rate: '5%', fee: 'NT$ 150', keep: 'NT$ 2,850' },
  { rate: '10%', fee: 'NT$ 300', keep: 'NT$ 2,700' },
];

const FAQ = [
  {
    q: '賣二手平台抽成低，就一定比較好嗎？',
    a: '不一定。抽成決定你實拿多少，但買家多不多決定賣不賣得掉。抽成低但沒人看，商品放著也是零；抽成高但很快賣掉，有時反而划算。先用實拿金額比一次，再看你的商品在那個平台有沒有同類買家。',
  },
  {
    q: '運費會不會把抽成省下的錢吃掉？',
    a: '會。如果刊登寫「含運」，運費就是從你的實拿裡出。實拿＝售價－平台抽成－你負擔的運費。重物、大件商品尤其要先算，面交可以把這筆省下來。',
  },
  {
    q: 'DUPE 嘟屁不抽成，交易保障是什麼？',
    a: 'DUPE 是商品展示看板，平台不經手款項、不代墊退費，買賣雙方直接聯繫、自行約定交易方式。退費是賣家承諾，平台要求揭露並協助申訴。想要平台代收金流與補償的賣家，要把這點算進選擇裡。',
  },
  {
    q: '可以同時在兩個平台刊登嗎？',
    a: '可以，很多賣家這樣做：流量大的平台放主力商品，不抽成的平台多一個曝光。記得賣掉後兩邊都要下架，避免買家詢問已售出的商品。',
  },
];

export default function ChoosePlatformPage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">賣二手平台怎麼選？先算實拿、再看流量與保障</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：不要只比抽成。用三個基準選——①賣掉後實拿多少 ②買家多不多、賣不賣得掉
          ③交易保障到哪裡、出了事誰負責。三個都看過，再決定商品放哪裡。
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#3B2B33]">基準一：實拿金額，同價賣出差多少</h2>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          以售價 NT$3,000 為例（不含運費），抽成不同，進口袋的錢就不同：
        </p>
        <div className="bg-white border border-[#F3DEE7] rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#FFF9F6] text-left">
                <th className="px-4 py-3 font-bold text-[#3B2B33]">平台抽成</th>
                <th className="px-4 py-3 font-bold text-[#3B2B33]">被抽走</th>
                <th className="px-4 py-3 font-bold text-[#3B2B33]">賣家實拿</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.rate} className="border-t border-[#F3DEE7]">
                  <td className="px-4 py-3 text-[#8C7680]">{r.rate}</td>
                  <td className="px-4 py-3 text-[#8C7680]">{r.fee}</td>
                  <td className="px-4 py-3 font-bold text-[#3B2B33]">{r.keep}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          還有一個常被漏掉的：運費。刊登寫「含運」，運費就從實拿裡扣——
          <strong className="text-[#3B2B33]">實拿＝售價－抽成－你負擔的運費</strong>。
          重物、大件先算這條，雙北面交可以直接省下運費。用
          <Link href="/fee-calculator" className="text-[#D94F7C] font-medium underline">抽成試算</Link>
          把你自己的價格算一次最準。
        </p>
      </section>

      <section className="space-y-4">
        <article className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-1">
          <h2 className="text-base font-bold text-[#3B2B33]">基準二：買家多不多，賣不賣得掉</h2>
          <p className="text-sm text-[#8C7680] leading-relaxed">
            抽成再低，沒人看就是賣不掉；流量大的平台抽得多，但可能很快成交。
            選之前先搜尋你想賣的品類：同類商品多不多、最近有沒有成交、價格帶落在哪。
            偶爾賣一兩件閒置，選買家多的；長期固定賣、品類明確的，
            不抽成平台多一個曝光、實拿全保留，兩個平台同時刊登也可以，賣掉記得兩邊都下架。
          </p>
        </article>
        <article className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-1">
          <h2 className="text-base font-bold text-[#3B2B33]">基準三：保障到哪裡，出了事誰負責</h2>
          <p className="text-sm text-[#8C7680] leading-relaxed">
            有代收金流的平台，買家付款先進平台、確認收貨才撥款，爭議時平台能介入；
            代價就是抽成。DUPE 嘟屁不經手款項、不代墊退費，買賣雙方直接聯繫、自行約定，
            退費是賣家承諾、平台要求揭露並協助申訴——所以在 DUPE 賣東西，
            店家介紹寫清楚、面交驗貨、保留對話紀錄，就是你的保障。
            先看<Link href="/guide/safety" className="text-[#D94F7C] font-medium underline">安全交易守則</Link>再刊登。
          </p>
        </article>
        <article className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-1">
          <h2 className="text-base font-bold text-[#3B2B33]">一句話幫你選</h2>
          <p className="text-sm text-[#8C7680] leading-relaxed">
            急著賣掉、怕麻煩：選買家多、有金流保障的平台，抽成當廣告費。
            不急、想實拿全保留、願意自己跟買家聯繫：選不抽成的 DUPE，
            先用<Link href="/guide/seller-profile" className="text-[#D94F7C] font-medium underline">店家介紹產生器</Link>
            把賣場寫好，買家才敢聯繫你。兩邊都放也行，記得同步下架。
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
        <Link href="/become-seller" className="px-4 py-2 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-bold rounded-2xl">
          免費成為賣家（0% 抽成）
        </Link>
        <Link href="/guide/no-fee" className="px-4 py-2 border border-[#F3DEE7] bg-white text-sm font-medium rounded-2xl hover:text-[#D94F7C]">
          為什麼可以不抽成 →
        </Link>
        <Link href="/fee-calculator" className="px-4 py-2 text-sm text-[#8C7680] hover:text-[#D94F7C]">
          抽成試算
        </Link>
      </div>
    </main>
  );
}
