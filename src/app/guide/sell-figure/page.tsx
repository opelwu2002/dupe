import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手公仔怎麼賣才有人買？外盒狀態、配件點名與包裝方式先寫清｜DUPE 嘟屁',
  description:
    '二手公仔買家先看是不是正版、盒況與本體狀況、配件齊不齊、寄送會不會壓壞外盒。刊登前廠商系列寫清、開封與否誠實標示、外盒角傷與本體瑕疵特寫、包裝六步先約定，買家不用問就能判斷。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-figure' },
  openGraph: {
    title: '二手公仔怎麼賣才有人買？外盒狀態、配件點名與包裝方式先寫清',
    description: '版本來源、盒況本體、配件點名、包裝寄送——二手公仔刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-figure',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 廠商、系列、版本先寫清，來源誠實標示',
    body: '標題與說明第一行放廠商＋作品名＋角色名（照外盒印刷抄），再加系列、比例或尺寸、發售年份（盒上有寫才寫，沒有就寫不知道）。購買來源交代清楚：專賣店、代理版、日版、景品、扭蛋、一番賞哪一種；未開封、已開封展示、只開盒檢查分別標示，不要把「開過但沒擺」寫成全新。無法確認正版或來源的，明寫無法確認，不要用「應該是正版」含糊帶過；仿品不得冒充正版刊登。',
  },
  {
    title: '② 外盒與本體分開寫：盒況也是價值的一部分',
    body: '收藏買家眼中，外盒不是附屬品，而是商品價值的一部分，角壓傷、凹痕、日曬褪色、透明窗刮傷都要逐處寫位置並特寫。本體另外檢查：塗裝溢色、掉漆、關節鬆緊、站立是否穩定、底座與支撐件是否齊全、長期展示的灰塵與異味（菸味、香氛）誠實揭露。已開封的把本體拿出來在自然光下拍，不要只拍盒子讓買家猜裡面；未開封的寫明不拆封檢查，內部狀況以原廠封裝為準。',
  },
  {
    title: '③ 配件逐項點名，缺件先講不要等買家問',
    body: '替換臉、替換手、武器、特效件、底座、說明書、特典、輸送箱，逐項點名「有／沒有」，照片裡出現的東西要跟實際交付一致。小零件先清點再拍照，缺件、斷件、自行黏補過的地方特寫並寫明修補方式；可動公仔把關節活動範圍與鬆緊寫清，靜態模型寫明是否可拆卸、拆過幾次。整套出售還是單隻出售、是否拆賣，第一行就寫，不要讓買家私訊才知道。',
  },
  {
    title: '④ 包裝寄送先約定：外盒防水、緩衝、固定、易碎標示',
    body: '寄送包裝照六步：先拍外盒現況留紀錄；外盒套防水袋密封（紙盒淋濕就回不來）；整盒包緩衝材；外層紙箱底部先鋪緩衝；放入後四周空隙填滿、搖晃不移動，特別保護盒角與透明窗；封箱後標示易碎品。盒內零件會晃動的，先在說明告知或把本體與配件分開包好再同箱寄。運費誰出、用哪種寄送、寄送損傷怎麼處理，付款前在對話約定並留紀錄；高價或盒況敏感的，面交當面驗盒最省糾紛，寫大概區域即可，不要公開完整地址。',
  },
];

const FAQ = [
  {
    q: '二手公仔定價怎麼抓？',
    a: '看同廠商、同角色、同盒況「已賣出」的價格，不是別人掛著賣不掉的價格；開封與否、盒況、配件齊全度與特典有無都會影響，本頁不提供行情數字。DUPE 0 抽成，你定的價格扣掉你負擔的運費就是實拿，定價前先想面交還是寄送、包裝成本與運費誰出。',
  },
  {
    q: '外盒有角傷、日曬或凹痕，要寫嗎？',
    a: '要，而且特寫拍照＋說明點名位置。盒況寫清通常只是價格問題，隱瞞被發現就是退貨與糾紛問題；收藏買家對盒角與透明窗最敏感，寄送前拍的現況照也能證明損傷是不是運送造成的。',
  },
  {
    q: '不確定是不是正版，可以刊登嗎？',
    a: '可以誠實標示無法確認來源與真偽，讓買家自行判斷，但不得把仿品或來路不明的商品寫成正版、代理版或限定版。來源、購買管道與盒上標示照實寫，寫不出來的就寫不知道。',
  },
  {
    q: '在 DUPE 賣二手公仔，平台會抽成或代收嗎？',
    a: 'DUPE 初期零手續費上架、0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。退費依賣家在商品頁明示的承諾（站上口徑為「賣家承諾沒買到 100% 退費」），平台不作保證；保障來自你的盒況揭露、配件點名、包裝約定與對話紀錄。',
  },
];

export default function SellFigurePage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手公仔怎麼賣才有人買？外盒狀態、配件點名與包裝方式先寫清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手公仔買家怕四件事——版本來源不清楚、盒況與本體看不出來、配件缺了沒講、寄送把外盒壓壞。
          廠商系列寫清、外盒與本體分開揭露、配件逐項點名、包裝寄送先約定，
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
          五格填好；同樣講究配件點名與狀況揭露的還有
          <Link href="/guide/sell-game-console" className="text-[#D94F7C] font-medium underline">二手遊戲主機怎麼賣</Link>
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
          免費開店賣二手公仔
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
