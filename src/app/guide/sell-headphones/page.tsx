import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手耳機怎麼賣才有人買？續航實測、配對解除、耳塞衛生｜DUPE 嘟屁',
  description:
    '二手耳機買家最怕單邊沒聲、電池衰退、還綁著賣家帳號配對不了。刊登前左右音與續航實測、解除帳號與藍牙配對、耳塞耳罩清潔或換新、配件逐項點名，缺點寫在說明最前面。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-headphones' },
  openGraph: {
    title: '二手耳機怎麼賣才有人買？續航實測、配對解除、耳塞衛生',
    description: '左右音先測、續航寫實測時間、配對解除、耳塞清潔——二手耳機刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-headphones',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 左右音、續航、充電三項實測，數字寫實測的',
    body: '左右耳各放同一首歌，確認都有聲、不斷續、無雜音；降噪與通透模式有的話各切一次。電池充滿後實際聽一段時間，寫「充滿約可聽 X 小時（實測）」，比寫「電池正常」有用得多——衰退就照實寫，買家會用價格自己判斷。充電盒或線充是否正常、充電燈號如何，一併寫。外殼或充電盒若有膨脹、變形，不要刊登，先依所在地回收規定處理，膨脹電池寄送也有安全風險。',
  },
  {
    title: '② 解除帳號與配對，買家拿到才能連',
    body: 'AirPods 類耳機先從「尋找」App 與 Apple 帳號移除，否則買家無法用自己的帳號配對；其他品牌在手機藍牙清單移除裝置、並依型號說明書把耳機本體配對紀錄重置。在說明寫一句「已解除帳號綁定／配對紀錄已重置」，買家最大的不安就少一個。有保固或加購服務的，寫清剩餘期間與能否轉移，不確定就寫不確定，不要承諾。',
  },
  {
    title: '③ 耳塞耳罩先清潔，照片照順序拍',
    body: '入耳式把耳塞拆下清潔，可換新耳塞就換並在說明寫「耳塞已換新」；頭戴式耳罩皮面若剝落，拍照特寫不要遮。照片順序建議：全套配件攤開一張、耳機本體左右特寫、充電盒內外、型號或序號標籤（遮住部分序號也可以）、瑕疵特寫。標題放品牌型號＋入耳／頭戴＋有無充電盒，買家才搜得到。',
  },
  {
    title: '④ 配件逐項點名，缺的直接寫沒有',
    body: '充電盒、充電線、備用耳塞、收納袋、原廠盒與說明書，有無逐項列；附非原廠線材就寫非原廠。只賣單邊耳機或只賣充電盒也可以，但標題與說明第一行就寫清是哪一邊、型號、能否充電與出聲，本體不附就明寫不附。寄送前耳機放回充電盒或收納袋再緩衝包裝；退換約定先寫在說明裡，先講清比事後爭議省事。',
  },
];

const FAQ = [
  {
    q: '二手耳機定價怎麼抓？',
    a: '看同型號、同配件齊全度「已賣出」的價格，不是別人掛著賣不掉的價格；續航衰退程度、耳塞耳罩狀況、保固剩餘都會影響。DUPE 0 抽成，你定的價格扣掉運費就是實拿，定價前先想運費誰出。',
  },
  {
    q: '電池衰退了，還賣得掉嗎？',
    a: '賣得掉，價格會低一些。寫出充滿實測可聽的時間，讓買家判斷是日常用、當備用還是換電池。隱瞞續航是二手耳機最常見的糾紛，先寫清楚反而成交快；但外殼或充電盒膨脹變形的不要賣，先依回收規定處理。',
  },
  {
    q: '只剩單邊耳機或充電盒，可以賣嗎？',
    a: '可以，常有人遺失單邊來找補。標題與說明寫清左右哪一邊、完整型號、能否充電與出聲；只賣充電盒就寫充電燈號是否正常、本體不附。型號沒寫，買家無法確認相容性，就不會買。',
  },
  {
    q: '在 DUPE 賣二手耳機，平台會抽成或代收嗎？',
    a: 'DUPE 初期零手續費上架、0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。保障來自你的狀態揭露、付款前約定與對話紀錄。',
  },
];

export default function SellHeadphonesPage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手耳機怎麼賣才有人買？續航實測、配對解除、耳塞衛生</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手耳機買家怕三件事——單邊沒聲、電池撐不久、還綁著你的帳號連不上。
          左右音與續航實測寫數字、帳號與配對先解除、耳塞耳罩清潔拍照、配件逐項點名，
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
          、
          <Link href="/guide/sell-camera" className="text-[#D94F7C] font-medium underline">二手相機怎麼賣</Link>
          與
          <Link href="/guide/sell-laptop" className="text-[#D94F7C] font-medium underline">二手筆電怎麼賣</Link>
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
          免費開店賣二手耳機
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
