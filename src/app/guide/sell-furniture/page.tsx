import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手家具怎麼賣才有人買？尺寸、搬運方式與傷痕先寫清｜DUPE 嘟屁',
  description:
    '二手家具買家先看尺寸放不放得下、怎麼搬運、傷痕與異味嚴不嚴重。刊登前寬深高實量、拆裝與電梯樓梯條件寫清、自取或運費誰出先約定、瑕疵特寫誠實揭露，買家不用問就能判斷。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-furniture' },
  openGraph: {
    title: '二手家具怎麼賣才有人買？尺寸、搬運方式與傷痕先寫清',
    description: '寬深高實量、拆裝條件、搬運約定、瑕疵特寫——二手家具刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-furniture',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 寬、深、高實量，型號與材質照抄',
    body: '標題與說明第一行放品牌＋品名（標籤或購買紀錄上的型號照抄），再加寬×深×高公分實量，不要只抄官網尺寸——實品可能因組裝、腳墊或改裝不同。沙發加座深與座高、桌子加桌面厚度與桌下淨高、櫃子加層板可否調整，買家才知道放不放得進家裡與電梯。材質照實寫（實木／貼皮／系統板／金屬／布面或皮面），不確定就寫不確定，不要把貼皮寫成實木；購入年份與使用環境（自宅／辦公室／出租房）一併交代。',
  },
  {
    title: '② 拆裝與搬出條件先寫清',
    body: '家具賣不掉常卡在搬運，不是價格。先寫：可否拆解、拆解後最大單件尺寸、螺絲與零件是否齊全（拆下裝袋拍照）、說明書還在不在；你家是電梯大樓還是公寓樓梯、幾樓、門口與走廊轉彎是否好過。組合家具（桌＋上櫃、床架＋床頭櫃）能分開賣就分開標價與尺寸，買家可單買，也避免整組搬運費嚇跑人。需要兩人搬或特殊工具的，明寫買家需自備人手，不要等到自取當天才發現搬不動。',
  },
  {
    title: '③ 自取、運費與付款方式先約定',
    body: '大型家具運費可能比售價還高，刊登時就寫清三選一：限自取（寫大概區域，不公開完整地址）、賣家可協助叫車運費買家出、可送貨範圍與費用怎麼算。先量三邊合計與重量估運費，再決定售價，不要賣出才發現運費吃掉全部。付款與交付順序先在對話約定並留紀錄：訂金多少、尾款何時付、搬運途中損傷誰負責、買家臨時取消怎麼處理；退換約定寫在說明裡，不要口頭講講。',
  },
  {
    title: '④ 照片照順序拍，傷痕異味誠實揭露',
    body: '照片順序建議：正面全景（旁邊放椅子或捲尺當比例）、側面與背面、桌面／座面近拍、抽屜與門片開合、標籤型號、最後瑕疵特寫。刮痕、凹痕、貼皮翹起、布面污漬、皮面龜裂、五金鬆動、搖晃或異響，逐處特寫並在說明點名位置；有菸味、寵物味或潮濕味照實寫，買家對氣味最敏感，隱瞞必糾紛。用自然光拍，不要用濾鏡修掉傷痕；拍之前擦拭灰塵、清空抽屜，個人物品不要入鏡。',
  },
];

const FAQ = [
  {
    q: '二手家具定價怎麼抓？',
    a: '看同品牌、同尺寸、同狀況「已賣出」的價格，不是別人掛著賣不掉的價格；品牌、材質、傷痕與搬運便利性都會影響，本頁不提供行情數字。DUPE 0 抽成，你定的價格扣掉你負擔的運費就是實拿，定價前先想運費誰出、是否限自取。',
  },
  {
    q: '家具太大、沒電梯，還賣得掉嗎？',
    a: '賣得掉，關鍵是先把條件寫清：可否拆解、拆後最大尺寸、樓層與樓梯寬度、需幾人搬。條件透明，附近自取的買家反而更敢聯繫；條件不寫，買家怕白跑一趟就不問了。',
  },
  {
    q: '有傷痕、污漬或異味，要寫嗎？',
    a: '要，而且特寫拍照＋說明點名位置。傷痕寫清通常只是價格問題，隱瞞被發現就是退貨與糾紛問題；異味（菸、寵物、潮濕）買家到場一聞就知道，先寫反而建立信任。',
  },
  {
    q: '在 DUPE 賣二手家具，平台會抽成或代收嗎？',
    a: 'DUPE 初期零手續費上架、0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。退費依賣家在商品頁明示的承諾（站上口徑為「賣家承諾沒買到 100% 退費」），平台不作保證；保障來自你的尺寸與狀況揭露、搬運約定與對話紀錄。',
  },
];

export default function SellFurniturePage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手家具怎麼賣才有人買？尺寸、搬運方式與傷痕先寫清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手家具買家怕四件事——尺寸放不下、搬不出去、運費比售價高、照片看不出傷與味。
          寬深高實量、拆裝與樓梯電梯條件寫清、自取或運費先約定、瑕疵特寫誠實揭露，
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
          <Link href="/guide/sell-bag" className="text-[#D94F7C] font-medium underline">二手包怎麼賣</Link>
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
          免費開店賣二手家具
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
