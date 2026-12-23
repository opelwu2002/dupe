import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手手機怎麼賣才有人買？電池健康度、登出帳號、恢復原廠先寫清｜DUPE 嘟屁',
  description:
    '二手手機買家最先問電池健康度、有沒有維修過、帳號有沒有登出。刊登前先備份、登出帳號並關閉尋找裝置、恢復原廠設定，說明寫機型容量顏色、電池健康度、維修紀錄與附屬品，買家不用問就能判斷。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-phone' },
  openGraph: {
    title: '二手手機怎麼賣才有人買？電池健康度、登出帳號、恢復原廠先寫清',
    description: '電池健康度先出示、帳號登出與恢復原廠、維修與綁約狀態揭露——二手手機刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-phone',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 先登出帳號、關閉尋找裝置，再恢復原廠設定',
    body: '這是賣手機最重要的一步，順序不能反：先備份照片與資料，再登出 Apple／Google 帳號、關閉「尋找裝置」類功能，最後才恢復原廠設定。帳號沒登出就重置，買家開機可能被啟用鎖定擋住、完全用不了。SIM 卡與記憶卡記得取出，不要跟著手機寄出；行動支付、票證類 App 先在原手機解除綁定。',
  },
  {
    title: '② 電池健康度截圖先出示，買家最在意這個數字',
    body: 'iPhone 在「設定→電池→電池健康度」看最大容量百分比，截圖放進商品照片；Android 多數機型可在電池設定或原廠檢測功能看到電池狀態，看不到就誠實寫「無法顯示電池健康度」並說明續航感受。標題放機型＋容量＋顏色（例：iPhone 13 128GB 藍色），買家才搜得到、比得了。',
  },
  {
    title: '③ 維修、換件、綁約狀態逐項揭露',
    body: '換過螢幕、電池或主機板要寫明在哪裡換的、是不是原廠零件，系統若跳出「非原廠零件」訊息也照實寫。螢幕烙印、亮點、邊框凹痕、鏡頭刮傷逐項寫位置並對應照片。手機若還在電信綁約或分期未繳清，先確認能否正常轉讓使用再刊登，不要賣了才發現買家不能用。',
  },
  {
    title: '④ 照片照順序拍，序號不要整串公開',
    body: '照片順序：正面亮屏、背面、左右邊框、充電孔與按鍵、瑕疵特寫、電池健康度截圖、附屬品全家福（盒子、充電線、保護殼有無逐項寫）。IMEI 與序號不要整串貼在公開說明裡，避免被冒用；面交或出貨前再私下提供給買家核對。退換約定先寫在說明裡（例：功能異常幾天內處理），先講清比事後爭議省事。',
  },
];

const FAQ = [
  {
    q: '二手手機定價怎麼抓？',
    a: '看同機型同容量、同電池健康度區間「已賣出」的價格，不是別人掛著賣不掉的價格。電池健康度、維修紀錄、附屬品齊不齊都會影響。DUPE 0 抽成，你定的價格扣掉運費就是實拿，定價前先想運費誰出。',
  },
  {
    q: '恢復原廠設定後，我的資料還救得回來嗎？',
    a: '救不回來，所以備份一定要在重置之前做完，並確認照片、聯絡人與重要 App 資料都已轉到新手機或雲端。重置完成後開機應停在初始設定畫面，這就是可以交給買家的狀態。',
  },
  {
    q: '買家要求先提供 IMEI 查詢，可以給嗎？',
    a: '可以私下提供給已確認購買意願的買家核對，但不要整串公開貼在商品頁。公開序號可能被冒用申辦或登錄，私下核對、面交當場對照機身與盒子標籤，是比較安全的作法。',
  },
  {
    q: '在 DUPE 賣二手手機，平台會抽成或代收嗎？',
    a: 'DUPE 初期零手續費上架、0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。保障來自你的狀態揭露、付款前約定與對話紀錄。',
  },
];

export default function SellPhonePage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手手機怎麼賣才有人買？電池健康度、登出帳號、恢復原廠先寫清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手手機買家最怕三件事——電池快不行、帳號沒登出開不了機、
          維修過卻沒講。登出與恢復原廠先做、電池健康度截圖先出示、維修與綁約狀態誠實寫，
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
          五格填好；其他品類看
          <Link href="/guide/sell-shoes" className="text-[#D94F7C] font-medium underline">二手鞋怎麼賣</Link>
          與
          <Link href="/guide/sell-bag" className="text-[#D94F7C] font-medium underline">二手包怎麼賣</Link>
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
          免費開店賣二手手機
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
