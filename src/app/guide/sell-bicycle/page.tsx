import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手腳踏車怎麼賣才有人買？車架尺寸、車況實測與交車方式先寫清｜DUPE 嘟屁',
  description:
    '二手腳踏車買家先看車架尺寸合不合身、煞車變速能不能正常用、怎麼交車。刊登前型號年式尺寸寫清、車況分已確認與沒確認、自取或寄送先約定、傷痕鏽蝕特寫誠實揭露，買家不用問就能判斷。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-bicycle' },
  openGraph: {
    title: '二手腳踏車怎麼賣才有人買？車架尺寸、車況實測與交車方式先寫清',
    description: '型號尺寸、車況實測、交車約定、傷痕特寫——二手腳踏車刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-bicycle',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 型號、年式、車架尺寸先寫清',
    body: '標題與說明第一行放品牌＋型號（車架或購買紀錄照抄），再加年式、輪徑（20／26／27.5／700C 等）與車架尺寸，建議身高照原廠建議寫、沒有就寫實量跨高。車架號碼不要公開完整，遮住中段只留頭尾，交車時再當面核對。改裝過的零件（輪組、座墊、把手、燈具）逐項點名、原廠件還在不在一併寫；購入年份、主要用途（通勤／運動／買菜）與停放環境（室內／騎樓／戶外）交代清楚，買家才估得出耗損。',
  },
  {
    title: '② 車況分「已確認」與「沒確認」實測',
    body: '不要只寫「功能正常」。逐項實測並分開寫：煞車捏不捏得住、變速每一檔跳不跳、輪胎胎紋與是否龜裂漏氣、鏈條與齒盤鏽蝕、輪圈是否偏擺、避震與座管能否調整。試騎過就寫試騎感受；沒試的（例如電動輔助電池續航、碼表感應）明寫沒確認，不要把「燈會亮」寫成「電池健康」。最近一次保養或換過的耗材（內外胎、煞車皮、鏈條）有紀錄就寫日期，沒有就寫不知道。',
  },
  {
    title: '③ 交車方式先決定：面交試騎或拆箱寄送',
    body: '腳踏車體積大，刊登前先決定送法，不要賣出才發現寄不出去。面交優先：寫大概區域（不公開完整地址）、可否試騎、試騎範圍與證件或押金約定先講清。寄送要先拆前輪與踏板、把手轉向、量包裝後三邊合計與重量再估運費，變速器與車架接觸面加緩衝固定，運費誰出、寄送損傷誰負責先在對話約定並留紀錄。電動輔助車型另注意電池寄送限制，先向物流確認再承諾寄送。',
  },
  {
    title: '④ 照片照順序拍，傷痕鏽蝕誠實揭露',
    body: '照片順序建議：側面整車全景（明亮處、背景乾淨）、傳動側近拍（齒盤鏈條後變速）、煞車與輪胎胎紋、把手與座墊、車架標籤與型號、最後傷痕鏽蝕特寫。刮傷、凹痕、漆面剝落、螺絲鏽蝕、輪胎龜裂逐處特寫並在說明點名位置；附屬品（鎖、燈、貨架、擋泥板、說明書、保卡）逐項點名，照片裡出現的東西要跟實際交付一致。用自然光拍，不要用濾鏡修掉鏽痕。',
  },
];

const FAQ = [
  {
    q: '二手腳踏車定價怎麼抓？',
    a: '看同品牌、同型號、同車況「已賣出」的價格，不是別人掛著賣不掉的價格；年式、車架尺寸、耗材新舊與交車便利性都會影響，本頁不提供行情數字。DUPE 0 抽成，你定的價格扣掉你負擔的運費就是實拿，定價前先想面交還是寄送、運費誰出。',
  },
  {
    q: '車架號碼要公開嗎？',
    a: '不要公開完整。刊登只寫遮蔽版（留頭尾、遮中段），交車時當面核對完整號碼，並把購買證明或保卡一併交付，買家日後維修與證明來源都用得上。',
  },
  {
    q: '有鏽蝕、傷痕或待修的地方，要寫嗎？',
    a: '要，而且特寫拍照＋說明點名位置。傷痕寫清通常只是價格問題，隱瞞被發現就是退貨與糾紛問題；煞車、變速這類安全相關項目更要分已確認與沒確認，不要含糊寫「應該沒問題」。',
  },
  {
    q: '在 DUPE 賣二手腳踏車，平台會抽成或代收嗎？',
    a: 'DUPE 初期零手續費上架、0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。退費依賣家在商品頁明示的承諾（站上口徑為「賣家承諾沒買到 100% 退費」），平台不作保證；保障來自你的車況揭露、交車約定與對話紀錄。',
  },
];

export default function SellBicyclePage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手腳踏車怎麼賣才有人買？車架尺寸、車況實測與交車方式先寫清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手腳踏車買家怕四件事——尺寸不合身、車況看不出來、交車方式談不攏、照片看不出傷與鏽。
          型號年式尺寸寫清、車況實測分已確認與沒確認、面交或寄送先約定、傷痕特寫誠實揭露，
          買家不用問就能判斷，成交自然快，也少糾紛。
        </p>
      </div>

      <section className="space-y-4">
        {STEPS.map((s) => (
          <article key={s.title} className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-1">
            <h2 className="text-base font-bold text-[#3B2B33]">{s.title}</h2>
            <p className="text-sm text-[#8C7680] leading-relaxed">{s.body}</p>
          </article>
        ))}
        <p className="text-sm text-[#8C7680] leading-relaxed">
          店家介紹還沒寫好，先用
          <Link href="/guide/seller-profile" className="text-[#D94F7C] font-medium underline">店家介紹產生器</Link>
          五格填好；同樣講究附屬品與狀況揭露的還有
          <Link href="/guide/sell-furniture" className="text-[#D94F7C] font-medium underline">二手家具怎麼賣</Link>
          與
          <Link href="/guide/sell-watch" className="text-[#D94F7C] font-medium underline">二手手錶怎麼賣</Link>
          ，買家才敢聯繫你。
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
          免費開店賣二手腳踏車
        </Link>
        <Link href="/guide/choose-platform" className="px-4 py-2 border border-[#F3DEE7] bg-white text-sm font-medium rounded-2xl hover:text-[#D94F7C]">
          賣二手平台怎麼選 →
        </Link>
        <Link href="/guide/safety" className="px-4 py-2 text-sm text-[#8C7680] hover:text-[#D94F7C]">
          安全交易守則
        </Link>
      </div>
    </main>
  );
}
