import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'DUPE 嘟屁刊登教學：免費上架、1 分鐘刊登閒置商品',
  description:
    'DUPE 嘟屁刊登教學：免費刊登、不抽成，支援 5 張商品圖。從開賣場、填寫商品資訊到買家聯繫，一步步教你把閒置上架到 DUPE 看板。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell' },
  openGraph: {
    title: 'DUPE 嘟屁刊登教學：免費上架、1 分鐘刊登閒置商品',
    description:
      '免費刊登、不抽成，支援 5 張商品圖。把閒置上架到 DUPE 嘟屁看板，讓買家直接聯繫你。',
    url: 'https://dupe-one.vercel.app/guide/sell',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '1. 加入實名會員、開立賣場',
    body: 'DUPE 是實名制拍賣看板。先完成會員登錄，再到「賣家管理中心」開立你的賣場，填好賣場名稱與聯繫方式，買家才能找到你。',
  },
  {
    title: '2. 拍好商品照片，最多 5 張',
    body: '光線充足處拍攝商品正面、細節與瑕疵處。刊登支援 5 張圖片上傳，照片越清楚，買家越敢直接聯繫你。',
  },
  {
    title: '3. 寫清楚品名、價格與狀況',
    body: '寫明商品名稱、售價、現貨或預購／代購、含稅或未稅、是否可開發票。預購或代購商品請註明等待期與「沒買到全額退費」的約定。',
  },
  {
    title: '4. 按下刊登，等買家聯繫',
    body: '商品會出現在首頁看板。DUPE 沒有官方金流綁定，買家會用你留下的 LINE 或電話直接聯繫你，約定交易與交付方式。',
  },
];

export default function SellGuidePage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-10 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-bold tracking-widest text-[#D94F7C]">DUPE 嘟屁・賣家指南</p>
        <h1 className="text-2xl font-bold text-[#3B2B33]">刊登教學：免費上架，把閒置賣出去</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          DUPE 嘟屁是一個不抽成的 P2P 拍賣資訊平台。賣東西，賣多少就拿多少，現在免費刊登。
          這篇教你從開賣場到上架商品的完整流程。
        </p>
      </div>

      <section className="space-y-4">
        {STEPS.map((step) => (
          <article key={step.title} className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-1">
            <h2 className="text-base font-bold text-[#3B2B33]">{step.title}</h2>
            <p className="text-sm text-[#8C7680] leading-relaxed">{step.body}</p>
          </article>
        ))}
      </section>

      <section className="bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl p-5 space-y-2">
        <h2 className="text-base font-bold text-[#3B2B33]">刊登前檢查清單（勾完再上架）</h2>
        <ul className="text-sm text-[#8C7680] leading-relaxed space-y-2">
          {['品名寫出品牌／型號，買家搜尋找得到','價格寫明含稅或未稅、是否可開發票','現貨或預購／代購標示清楚，等待期有寫','商品狀態照六級分級誠實選，缺陷有明示','面交地點與聯繫方式正確，買家聯繫得到你','照片至少 3 張：全貌、細節、瑕疵處'].map((t)=>(<li key={t}>☐ {t}</li>))}
        </ul>
      </section>


      <section className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-3">
        <h2 className="text-base font-bold text-[#3B2B33]">拍照教學：手機就能拍出好賣相</h2>
        <ol className="list-decimal pl-5 text-sm text-[#8C7680] leading-relaxed space-y-2">
          <li><strong>靠窗自然光：</strong>白天靠窗拍，不開閃光燈，顏色最接近實品。</li>
          <li><strong>素色背景：</strong>白牆或素色桌面，商品自己跳出來，不要雜物搶戲。</li>
          <li><strong>五張拍滿：</strong>正面全貌、背面、標籤／型號、細節特寫、瑕疵處各一張。</li>
          <li><strong>瑕疵特寫：</strong>刮痕、污漬、缺件直接拍清楚，買家反而更信任你。</li>
          <li><strong>比例參照：</strong>旁邊放硬幣或手掌，買家一眼懂尺寸。</li>
          <li><strong>不要修圖調色：</strong>色差是退貨主因，原圖上傳最安心。</li>
        </ol>
        <p className="text-sm text-[#8C7680]">拍不好或刊登卡住？<a className="text-[#D94F7C] font-bold" href="/contact">問客服</a>，我們陪你上架。</p>
      </section>
      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/products/new" className="px-4 py-2 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-bold rounded-2xl">
          + 免費刊登商品
        </Link>
        <Link href="/guide/safety" className="px-4 py-2 border border-[#F3DEE7] bg-white text-sm font-medium rounded-2xl hover:text-[#D94F7C]">
          先看安全交易守則 →
        </Link>
        <Link href="/" className="px-4 py-2 text-sm text-[#8C7680] hover:text-[#D94F7C]">
          回首頁看板
        </Link>
      </div>
    </main>
  );
}
