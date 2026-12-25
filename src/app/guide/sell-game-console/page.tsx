import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手遊戲主機怎麼賣才有人買？資料移轉、帳號解除、初始化、配件點名｜DUPE 嘟屁',
  description:
    '二手遊戲主機買家最怕還綁著賣家帳號、數位遊戲不能玩、手把漂移沒寫。刊登前先移資料與停自動續訂、連網初始化解除綁定、拔記憶卡、型號版本寫清、配件逐項點名，缺點寫在說明最前面。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-game-console' },
  openGraph: {
    title: '二手遊戲主機怎麼賣才有人買？資料移轉、帳號解除、初始化、配件點名',
    description: '先移資料、停續訂、連網初始化解綁、拔記憶卡、配件逐項點名——二手遊戲主機刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-game-console',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 資料移轉與訂閱處理，先做再初始化',
    body: '存檔、截圖與下載內容，先依主機的移轉或雲端備份方式搬到新主機或自己帳號，確認搬完再往下做——初始化之後就救不回來。線上會員、遊戲訂閱等自動續訂，要另外到帳號或付款設定停掉：初始化不會幫你取消訂閱，賣掉主機後照樣可能被扣款。數位版遊戲與下載內容通常綁在購買的帳號上，不能隨主機轉讓給買家，說明要寫清「數位版遊戲不附／綁帳號無法轉讓」，不要讓買家以為買主機就含遊戲庫。',
  },
  {
    title: '② 帳號解除與連網初始化，拔記憶卡與加裝儲存',
    body: '主機連著網路做初始化（恢復原廠），讓帳號綁定與主機授權一併解除；只離線清資料，買家登入時可能仍卡在你的帳號綁定。初始化前拔出 microSD、記憶卡等可拆儲存，自己留用或另行處理，不要把個人資料一起寄出；有加裝 SSD 的，寫清是隨主機附上還是會拆下，拆下後主機還能不能正常開機也要先確認。完成後在說明寫一句「已連網初始化、帳號已解除綁定」，買家最大的不安就少一個。主機故障無法開機的，先從帳號網站或 App 解除這台主機的綁定，並改帳號密碼，再以故障機狀態刊登。',
  },
  {
    title: '③ 型號、版本、狀況實測揭露，避免機種誤認',
    body: '標題與說明寫清品牌、完整型號與版本（例如一般版／輕量版／特別版、容量、地區版本），外觀長得像的機種最容易誤認，寫錯型號買家收到就會退。手把搖桿有沒有漂移、按鍵與觸發鍵是否正常、讀卡或讀碟是否正常、風扇噪音與散熱、螢幕或外殼刮傷，逐項實測後照實寫，缺點放說明最前面。序號不要公開完整，照片遮住部分序號即可。有保固或購買證明就寫剩餘期間與能否轉移，不確定就寫不確定，不要承諾買家一定能用保固。',
  },
  {
    title: '④ 配件逐項點名，照片照順序拍',
    body: '主機本體、手把（幾支、哪一版）、底座、電源線、HDMI 線、充電線、原廠盒與說明書，有無逐項列，缺什麼就寫缺什麼，附非原廠配件就寫非原廠；只賣主機不含手把也可以，但標題與說明第一行就寫清。照片順序建議：全套配件攤開一張、主機正面與背面、型號標籤（遮住部分序號）、手把特寫、開機畫面、瑕疵特寫。寄送前主機與手把分開緩衝包裝，退換約定先寫在說明裡，先講清比事後爭議省事。',
  },
];

const FAQ = [
  {
    q: '二手遊戲主機定價怎麼抓？',
    a: '看同型號、同版本、同配件齊全度「已賣出」的價格，不是別人掛著賣不掉的價格；手把狀況、配件齊不齊、有無原廠盒都會影響。DUPE 0 抽成，你定的價格扣掉運費就是實拿，定價前先想運費誰出。',
  },
  {
    q: '初始化了，訂閱與數位遊戲會一起處理好嗎？',
    a: '不會。自動續訂要另外到帳號或付款設定停掉，初始化不會取消訂閱；數位版遊戲綁在購買帳號上，不能隨主機轉讓。刊登前先停續訂，說明也寫清數位版遊戲不附，免得買家誤會、你又被續扣。',
  },
  {
    q: '主機故障、無法開機，還可以賣嗎？',
    a: '可以，以故障機、零件機狀態刊登，把不能開機、缺什麼、已知問題寫清楚。先從帳號網站或 App 解除這台主機的綁定並改帳號密碼，避免你的帳號還綁在賣出的主機上。',
  },
  {
    q: '在 DUPE 賣二手遊戲主機，平台會抽成或代收嗎？',
    a: 'DUPE 初期零手續費上架、0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。保障來自你的狀態揭露、付款前約定與對話紀錄。',
  },
];

export default function SellGameConsolePage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手遊戲主機怎麼賣才有人買？資料移轉、帳號解除、初始化、配件點名</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手遊戲主機買家怕三件事——還綁著你的帳號、數位遊戲以為能玩其實不能、手把漂移沒寫。
          先移資料與停自動續訂、連網初始化解除綁定並拔記憶卡、型號版本與狀況實測寫清、配件逐項點名，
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
          與
          <Link href="/guide/sell-headphones" className="text-[#D94F7C] font-medium underline">二手耳機怎麼賣</Link>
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
          免費開店賣二手遊戲主機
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
