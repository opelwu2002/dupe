import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手筆電怎麼賣才有人買？缺點先寫、電池循環、登出帳號初始化｜DUPE 嘟屁',
  description:
    '二手筆電買家最怕買回去才發現電池撐不久、轉軸鬆動、帳號沒登出。刊登前先用陌生人的眼睛逐項檢查，缺點寫在說明最前面，附亮屏與電池狀態畫面，備份後登出所有帳號並初始化，規格與附屬品逐項寫清。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-laptop' },
  openGraph: {
    title: '二手筆電怎麼賣才有人買？缺點先寫、電池循環、登出帳號初始化',
    description: '缺點先寫、亮屏與電池畫面佐證、帳號登出與初始化一行寫明——二手筆電刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-laptop',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 缺點先寫，不要只寫「功能正常」',
    body: '賣家用久了會對小毛病無感，買家十分鐘就發現。刊登前花二十分鐘用陌生人的眼睛檢查：每個連接埠插一遍、鍵盤逐鍵按、轉軸開合看鬆動、風扇聲音、螢幕亮點與烙印、充電器是否正常。找到的缺點寫在說明最前面（例：電池約撐 2 小時、左轉軸略鬆、一個 USB 埠接觸不良）；寫出來的缺點是「特徵」，沒寫的缺點是「糾紛」。沒測過的就誠實寫「未測試」，不要空白帶過。',
  },
  {
    title: '② 規格照抄系統畫面，電池狀態出示截圖',
    body: '標題放品牌型號＋螢幕尺寸＋處理器＋記憶體＋硬碟容量（例：ThinkPad X1 Carbon 14 吋 i7／16GB／512GB），買家才搜得到、比得了。說明附系統資訊畫面截圖核對規格；電池寫循環次數或健康度（Mac 看系統報告的循環使用次數，Windows 可用電池報告），看不到數字就寫實際續航感受，不要估一個好看的數字。序號不要整串公開，面交或出貨前再私下提供核對。',
  },
  {
    title: '③ 備份、登出所有帳號，再初始化',
    body: '順序不能反：先備份文件與照片，再登出 Apple／Microsoft／Google 等所有帳號、解除裝置綁定與尋找裝置功能，最後才恢復原廠設定。帳號沒登出就重置，買家開機可能被啟用鎖定擋住。完成後在說明加一行「已初始化、全帳號登出」，省一輪來回詢問，也讓買家知道你替他想過。',
  },
  {
    title: '④ 照片拍亮屏與連接埠，附屬品逐項點名',
    body: '照片順序：亮屏正面（顯示桌面或系統資訊）、鍵盤與觸控板、左右連接埠近拍、底部與轉軸、瑕疵特寫、電池狀態畫面、附屬品全家福。充電器、線材、滑鼠、原廠盒子有無逐項寫，缺品是僅次於隱藏故障的糾紛來源。退換約定先寫在說明裡（例：功能異常幾天內處理），先講清比事後爭議省事。',
  },
];

const FAQ = [
  {
    q: '二手筆電定價怎麼抓？',
    a: '看同型號、同規格「已賣出」的價格，不是別人掛著賣不掉的價格；電池狀態、缺點多寡、附屬品齊不齊都會影響。缺點誠實寫出來，價格反而好定。DUPE 0 抽成，你定的價格扣掉運費就是實拿，定價前先想運費誰出、寄送如何防撞包裝。',
  },
  {
    q: '電池已經老化，還賣得掉嗎？',
    a: '賣得掉，關鍵是先講。寫明循環次數或實際續航、是否需要插電使用，讓買家自己判斷用途（例如當桌機接螢幕用）。隱瞞電池狀況是二手筆電最常見的糾紛，先寫清楚反而成交快。',
  },
  {
    q: '初始化之後，我的資料還救得回來嗎？',
    a: '救不回來，所以備份要在重置之前做完，並確認文件、照片與瀏覽器書籤都已轉出。重置完成後開機應停在初始設定畫面，這就是可以交給買家的狀態。',
  },
  {
    q: '在 DUPE 賣二手筆電，平台會抽成或代收嗎？',
    a: 'DUPE 初期零手續費上架、0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。保障來自你的缺點揭露、付款前約定與對話紀錄。',
  },
];

export default function SellLaptopPage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手筆電怎麼賣才有人買？缺點先寫、電池循環、登出帳號初始化</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手筆電買家最怕買回去才發現電池撐不久、轉軸鬆動、帳號沒登出開不了機。
          缺點寫在說明最前面、亮屏與電池狀態畫面先出示、登出與初始化一行寫明，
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
          免費開店賣二手筆電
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
