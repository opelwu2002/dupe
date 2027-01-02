import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  metadataBase: new URL('https://dupe-one.vercel.app'),
  title: '嘟屁 (Dupe) - 極簡非對稱 P2P 拍賣資訊平台｜宇沛實業股份有限公司',
  description:
    '回歸質樸交易，無中介抽成、無官方金流綁定的點對點商品展示看板。宇沛實業股份有限公司(UPAY Medical Technology Corporation) Estd. 2024。',
  alternates: {
    canonical: 'https://dupe-one.vercel.app',
  },
  openGraph: {
    title: '嘟屁 (Dupe) - 極簡非對稱 P2P 拍賣資訊平台｜宇沛實業股份有限公司',
    description:
      '回歸質樸交易，無中介抽成、無官方金流綁定的點對點商品展示看板。宇沛實業股份有限公司(UPAY Medical Technology Corporation) Estd. 2024。',
    url: 'https://dupe-one.vercel.app',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
  verification: {
    google: '67Yo8sRC_Tt0cHB4KjdM29KeyGpIaI4nkJeXGB3zhPU',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-TW">
      <body className="bg-[#FFF9F6] text-[#3B2B33] min-h-screen flex flex-col antialiased selection:bg-[#D94F7C] selection:text-white">
        <div
          aria-hidden
          className="h-1.5 bg-gradient-to-r from-[#F6C9DA] via-[#DCD2F7] to-[#BFE9D4]"
        />
        <Navbar />
        <nav aria-label="回首頁導覽" className="bg-[#FFF1F6] border-b border-[#F3DEE7]"><div className="max-w-6xl mx-auto px-4 py-2"><Link href="/" className="text-sm font-bold text-[#D94F7C] hover:underline">← 回首頁</Link></div></nav>
        <div className="flex-1">{children}</div>
        <div
          aria-hidden
          className="h-1 bg-gradient-to-r from-[#F6C9DA] via-[#DCD2F7] to-[#BFE9D4]"
        />
        <footer className="border-t border-[#F3DEE7] bg-white py-8 mt-16 text-center">
          <div className="max-w-4xl mx-auto px-4 space-y-2">
            <p aria-hidden className="text-[#F6C9DA] tracking-[0.6em] text-sm">
              ♥ ✦ ♥
            </p>
            <p className="text-xs font-bold text-[#3B2B33]">DUPE 嘟屁・極簡去中心化拍賣看板</p>
            <p className="text-xs font-bold text-[#D94F7C]">
              宇沛實業股份有限公司(UPAY Medical Technology Corporation) Estd. 2024
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-xs text-[#8C7680] py-1">
              <Link className="hover:text-[#D94F7C] underline" href="/">
                首頁看板
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] font-bold text-[#3B2B33] underline" href="/contact">
                客服詢問・意見反映留言板
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/fee-calculator">
                0 抽成試算器
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell">
                刊登教學
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] font-bold text-[#D94F7C] underline" href="/become-seller">
                成為賣家・免費開店
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/safety">
                安全交易守則
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/buyer-message">
                買家詢問訊息產生器
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/seller-profile">
                店家介紹產生器
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/no-fee">
                不抽成說明
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/choose-platform">
                賣二手平台怎麼選
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/shopee-fee">
                蝦皮抽成怎麼算
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/proxy-refund">
                代購退款怎麼約定
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-clothes">
                二手衣怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-bag">
                二手包怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-shoes">
                二手鞋怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-phone">
                二手手機怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-laptop">
                二手筆電怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-camera">
                二手相機怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-headphones">
                二手耳機怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-watch">
                二手手錶怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-game-console">
                二手遊戲主機怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-furniture">
                二手家具怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-bicycle">
                二手腳踏車怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-figure">
                二手公仔怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-stroller">
                二手嬰兒推車怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-guitar">
                二手吉他怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-keyboard">
                二手鍵盤怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-monitor">
                二手螢幕怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-tent">
                二手帳篷怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-printer">
                二手印表機怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-air-purifier">
                二手空氣清淨機怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-dehumidifier">
                二手除濕機怎麼賣
              </Link>
              <span>｜</span>
              <Link className="hover:text-[#D94F7C] underline" href="/guide/sell-robot-vacuum">
                二手掃地機器人怎麼賣
              </Link>
              <span>｜</span>
              <a href="mailto:opelwu@muse.ai?subject=%E3%80%90DUPE%20%E5%98%9F%E5%B1%81%E3%80%91%E5%AE%A2%E6%9C%8D%E8%A9%A2%E5%95%8F&body=%E6%82%A8%E5%A5%BD%EF%BC%8C%E6%88%91%E6%83%B3%E8%A9%A2%E5%95%8F%20DUPE%20%E5%98%9F%E5%B1%81%E5%AE%A2%E6%9C%8D%EF%BC%9A%0A%0A%E5%95%8F%E9%A1%8C%E8%AA%AA%E6%98%8E%EF%BC%9A%0A%0A%E8%A8%82%E5%96%AE%E6%88%96%E5%95%86%E5%93%81%E9%80%A3%E7%B5%90%EF%BC%88%E6%B2%92%E6%9C%89%E5%8F%AF%E7%95%99%E7%A9%BA%EF%BC%89%EF%BC%9A%0A%0A%E5%B8%8C%E6%9C%9B%E5%9B%9E%E8%A6%86%E6%96%B9%E5%BC%8F%EF%BC%88Email%EF%BC%8F%E7%AB%99%E5%85%A7%E7%95%99%E8%A8%80%E6%9D%BF%EF%BC%89%EF%BC%9A%0A%0A%E2%80%BB%20%E8%AB%8B%E5%8B%BF%E5%A1%AB%E5%AF%AB%E5%AF%86%E7%A2%BC%E3%80%81%E8%BA%AB%E5%88%86%E8%AD%89%E5%AD%97%E8%99%9F%E3%80%81%E9%8A%80%E8%A1%8C%E5%B8%B3%E8%99%9F%E6%88%96%E9%A9%97%E8%AD%89%E7%A2%BC%E3%80%82" className="hover:text-[#D94F7C] underline">
                客服信箱：opelwu@muse.ai
              </a>
            </div>
            <p className="text-[11px] text-[#8C7680] leading-relaxed">
              免責聲明：本平台僅提供商品資訊刊登與展示看板服務，不提供線上代收金流、信用卡收單或官方派單物流服務。買賣雙方請自行聯繫約定交易與交付細節，本平台依法不承擔民事買賣履約與瑕疵擔保責任。
            </p>
          </div>
        </footer>
              <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"Organization\", \"@id\": \"https://upaycorp.kesug.com/#org\", \"name\": \"\u5b87\u6c9b\u5be6\u696d\u80a1\u4efd\u6709\u9650\u516c\u53f8\", \"url\": \"https://upaycorp.kesug.com/\", \"sameAs\": [\"https://dupe-one.vercel.app/\", \"https://omni-astrology.vercel.app/\", \"https://oshipulse.vercel.app/\", \"https://upay-buildaudit.vercel.app/\", \"https://upay-carbon-cloud.vercel.app/\"]}, {\"@type\": \"WebSite\", \"@id\": \"https://dupe-one.vercel.app/#website\", \"name\": \"DUPE \u561f\u5c41\", \"url\": \"https://dupe-one.vercel.app/\", \"description\": \"\u514d\u8cbb\u30010 \u62bd\u6210\u7684\u9ede\u5c0d\u9ede\u4e8c\u624b\u8207\u4ee3\u8cfc\u5546\u54c1\u5c55\u793a\u770b\u677f\uff0c\u8cb7\u8ce3\u96d9\u65b9\u81ea\u884c\u806f\u7e6b\u4ea4\u6613\uff0c\u5e73\u53f0\u4e0d\u7d93\u624b\u6b3e\u9805\u3002\", \"publisher\": {\"@id\": \"https://upaycorp.kesug.com/#org\"}, \"inLanguage\": \"zh-TW\"}]}" }} />
      </body>
    </html>
  );
}
