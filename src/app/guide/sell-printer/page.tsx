import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手印表機怎麼賣才有人買？噴嘴檢查、進紙與墨水殘量先寫清｜DUPE 嘟屁',
  description:
    '二手印表機買家先看完整型號、噴嘴檢查印出來有沒有斷線、每個進紙口與掃描影印測過哪些、墨水或碳粉型號與殘量顯示、電源線與紙匣齊不齊。刊登前通電、印字、進紙、讀取、連線分開確認，已確認與未確認分開寫，買家不用問就能判斷。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-printer' },
  openGraph: {
    title: '二手印表機怎麼賣才有人買？噴嘴檢查、進紙與墨水殘量先寫清',
    description: '型號寫全、噴嘴檢查實印一張、進紙掃描連線分開揭露、墨水不換算張數、配件點名與包裝量三邊——二手印表機刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-printer',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 型號寫全：噴墨還是雷射、有沒有掃描，先講清',
    body: '標題先放完整型號，再寫噴墨或雷射、單功能還是多功能複合機、支援紙張尺寸與自動雙面（照原廠標示，查不到就明寫查不到），買家才搜得到。墨水匣或碳粉型號、需要幾色逐項列；旁邊放的墨水盒不一定是這台能用的，先核對型號再寫。製造年份知道就寫、不知道就寫不清楚；序號不要完整公開，照片遮住部分，成交後再私下核對。',
  },
  {
    title: '② 通電不等於印得好：噴嘴檢查實印一張分開寫',
    body: '電源燈亮、螢幕有畫面，不代表印得出來。噴墨機先印噴嘴檢查圖樣，看每一色有沒有斷線或缺色；雷射機印測試頁看有沒有直線、底灰或重影。檢查頁全貌照與有問題的部位特寫照成對拍，寫明確認日期。進紙口逐個測：前面紙匣、後方手送各放普通紙印一張，卡紙或一次進多張就明寫。複合機的掃描、影印與列印分開確認；USB 印得出來不等於 Wi-Fi 也正常，沒測的功能明寫未確認，不要只寫「功能正常」。本頁不保證任何一台印表機的實際狀況，以賣家刊登當下實測為準。',
  },
  {
    title: '③ 墨水殘量只寫顯示值：不要換算還能印幾張',
    body: '機身顯示的墨水或碳粉殘量只寫「確認當下顯示約幾成」，不要換算成還能印幾張——印照片與印文字耗墨差很多，換算就是糾紛來源。裝的是原廠、副廠還是填充墨水，分辨得出來就寫、分辨不出來就明寫不清楚，不要把看不清標示的墨水寫成原廠。電源線、USB 線、紙匣、輸出托盤、原廠盒、說明書逐項列有或沒有；缺紙匣這種小事最容易變糾紛，先寫清反而好賣。',
  },
  {
    title: '④ 照片照順序拍、清除連線資料、包裝先量三邊',
    body: '照片順序：正面全貌、噴嘴檢查或測試頁、紙匣與原稿台、背面端子、型號標籤（序號遮部分）、瑕疵特寫，最後配件全家福。交出前依原廠說明清除 Wi-Fi 連線、通訊錄與雲端列印帳號連結，不要把家裡網路設定一起送人。寄送前先把包裝後長寬高三邊量出來，再約定寄送方式與運費由誰付；噴墨機運送前依原廠說明固定墨車與紙匣、避免漏墨，紙箱內四周加緩衝不晃動。能面交當場印一張檢查頁更好。退換約定先寫在說明裡。',
  },
];

const FAQ = [
  {
    q: '噴嘴檢查有一色斷線，還能賣嗎？',
    a: '能賣，明寫哪一色斷線、檢查頁照片附上，並寫你做過幾次清潔、結果有沒有改善。不要只寫「功能正常」帶過，買家收到印不出顏色，糾紛比少賣一點錢更麻煩。清潔也不要無限重複，依原廠說明操作。',
  },
  {
    q: '只用 USB 印過，Wi-Fi 沒測怎麼辦？',
    a: '明寫「只測 USB 列印，Wi-Fi 與手機列印未確認」就好。測過的範圍寫清楚，比寫「全部正常」更可信；買家需要無線列印，會自己判斷要不要先問你。',
  },
  {
    q: '墨水還剩一半，可以寫還能印很多張嗎？',
    a: '不要換算。只寫確認當下的殘量顯示與墨水型號、原廠或副廠。印的內容與設定不同，耗墨量差很多；寫死張數，買家印不到就會來爭。',
  },
  {
    q: '在 DUPE 賣二手印表機，平台會抽成或代收嗎？',
    a: 'DUPE 0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。賣家承諾沒買到 100% 退費，退費由賣家依承諾處理；印表機狀況以賣家實測揭露為準，平台不保證個別商品狀況。',
  },
];

export default function SellPrinterPage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手印表機怎麼賣才有人買？噴嘴檢查、進紙與墨水殘量先寫清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手印表機買家怕的不是外殼小刮傷，是通電了卻印不出顏色、常用進紙口卡紙、墨水型號對不上。
          型號寫全、噴嘴檢查實印一張、進紙掃描連線分開確認、沒測就明寫未確認、墨水不換算張數、包裝先量三邊，
          買家不用問就能判斷，成交自然快，也少糾紛。
          DUPE 0 抽成、平台不經手款項，賣家承諾沒買到 100% 退費。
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
          五格填好；同樣講究實測揭露的
          <Link href="/guide/sell-monitor" className="text-[#D94F7C] font-medium underline">二手螢幕怎麼賣</Link>
          與
          <Link href="/guide/sell-laptop" className="text-[#D94F7C] font-medium underline">二手筆電怎麼賣</Link>
          也可參考，買家才敢聯繫你。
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
          免費開店賣二手印表機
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
