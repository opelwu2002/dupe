import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手鞋怎麼賣才有人買？鞋底、鞋跟、尺寸標先拍清｜DUPE 嘟屁',
  description:
    '二手鞋賣不掉多半不是價格，是買家看不出鞋底磨耗、尺寸與氣味。照片依側面、鞋底、中底、鞋跟內側、鞋墊、尺寸標順序拍，說明照尺寸標示、狀態、鞋盒、寄送方式寫，買家不用問就能判斷。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-shoes' },
  openGraph: {
    title: '二手鞋怎麼賣才有人買？鞋底、鞋跟、尺寸標先拍清',
    description: '六張照片順序、尺寸照標籤抄、鞋盒與寄送先講清——二手鞋刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-shoes',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 六張照片照順序拍，買家不用猜磨耗',
    body: '先把鞋面輕拭、鞋帶整理好。第一張側面全貌，接著鞋底（磨耗最誠實）、中底側面（有沒有裂痕或粉化）、鞋跟內側（有沒有磨破）、鞋墊（在不在、破不破、塌不塌）、尺寸標籤。白天靠窗自然光、背景乾淨，不要修圖調色；有鞋盒再加一張鞋盒與標籤。',
  },
  {
    title: '② 尺寸照標籤原樣抄，不要自己換算',
    body: '尺寸多半在鞋舌背面、鞋內側標籤或鞋墊上。標籤寫 cm、US、UK 多少就原樣寫多少，不要自己換算成別的單位——換算最容易出錯，買家收到穿不下就是糾紛。標籤看不清的鞋，先不要賣；標題放品牌＋型號＋顏色＋尺寸標示，買家才搜得到、比得了。',
  },
  {
    title: '③ 狀態講具體位置，並誠實寫氣味與鞋盒',
    body: '不要只寫「九成新」。改寫可查證的描述：鞋跟外側磨耗、鞋跟內側擦痕、鞋墊狀況、鞋面污漬在哪，並註明對應第幾張照片。氣味也要寫：有沒有明顯汗味或霉味，聞不出來就寫「未感到明顯氣味」。鞋盒有無、鞋盒標籤與鞋子對不對得上，逐項寫清。',
  },
  {
    title: '④ 鞋底粉化、真偽不確定，就不要刊登',
    body: '放久的鞋中底會水解粉化：一壓就裂、掉屑的鞋，買家穿沒幾次就會壞，這種不要賣。不能確定是正品的品牌鞋也不要刊登，也不要用「某品牌風」借品牌名——仿冒品刊登可能違法。寄送方式先決定：有鞋盒用鞋盒加外箱，沒鞋盒先塞紙撐型再裝箱，運費誰出寫在說明裡。',
  },
];

const FAQ = [
  {
    q: '二手鞋定價怎麼抓？',
    a: '看同品牌同型號同尺寸「已賣出」的價格與狀況，不是別人掛著賣不掉的價格。鞋底磨耗、鞋盒在不在、尺寸熱不熱門都會影響。DUPE 0 抽成，你定的價格扣掉運費就是實拿，定價前先想運費誰出。',
  },
  {
    q: '鞋子有穿過的痕跡還能賣嗎？',
    a: '可以，重點是揭露。鞋底、鞋跟、鞋墊拍照寫明，氣味誠實交代，價格反映狀況；藏起來的磨耗被買家發現，才是糾紛與負評的來源。',
  },
  {
    q: '出貨怎麼包裝才不會壓壞鞋型？',
    a: '鞋內塞柔軟紙團撐住鞋型，兩隻鞋之間墊紙避免互相摩擦，有鞋盒先裝鞋盒再放外箱，沒鞋盒直接裝紙箱並填滿空隙讓鞋不晃動。寄出前拍整體與細部照片留底，寄出後把單號傳給買家。',
  },
  {
    q: '在 DUPE 賣二手鞋，平台會抽成或代收嗎？',
    a: 'DUPE 初期零手續費上架、0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。保障來自你的狀況揭露、付款前約定與對話紀錄。',
  },
];

export default function SellShoesPage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手鞋怎麼賣才有人買？鞋底、鞋跟、尺寸標先拍清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手鞋賣不掉，多半不是價格，是買家看不出鞋底磨多少、尺寸到底多大、
          有沒有氣味。照片照順序拍、尺寸照標籤抄、狀態與鞋盒誠實寫，
          買家不用問就能判斷，成交自然快。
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
          五格填好；衣服與包包看
          <Link href="/guide/sell-clothes" className="text-[#D94F7C] font-medium underline">二手衣怎麼賣</Link>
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
          免費開店賣二手鞋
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
