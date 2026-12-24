import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手相機怎麼賣才有人買？快門數、鏡頭霉霧、記憶卡先拔｜DUPE 嘟屁',
  description:
    '二手相機買家最怕快門數不明、鏡頭發霉起霧、感光元件入塵。刊登前先查快門數、用燈照鏡頭前後玉、拍白牆看塵點，缺點寫在說明最前面，附屬品逐項點名，出貨前拔記憶卡並重置設定。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-camera' },
  openGraph: {
    title: '二手相機怎麼賣才有人買？快門數、鏡頭霉霧、記憶卡先拔',
    description: '快門數先查、燈照鏡頭看霉霧、白牆試拍看塵、記憶卡必拔——二手相機刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-camera',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 快門數先查，查不到就誠實寫查不到',
    body: '快門數像汽車里程，是買家判斷機身剩多少壽命的第一個數字。有些機身選單裡看得到，有些要用原廠軟體或未修圖的照片檔讀取；查到就寫在標題或說明第一行（例：快門數約 24,000 次）。查不到不要估一個好看的數字，寫「快門數未知」並附實拍樣張，讓買家自己判斷。',
  },
  {
    title: '② 鏡頭用燈照，霉、霧、刮痕先講',
    body: '用手機燈從鏡頭一端照進去、從另一端看：絲狀的是霉、整片朦朧是霧、亮線是刮痕。找到就拍照並寫在說明最前面，價格反映出來反而好賣；沒找到就寫「燈照範圍內未見霉霧」，不要寫保證完全無霉。感光元件拍一張白牆或天空（小光圈）看有沒有明顯塵點，樣張一起附上。自己不要拆鏡頭或用力擦感光元件，吹球輕吹就好，刮傷比送清貴得多。',
  },
  {
    title: '③ 動作逐項測，附屬品逐項點名',
    body: '開機、快門、對焦（近遠各一次）、變焦、螢幕與按鈕、記憶卡插槽讀寫，逐項測過再寫「已測試」；沒測的寫未測試。電池、充電器、背帶、鏡頭蓋、機身蓋、原廠盒與說明書有無逐項列，缺充電器這種小事最容易變糾紛。標題放品牌型號＋機身或含鏡頭＋快門數，買家才搜得到。',
  },
  {
    title: '④ 出貨前拔記憶卡、重置設定、機身鏡頭分開包',
    body: '記憶卡一定要拔出來，你的照片不要跟著相機走。重置相機設定、清除 Wi-Fi 與版權姓名、解除與手機 App 的綁定。寄送時電池裝在機身內、機身與鏡頭分開用緩衝材包好再入箱；能面交當場試拍更好。退換約定先寫在說明裡，先講清比事後爭議省事。',
  },
];

const FAQ = [
  {
    q: '二手相機定價怎麼抓？',
    a: '看同型號、同快門數區間「已賣出」的價格，不是別人掛著賣不掉的價格；鏡頭霉霧、附屬品齊不齊、電池狀況都會影響。DUPE 0 抽成，你定的價格扣掉運費就是實拿，定價前先想運費誰出、寄送如何防撞包裝。',
  },
  {
    q: '鏡頭有霉，還賣得掉嗎？',
    a: '賣得掉，價格會低一些。把霉的位置與程度拍照寫清楚，讓買家判斷是自己用、送清還是當零件。隱瞞霉霧是二手相機最常見的糾紛，先寫清楚反而成交快。',
  },
  {
    q: '機身和鏡頭一起賣還是分開賣？',
    a: '先查同型號機身、鏡頭分開已賣出的價格合計，再比整組價格；整組省事但買家少，分開可能賣比較好但要寄兩次。不論選哪種，說明裡寫清含不含鏡頭，避免買家誤會。',
  },
  {
    q: '在 DUPE 賣二手相機，平台會抽成或代收嗎？',
    a: 'DUPE 初期零手續費上架、0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。保障來自你的狀態揭露、付款前約定與對話紀錄。',
  },
];

export default function SellCameraPage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手相機怎麼賣才有人買？快門數、鏡頭霉霧、記憶卡先拔</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手相機買家看得很細，快門數、鏡頭霉霧、感光元件塵點沒寫，
          他就當最壞情況出價或直接跳過。快門數先查、燈照鏡頭、白牆試拍、記憶卡先拔，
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
          五格填好；其他 3C 看
          <Link href="/guide/sell-laptop" className="text-[#D94F7C] font-medium underline">二手筆電怎麼賣</Link>
          與
          <Link href="/guide/sell-phone" className="text-[#D94F7C] font-medium underline">二手手機怎麼賣</Link>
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
          免費開店賣二手相機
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
