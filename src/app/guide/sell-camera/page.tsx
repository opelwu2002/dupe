import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手相機怎麼賣才有人買？快門數、感光元件與鏡頭狀況先寫清｜DUPE 嘟屁',
  description:
    '二手相機買家先看型號與快門數、感光元件有沒有塵點、鏡頭有沒有霉霧刮傷、配件齊不齊。刊登前快門數誠實寫（查不到就明寫查不到）、小光圈拍白牆看灰塵、燈照鏡頭看霉霧、配件逐項點名、照片正背上底與瑕疵特寫，買家不用問就能判斷。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-camera' },
  openGraph: {
    title: '二手相機怎麼賣才有人買？快門數、感光元件與鏡頭狀況先寫清',
    description: '型號快門數、感光元件與鏡頭分開揭露、配件逐項點名、照片順序與交貨前清理——二手相機刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-camera',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 型號寫全、快門數誠實寫，查不到就明寫查不到',
    body: '標題先放完整型號，再寫是單機身還是含鏡頭，買家才搜得到、也不會誤會。快門數像汽車里程，是買家判斷機身使用程度的第一個數字：有些機身選單裡看得到，有些要用原廠軟體或未修圖的照片檔讀取，查到多少就寫多少，並註明查詢方式與日期。查不到就明寫「快門數查不到」，不要用購買年份或感覺猜一個數字——猜錯比查不到更傷信任。電源、快門釋放、存檔讀卡先實際操作一次，液晶顯示與各按鍵反應正常再寫「功能正常」，沒測的項目就寫沒測。',
  },
  {
    title: '② 感光元件與鏡頭分開揭露：已確認、沒確認分開寫',
    body: '感光元件：用小光圈對白牆或均勻天空拍一張，看畫面有沒有固定位置的灰塵點，樣張直接附在刊登裡，並寫清是「已確認有塵點／已確認未見塵點／沒確認」。不要自己用力擦感光元件，刮傷的代價比送清高得多。鏡頭：用燈從一端照進去、從另一端看前後鏡片，絲狀是霉、整片朦朧是霧、亮線是刮傷；看到就拍照特寫並寫在說明前面，沒看到就寫「燈照範圍內未見霉霧」，不要寫保證完全無霉。機身與鏡頭的狀況分開寫，買家才能分開判斷。快門數與各項狀況都以你刊登當下的實測為準，本頁不保證任何一台相機的實際狀況。',
  },
  {
    title: '③ 配件逐項點名：有、沒有、原廠或副廠都寫清',
    body: '電池（原廠或副廠、幾顆）、充電器（原廠或副廠）、機身蓋、鏡頭前後蓋、背帶、記憶卡附不附、原廠盒與購買單據（盒單）有沒有，逐項列出來，缺的就寫缺。缺充電器或電池是副廠這種小事最容易在成交後變糾紛，先寫清反而好賣。序號不要完整公開，照片裡的序號遮住部分再上傳，成交後再私下提供給買家核對。',
  },
  {
    title: '④ 照片照順序拍、瑕疵給特寫，交貨前先清理',
    body: '照片順序：機身正面、背面（含液晶亮起畫面）、上面、底部，再拍鏡頭前玉、後玉、感光元件白牆樣張，最後配件全家福；刮傷、掉漆、霉霧等瑕疵各給一張特寫，不要只拍好看的角度。交貨前把記憶卡取出（你的照片不要跟著相機走）、重置相機設定、清除 Wi-Fi 與版權姓名、解除與手機 App 的綁定。寄送時機身與鏡頭分開用緩衝材包好再入箱；能面交當場試拍更好。退換約定先寫在說明裡，先講清比事後爭議省事。',
  },
];

const FAQ = [
  {
    q: '快門數查不到，還能賣嗎？',
    a: '能賣，明寫「快門數查不到」就好，再附實拍樣張與功能實測結果讓買家判斷。不要用年份猜數字，買家事後查到落差，糾紛比少賣一點錢更麻煩。',
  },
  {
    q: '鏡頭有霉或起霧，還賣得掉嗎？',
    a: '賣得掉，價格會低一些。用燈照拍下霉霧的位置與程度寫清楚，讓買家判斷是直接用、送清還是當零件。隱瞞霉霧是二手相機最常見的糾紛，先揭露反而成交快。',
  },
  {
    q: '感光元件有灰塵點，要先送清再賣嗎？',
    a: '先用小光圈拍白牆確認塵點程度並附樣張，寫清是已確認還是沒確認。自己不要用力擦拭感光元件；要不要送清、費用怎麼反映在價格裡，由你和買家約定，先揭露比先花錢重要。',
  },
  {
    q: '在 DUPE 賣二手相機，平台會抽成或代收嗎？',
    a: 'DUPE 0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。賣家承諾沒買到 100% 退費，退費由賣家依承諾處理；快門數與相機狀況以賣家實測揭露為準，平台不保證個別商品狀況。',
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手相機怎麼賣才有人買？快門數、感光元件與鏡頭狀況先寫清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手相機買家看得很細，快門數、感光元件塵點、鏡頭霉霧沒寫，
          他就當最壞情況出價或直接跳過。型號快門數誠實寫、感光元件與鏡頭分開揭露、
          配件逐項點名、照片照順序拍，買家不用問就能判斷，成交自然快，也少糾紛。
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
          五格填好；同樣講究盒況配件的
          <Link href="/guide/sell-figure" className="text-[#D94F7C] font-medium underline">二手公仔怎麼賣</Link>
          與講究實測揭露的
          <Link href="/guide/sell-watch" className="text-[#D94F7C] font-medium underline">二手手錶怎麼賣</Link>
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
