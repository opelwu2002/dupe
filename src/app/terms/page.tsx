import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: '服務條款與隱私權政策｜DUPE 嘟屁',
  description: 'DUPE 嘟屁零抽成 P2P 拍賣平台服務條款與個人資料蒐集告知。',
};

export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-10 space-y-6 text-sm leading-relaxed text-[#3B2B33]">
      <h1 className="text-xl font-bold">服務條款與隱私權政策</h1>
      <section className="space-y-2">
        <h2 className="font-bold">一、平台定位</h2>
        <p>
          DUPE 嘟屁為零抽成 P2P 拍賣資訊平台，提供買賣雙方刊登與聯繫管道，不代收貨款、不介入金流；
          交易條件、交付與付款方式由買賣雙方自行約定，請優先面交驗貨或使用可追蹤的交付方式。
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-bold">二、會員與刊登規範</h2>
        <p>
          註冊採實名制，資料須真實正確。禁止刊登違法、侵權、假冒品牌或詐騙商品；
          平台得下架違規商品、關閉賣場或停權帳號。檢舉經查證屬實者，平台將依情節處理。
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-bold">三、個人資料蒐集告知</h2>
        <p>
          蒐集目的：會員身分確認、交易安全、爭議與警政協查。蒐集類別：姓名、身分證號或居留證號、
          電話、地址、電子信箱與 LINE ID。利用期間：帳號存續期間及法令要求保存期間；
          利用地區：台灣。資料僅供平台營運與依法令或司法機關要求提供，不會出售或提供予無關第三方行銷使用。
        </p>
        <p>
          你得依個人資料保護法請求查詢、閱覽、補充、更正、停止蒐集處理利用或刪除個人資料，
          請透過<Link href="/contact" className="text-[#D94F7C] underline mx-1">聯絡頁面</Link>提出。
          不提供實名資料將無法註冊與刊登商品。
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-bold">四、條款修訂</h2>
        <p>平台得修訂本條款並公告於本頁，修訂後繼續使用即視為同意。</p>
      </section>
    </main>
  );
}
