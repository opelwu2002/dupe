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
                與我們聯絡・意見反映留言板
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
              <Link className="hover:text-[#D94F7C] underline" href="/guide/no-fee">
                不抽成說明
              </Link>
              <span>｜</span>
              <a href="mailto:opelwu2002@gmail.com" className="hover:text-[#D94F7C] underline">
                客服與商務信箱：opelwu2002@gmail.com
              </a>
            </div>
            <p className="text-[11px] text-[#8C7680] leading-relaxed">
              免責聲明：本平台僅提供商品資訊刊登與展示看板服務，不提供線上代收金流、信用卡收單或官方派單物流服務。買賣雙方請自行聯繫約定交易與交付細節，本平台依法不承擔民事買賣履約與瑕疵擔保責任。
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
