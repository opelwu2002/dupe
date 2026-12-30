'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import ConditionGuideSection from '@/components/ConditionGuideSection';
import {
  decodeDescriptionAndMeta,
  calculateTaxBreakdown,
  calculateDepositBreakdown,
  FULFILLMENT_TYPE_OPTIONS,
  PAYMENT_TERM_OPTIONS,
  INVOICE_CAPABILITY_OPTIONS,
  getConditionLabel,
  getEffectiveFulfillment,
  getFulfillmentBadge,
} from '@/lib/productMeta';

interface ProductVariant {
  id: string;
  name: string;
  price: number;
  stock: number;
}

interface ProductData {
  id: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  status: string;
  created_at: string;
  product_variants: ProductVariant[];
  stores: {
    id: string;
    is_active?: boolean;
    name: string;
    contact_line?: string;
    contact_phone?: string;
    meetup_location?: string;
    custom_shipping_note?: string;
  } | null;
}

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params?.id as string;

  const [product, setProduct] = useState<ProductData | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // 圖片輪播手勢滑動：手指滑動（觸控）與滑鼠拖曳共用 Pointer Events。
  // touch-action: pan-y 讓垂直滑動仍可捲動頁面，只有水平滑動才切圖。
  const SWIPE_THRESHOLD = 50;
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; tracking: boolean }>({
    startX: 0,
    startY: 0,
    tracking: false,
  });
  const validImagesCountRef = useRef(1);

  const goPrevImage = () =>
    setActiveImageIdx((prev) => (prev === 0 ? validImagesCountRef.current - 1 : prev - 1));
  const goNextImage = () =>
    setActiveImageIdx((prev) => (prev === validImagesCountRef.current - 1 ? 0 : prev + 1));

  const onGalleryPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (validImagesCountRef.current <= 1) return;
    // 箭頭按鈕有自己的 onClick，不參與拖曳
    if ((e.target as HTMLElement).closest('button')) return;
    dragRef.current = { startX: e.clientX, startY: e.clientY, tracking: true };
  };

  const onGalleryPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.tracking) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (!isDragging) {
      // 還沒確定方向：垂直移動為主就放手，讓頁面上下捲動
      if (Math.abs(dy) > Math.abs(dx)) {
        dragRef.current.tracking = false;
        return;
      }
      if (Math.abs(dx) < 10) return;
      setIsDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    // 滑到第一張還往右、最後一張還往左時加阻力，不跳圖、不卡住
    let resisted = dx;
    if ((activeImageIdx === 0 && dx > 0) || (activeImageIdx === validImagesCountRef.current - 1 && dx < 0)) {
      resisted = dx * 0.3;
    }
    setDragX(resisted);
  };

  const endGalleryDrag = () => {
    if (!dragRef.current.tracking && !isDragging) return;
    dragRef.current.tracking = false;
    if (isDragging) {
      if (dragX <= -SWIPE_THRESHOLD) goNextImage();
      else if (dragX >= SWIPE_THRESHOLD) goPrevImage();
    }
    setIsDragging(false);
    setDragX(0);
  };
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [buyQty, setBuyQty] = useState<number>(1);

  // 預購 / 代購等待期與沒買到取消條款知情勾選
  const [agreedToPreorderTerms, setAgreedToPreorderTerms] = useState(false);

  // 買家發票預填狀態
  const [buyerInvoiceChoice, setBuyerInvoiceChoice] = useState<'personal_2' | 'company_3' | 'none'>(
    'personal_2'
  );
  const [companyTitle, setCompanyTitle] = useState('');
  const [companyTaxId, setCompanyTaxId] = useState('');
  const [carrierCode, setCarrierCode] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquiryResult, setInquiryResult] = useState<string | null>(null);

  // 檢舉可疑商品：不新增後端 API，以現有聯絡管道（檢舉信 + /contact 表單）處理
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('疑似詐騙／要求先匯款');
  const [reportDetail, setReportDetail] = useState('');
  const [reportCopyStatus, setReportCopyStatus] = useState<string | null>(null);
  const [reportName, setReportName] = useState('');
  const [reportEmail, setReportEmail] = useState('');
  const [reportSubmitting, setReportSubmitting] = useState(false);
  const [reportSubmitted, setReportSubmitted] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      if (!productId) return;
      const { data, error } = await supabase
        .from('products')
        .select(`
          id,
          title,
          description,
          price,
          images,
          status,
          created_at,
          product_variants (
            id,
            name,
            price,
            stock
          ),
          stores (
            id,
            is_active,
            name,
            contact_line,
            contact_phone,
            meetup_location,
            custom_shipping_note
          )
        `)
        .eq('id', productId)
        .maybeSingle();

      if (!error && data) {
        const prod = data as unknown as ProductData;
        setProduct(prod);
        const { meta } = decodeDescriptionAndMeta(prod.description, prod.product_variants);
        if (meta.hasMultiSpec && prod.product_variants && prod.product_variants.length > 0) {
          setSelectedVariant(prod.product_variants[0]);
        } else {
          setSelectedVariant(null);
        }
        if (meta.invoiceCapability !== 'invoice') {
          setBuyerInvoiceChoice('none');
        }
      }
      setLoading(false);
    }
    loadProduct();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        const meta = user.user_metadata || {};
        if (meta.full_name) setBuyerName(meta.full_name);
        if (meta.phone) setBuyerPhone(meta.phone);
        if (user.email) setBuyerEmail(user.email);
      }
    });
  }, [productId]);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopyStatus(type);
    setTimeout(() => setCopyStatus(null), 2500);
  };

  if (loading) {
    return <div className="p-16 text-center text-xs text-[#8C7680]">讀取商品資訊中...</div>;
  }

  if (!product) {
    return (
      <div className="p-16 text-center space-y-4">
        <p className="text-sm text-[#3B2B33]">查無此商品或該商品已下架</p>
        <Link className="inline-block text-xs text-[#D94F7C] underline" href="/">
          返回首頁
        </Link>
      </div>
    );
  }

  if (product.status !== 'published' || product.stores?.is_active === false) {
    return (
      <div className="p-16 text-center space-y-4">
        <p className="text-sm text-[#3B2B33]">此商品已下架</p>
        <p className="text-xs text-[#8C7680]">商品目前未上架或賣場已關閉，無法查看聯絡資訊。</p>
        <Link className="inline-block text-xs text-[#D94F7C] underline" href="/">
          返回首頁
        </Link>
      </div>
    );
  }

  const { cleanDescription, meta } = decodeDescriptionAndMeta(
    product.description,
    product.product_variants
  );

  const validImages = (product.images || []).filter(Boolean).slice(0, 5);
  validImagesCountRef.current = validImages.length;
  const showMultiVariants =
    meta.hasMultiSpec &&
    product.product_variants &&
    product.product_variants.length > 0 &&
    !(
      product.product_variants.length === 1 &&
      ['標準規格', '預設規格', '單一規格', '__SINGLE__'].includes(product.product_variants[0].name)
    );

  const rawCurrentPrice =
    showMultiVariants && selectedVariant ? selectedVariant.price : product.price;
  const currentStock =
    showMultiVariants && selectedVariant ? selectedVariant.stock : meta.stock;

  const priceTax = calculateTaxBreakdown(rawCurrentPrice, meta.taxMode);
  const totalTaxIncluded = priceTax.taxIncludedPrice * buyQty;
  const depositCalc = calculateDepositBreakdown(totalTaxIncluded, meta.depositPercent);

  const effFulfillment = getEffectiveFulfillment(meta, product.title);
  const fulfillObj = FULFILLMENT_TYPE_OPTIONS.find((f) => f.value === effFulfillment);
  const paymentTermObj = PAYMENT_TERM_OPTIONS.find((p) => p.value === meta.paymentTerm);
  const invoiceCapObj = INVOICE_CAPABILITY_OPTIONS.find(
    (o) => o.value === meta.invoiceCapability
  );

  const isPreorderOrProxy = ['preorder','proxy','group_buy','custom'].includes(effFulfillment);

  const buildOrderInquiryText = () => {
    const specLine =
      showMultiVariants && selectedVariant ? `款式規格：${selectedVariant.name}` : '款式規格：單一標準品';

    let paymentLine = `付款模式：${paymentTermObj?.label || '全額付款'}`;
    if (isPreorderOrProxy && meta.paymentTerm === 'deposit_balance') {
      paymentLine = `付款階段：預付 ${depositCalc.depositPercent}% 訂金 NT$ ${depositCalc.depositAmount.toLocaleString()} ＋ 到貨尾款 NT$ ${depositCalc.balanceAmount.toLocaleString()}`;
    } else if (isPreorderOrProxy && meta.paymentTerm === 'pay_after_secured') {
      paymentLine = `付款階段：先登記代購免預付，待賣家確認買到後再通知匯款`;
    }

    let invoiceLine = '發票需求：個人交易／不需發票';
    if (meta.invoiceCapability === 'invoice') {
      if (buyerInvoiceChoice === 'company_3') {
        invoiceLine = `發票需求：三聯式統一發票（對公司報帳）｜公司抬頭：${
          companyTitle || '待補'
        }｜統一編號：${companyTaxId || '待補'}`;
      } else if (buyerInvoiceChoice === 'personal_2') {
        invoiceLine = `發票需求：二聯式統一發票（對個人）${
          carrierCode ? `｜雲端載具：${carrierCode}` : ''
        }`;
      }
    } else if (meta.invoiceCapability === 'receipt') {
      invoiceLine = `憑證需求：免用統一發票收據${
        companyTaxId ? `（統編：${companyTaxId} / 抬頭：${companyTitle}）` : ''
      }`;
    }

    const lines = [
      `您好！我在「嘟屁 DUPE」看到您的【${getFulfillmentBadge(meta, product.title)}】商品，想與您約定購買／登記：`,
      `・商品名稱：${product.title}`,
      `・${specLine}（數量：${buyQty} 件）`,
      `・單件價位：含稅 NT$ ${priceTax.taxIncludedPrice.toLocaleString()}（未稅 NT$ ${priceTax.taxExcludedPrice.toLocaleString()}）`,
      `・合計總額：含稅 NT$ ${totalTaxIncluded.toLocaleString()}`,
      `・${paymentLine}`,
      `・${invoiceLine}`,
    ];

    if (isPreorderOrProxy) {
      if (meta.estimatedArrival) {
        lines.push(`・預計到貨期：${meta.estimatedArrival}（買家已知悉並同意等待期）`);
      }
      lines.push(`・未買到／缺貨取消約定：${meta.shortagePolicy}`);
    }

    if (buyerName || buyerPhone) {
      lines.push(
        `・買家實名聯絡：${buyerName || '實名會員'}${buyerPhone ? `（電話：${buyerPhone}）` : ''}`
      );
    }

    lines.push(`請問目前可受理登記／購買嗎？謝謝！`);
    return lines.join('\n');
  };

  const buildReportText = () => {
    const lines = [
      '【DUPE 嘟屁檢舉可疑商品】',
      `商品名稱：${product?.title || ''}`,
      `商品連結：https://dupe-one.vercel.app/products/${productId}`,
      `商品價格：含稅 NT$ ${product ? calculateTaxBreakdown(product.price, decodeDescriptionAndMeta(product.description, product.product_variants).meta.taxMode).taxIncludedPrice.toLocaleString() : ''}`,
      `賣場名稱：${product?.stores?.name || '實名認證賣場'}`,
      `檢舉原因：${reportReason}`,
    ];
    if (reportDetail.trim()) lines.push(`補充說明：${reportDetail.trim()}`);
    lines.push('請平台協助查核，謝謝。');
    return lines.join('\n');
  };

  const submitReport = async () => {
    if (!product || reportSubmitting) return;
    setReportSubmitting(true);
    try {
      const res = await fetch('/api/system', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'submit_feedback',
          payload: {
            name: reportName.trim() || buyerName || undefined,
            email: reportEmail.trim() || undefined,
            category: '檢舉違規與警政協查',
            subject: `檢舉：${product.title}`,
            content: buildReportText(),
            isPublic: false,
            productId,
            productTitle: product.title,
            storeId: product.stores?.id,
            storeName: product.stores?.name,
            reportReason,
          },
        }),
      });
      const result = await res.json();
      if (result.ok) setReportSubmitted(true);
    } catch {
      // 失敗時保留 mailto / 複製備援
    }
    setReportSubmitting(false);
  };

  const submitInquiry = async () => {
    if (!product || inquirySubmitting) return;
    if (!buyerName.trim() || !buyerPhone.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(buyerEmail.trim())) {
      setInquiryResult('請填寫買家姓名、電話與正確的電子信箱（必填，賣家回覆與訂單通知用）');
      return;
    }
    setInquirySubmitting(true);
    setInquiryResult(null);
    try {
      const res = await fetch('/api/system', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'submit_inquiry',
          payload: {
            productId: product.id, buyerName: buyerName.trim(), buyerEmail: buyerEmail.trim(),
            buyerPhone: buyerPhone.trim(), quantity: buyQty,
            variantName: showMultiVariants && selectedVariant ? selectedVariant.name : '單一標準品',
            message: buildOrderInquiryText(),
          },
        }),
      });
      const result = await res.json();
      setInquiryResult(result.ok
        ? (result.emailStatus === 'sent'
            ? '✓ 洽詢已送出，並已寄信通知賣家信箱，請留意賣家回覆。'
            : '✓ 洽詢已送出並記錄在賣家後台，賣家登入即可查看；也可再用下方 LINE／電話聯繫。')
        : `送出失敗：${result.error}`);
    } catch {
      setInquiryResult('送出失敗，請改用下方 LINE／電話聯繫賣家。');
    }
    setInquirySubmitting(false);
  };

  const reportMailto = `mailto:opelwu@muse.ai?subject=${encodeURIComponent(
    `【DUPE檢舉】${product?.title || productId}`
  )}&body=${encodeURIComponent(buildReportText())}`;

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-4 text-xs text-[#8C7680] flex items-center space-x-2">
        <Link className="hover:text-[#3B2B33]" href="/">
          首頁看板
        </Link>
        <span>/</span>
        <span>{meta.category}</span>
        <span>/</span>
        <span className="text-[#3B2B33] font-medium line-clamp-1">{product.title}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* 左側：5張照片互動相簿 */}
        <div className="space-y-3">
          <div
            className="relative aspect-square bg-white border border-[#F3DEE7] rounded-2xl overflow-hidden flex items-center justify-center select-none"
            style={{ touchAction: 'pan-y', cursor: validImages.length > 1 ? (isDragging ? 'grabbing' : 'grab') : undefined }}
            onPointerDown={onGalleryPointerDown}
            onPointerMove={onGalleryPointerMove}
            onPointerUp={endGalleryDrag}
            onPointerCancel={endGalleryDrag}
          >
            {validImages.length > 0 ? (
              <>
                <img
                  src={validImages[activeImageIdx] || validImages[0]}
                  alt={product.title}
                  draggable={false}
                  className="w-full h-full object-cover"
                  style={{
                    transform: `translateX(${dragX}px)`,
                    transition: isDragging ? 'none' : 'transform 0.2s ease-out',
                  }}
                />
                {validImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrevImage}
                      aria-label="上一張圖片"
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 hover:bg-white border border-[#F3DEE7] text-[#3B2B33] flex items-center justify-center rounded-2xl text-xs shadow-soft"
                    >
                      ◀
                    </button>
                    <button
                      type="button"
                      onClick={goNextImage}
                      aria-label="下一張圖片"
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 hover:bg-white border border-[#F3DEE7] text-[#3B2B33] flex items-center justify-center rounded-2xl text-xs shadow-soft"
                    >
                      ▶
                    </button>
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/60 text-white text-[10px] rounded-2xl">
                      {activeImageIdx + 1} / {validImages.length}
                    </div>
                  </>
                )}
              </>
            ) : (
              <span className="text-xs text-[#8C7680]">賣家未提供商品圖片</span>
            )}
          </div>

          {validImages.length > 1 && (
            <div className="grid grid-cols-5 gap-2">
              {validImages.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`aspect-square border rounded-2xl overflow-hidden bg-white ${
                    activeImageIdx === idx
                      ? 'border-2 border-[#D94F7C]'
                      : 'border-[#F3DEE7] opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`縮圖 ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 右側：商品資訊、預購/代購保障、含稅/未稅價格與發票選擇 */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap gap-1.5 mb-3">
              <span
                className={`px-2.5 py-0.5 text-[11px] font-bold rounded-2xl ${
                  isPreorderOrProxy
                    ? 'bg-[#D94F7C] text-white'
                    : 'bg-[#3B2B33] text-white'
                }`}
              >
                {getFulfillmentBadge(meta, product.title)}
              </span>
              <span className="px-2 py-0.5 text-[11px] bg-[#FFF9F6] border border-[#F3DEE7] text-[#3B2B33] rounded-2xl">
                {getConditionLabel(meta.condition, product.title)}
              </span>
              <span className="px-2 py-0.5 text-[11px] bg-[#FFF9F6] border border-[#F3DEE7] text-[#8C7680] rounded-2xl">
                {meta.negotiable}
              </span>
            </div>

            <h1 className="text-xl font-bold tracking-tight text-[#3B2B33] mb-3 leading-snug">
              {product.title}
            </h1>

            {/* 含稅價與未稅價雙重清晰標示面板 */}
            <div className="p-4 bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl mb-4 space-y-1.5">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-medium text-[#8C7680]">含稅直購價：</span>
                <span className="text-2xl font-bold text-[#D94F7C]">
                  NT$ {priceTax.taxIncludedPrice.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs border-t border-[#F3DEE7] pt-1.5">
                <span className="text-[#8C7680]">未稅價位：</span>
                <span className="font-semibold text-[#3B2B33]">
                  NT$ {priceTax.taxExcludedPrice.toLocaleString()}
                  {priceTax.taxAmount > 0
                    ? `（內含 5% 營業稅 NT$ ${priceTax.taxAmount.toLocaleString()}）`
                    : '（個人交易／免徵營業稅）'}
                </span>
              </div>
            </div>

            {/* 買家主要行動：聯繫賣家與檢舉，放在價格下方明顯位置 */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="sm:col-span-2 h-12 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-bold tracking-wider rounded-2xl transition-colors flex items-center justify-center"
              >
                💬 聯繫賣家：查看 LINE／電話
              </button>
              <button
                type="button"
                onClick={() => setIsReportOpen(true)}
                className="h-12 border-2 border-[#D94F7C] bg-white hover:bg-[#FFF9F6] text-[#D94F7C] text-sm font-bold rounded-2xl transition-colors flex items-center justify-center"
              >
                ⚑ 檢舉可疑商品
              </button>
            </div>
            <p className="text-[11px] text-[#8C7680] mb-4 -mt-2">
              賣家實拿 0 抽成：成交價 NT$ {priceTax.taxIncludedPrice.toLocaleString()} 全數歸賣家，
              平台不抽成。<Link href="/guide/no-fee" className="text-[#D94F7C] underline">不抽成說明</Link>
              ・交易前請看<Link href="/guide/safety" className="text-[#D94F7C] underline">安全交易守則</Link>
            </p>

            {/* 買家安心卡：下單前三步驟，資訊 upfront 不藏（日本安心設計） */}
            <div className="p-4 bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl mb-5 text-xs">
              <p className="font-bold text-[#3B2B33] mb-2">🛟 買家安心卡：付款前先做這 3 步</p>
              <ol className="space-y-1.5 leading-relaxed text-[#6B5560]">
                <li><strong className="text-[#3B2B33]">1. 先聯繫賣家確認</strong>：商品還在嗎、總價含運費多少、什麼時候出貨，談好再付款。</li>
                <li><strong className="text-[#3B2B33]">2. 付款前核對</strong>：收款帳戶名稱與金額是否和對話一致，保留對話與匯款紀錄截圖；賣家傳來的陌生連結不要點。</li>
                <li><strong className="text-[#3B2B33]">3. 有疑慮先停下來</strong>：價格好到不合理、催你立刻匯款的，先用上方「檢舉可疑商品」或到<Link href="/contact" className="text-[#D94F7C] underline">客服詢問</Link>，不要急著付。</li>
              </ol>
              <p className="mt-2 text-[11px] text-[#8C7680]">
                DUPE 不抽成、也不經手買賣款項，付款與出貨由買賣雙方自行約定；細節見<Link href="/guide/safety" className="text-[#D94F7C] underline">安全交易守則</Link>。
              </p>
            </div>

            {/* 預購 / 海外代購 / 較長備貨 與「沒買到／缺貨砍單取消退費保障」專區 */}
            {isPreorderOrProxy && (
              <div className="p-4 bg-white border-2 border-[#D94F7C] rounded-2xl mb-5 space-y-2.5 text-xs">
                <div className="flex items-center justify-between border-b border-[#F3DEE7] pb-2">
                  <span className="font-bold text-[#D94F7C]">
                    ⏳ {fulfillObj?.label}・等待期與未買到退費保障
                  </span>
                  {meta.orderCutoffDate && (
                    <span className="text-[11px] px-2 py-0.5 bg-[#FFF9F6] border border-[#F3DEE7] text-[#3B2B33]">
                      收單截止：{meta.orderCutoffDate}
                    </span>
                  )}
                </div>

                <div className="space-y-1.5 text-[11px] leading-relaxed">
                  {meta.estimatedArrival && (
                    <div>
                      <span className="font-bold text-[#3B2B33]">預計到貨／出貨期：</span>
                      <span className="text-[#D94F7C] font-semibold">{meta.estimatedArrival}</span>
                    </div>
                  )}
                  <div>
                    <span className="font-bold text-[#3B2B33]">收款與訂金模式：</span>
                    <span>{paymentTermObj?.label}</span>
                  </div>
                  {meta.paymentTerm === 'deposit_balance' && (
                    <div className="p-2 bg-[#FFF9F6] border border-[#F3DEE7] text-[#3B2B33]">
                      訂金試算：先付 {depositCalc.depositPercent}% 訂金{' '}
                      <strong className="text-[#D94F7C]">
                        NT$ {depositCalc.depositAmount.toLocaleString()}
                      </strong>{' '}
                      ＋ 到貨尾款{' '}
                      <strong>NT$ {depositCalc.balanceAmount.toLocaleString()}</strong>
                    </div>
                  )}
                  <div className="p-2 bg-[#FFF9F6] border-l-2 border-[#D94F7C] text-[#3B2B33]">
                    <div className="font-bold text-[#D94F7C]">
                      【沒買到／缺貨／官方砍單之訂單取消與退費承諾】
                    </div>
                    <div>{meta.shortagePolicy}</div>
                  </div>
                  <div className="text-[#8C7680]">
                    <span className="font-medium text-[#3B2B33]">取消與棄單規範：</span>
                    {meta.buyerCancelRule}
                  </div>
                </div>
              </div>
            )}

            {/* 多規格款式選擇 */}
            {showMultiVariants ? (
              <div className="mb-5 space-y-2">
                <label className="block text-xs text-[#3B2B33] font-bold">
                  選擇款式規格（款式名稱 ／ 含未稅價位 ／ 庫存數量）
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {product.product_variants.map((variant) => {
                    const isSelected = selectedVariant?.id === variant.id;
                    const vTax = calculateTaxBreakdown(variant.price, meta.taxMode);
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`p-2.5 text-left text-xs border rounded-2xl transition-colors flex items-center justify-between ${
                          isSelected
                            ? 'border-[#D94F7C] bg-[#FFF9F6] text-[#D94F7C] font-bold ring-1 ring-[#D94F7C]'
                            : 'border-[#F3DEE7] bg-white text-[#3B2B33] hover:border-[#8C7680]'
                        }`}
                      >
                        <span>
                          {isSelected ? '● ' : '○ '}
                          {variant.name}
                        </span>
                        <span className="text-[11px]">
                          含稅 ${vTax.taxIncludedPrice.toLocaleString()}（未稅 $
                          {vTax.taxExcludedPrice.toLocaleString()}）｜剩餘 {variant.stock} 件
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="mb-5 py-2 px-3 bg-white border border-[#F3DEE7] rounded-2xl flex items-center justify-between text-xs">
                <span className="text-[#8C7680]">
                  {isPreorderOrProxy ? '目前可登記／代購名額' : '可售現貨庫存'}
                </span>
                <span className="font-bold text-[#3B2B33]">
                  剩餘 {currentStock} 件（{meta.purchaseLimit}）
                </span>
              </div>
            )}

            {/* 發票開立與買家二聯/三聯預選區 */}
            <div className="p-3.5 bg-white border border-[#F3DEE7] rounded-2xl mb-5 space-y-3 text-xs">
              <div className="flex items-start justify-between gap-2">
                <span className="font-bold text-[#3B2B33] whitespace-nowrap">發票與報帳憑證：</span>
                <span className="text-right font-medium text-[#D94F7C]">
                  {invoiceCapObj?.label || '個人二手讓渡'}
                </span>
              </div>

              {meta.invoiceCapability === 'invoice' && (
                <div className="pt-2 border-t border-[#F3DEE7] space-y-2.5">
                  <div className="text-[11px] text-[#8C7680]">
                    賣家支援：{meta.invoiceTypes.join('、')}
                  </div>
                  <div className="font-medium text-[#3B2B33]">
                    預選您的發票需求（將自動帶入私訊明細）：
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setBuyerInvoiceChoice('personal_2')}
                      className={`py-1.5 px-2 border rounded-2xl text-xs ${
                        buyerInvoiceChoice === 'personal_2'
                          ? 'border-[#D94F7C] bg-[#FFF9F6] text-[#D94F7C] font-bold'
                          : 'border-[#F3DEE7] text-[#8C7680]'
                      }`}
                    >
                      二聯式發票（對個人）
                    </button>
                    <button
                      type="button"
                      onClick={() => setBuyerInvoiceChoice('company_3')}
                      className={`py-1.5 px-2 border rounded-2xl text-xs ${
                        buyerInvoiceChoice === 'company_3'
                          ? 'border-[#D94F7C] bg-[#FFF9F6] text-[#D94F7C] font-bold'
                          : 'border-[#F3DEE7] text-[#8C7680]'
                      }`}
                    >
                      三聯式發票（對公司報帳）
                    </button>
                  </div>

                  {buyerInvoiceChoice === 'company_3' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      <input
                        type="text"
                        value={companyTitle}
                        onChange={(e) => setCompanyTitle(e.target.value)}
                        placeholder="輸入買受人公司抬頭"
                        className="px-2.5 py-1.5 border border-[#F3DEE7] bg-[#FFF9F6] text-xs"
                      />
                      <input
                        type="text"
                        maxLength={8}
                        value={companyTaxId}
                        onChange={(e) => setCompanyTaxId(e.target.value)}
                        placeholder="輸入 8 碼統一編號"
                        className="px-2.5 py-1.5 border border-[#F3DEE7] bg-[#FFF9F6] text-xs font-mono"
                      />
                    </div>
                  )}

                  {buyerInvoiceChoice === 'personal_2' && (
                    <input
                      type="text"
                      value={carrierCode}
                      onChange={(e) => setCarrierCode(e.target.value)}
                      placeholder="選填：手機條碼載具（例 /ABC1234）或留空索取紙本"
                      className="w-full px-2.5 py-1.5 border border-[#F3DEE7] bg-[#FFF9F6] text-xs"
                    />
                  )}
                </div>
              )}
            </div>

            {/* 交易條件與保固資訊 */}
            <div className="border-t border-[#F3DEE7] pt-4 mb-5 space-y-2 text-xs text-[#8C7680]">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="font-medium text-[#3B2B33]">運費規則：</span>
                  {meta.shippingFeeRule}
                </div>
                <div>
                  <span className="font-medium text-[#3B2B33]">出貨時效：</span>
                  {meta.leadTime}
                </div>
                <div>
                  <span className="font-medium text-[#3B2B33]">售後保固：</span>
                  {meta.warranty}
                </div>
                <div>
                  <span className="font-medium text-[#3B2B33]">支援交付：</span>
                  {meta.deliveryMethods.join(' / ')}
                </div>
              </div>
              {product.stores?.meetup_location && (
                <div>
                  <span className="font-medium text-[#3B2B33]">面交地點：</span>{' '}
                  {product.stores.meetup_location}
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-[#F3DEE7] space-y-3">
            {isPreorderOrProxy && (
              <label className="flex items-start space-x-2 text-xs text-[#3B2B33] bg-[#FFF9F6] p-2.5 border border-[#F3DEE7] cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedToPreorderTerms}
                  onChange={(e) => setAgreedToPreorderTerms(e.target.checked)}
                  className="mt-0.5 accent-[#D94F7C]"
                />
                <span>
                  我已詳閱本商品為<strong>【{fulfillObj?.badge}】</strong>
                  ，了解較長備貨等待期，並同意若遇現場沒買到／缺貨砍單時，依賣家所列之取消與退費保障條款辦理。
                </span>
              </label>
            )}

            <button
              type="button"
              disabled={isPreorderOrProxy && !agreedToPreorderTerms}
              onClick={() => setIsModalOpen(true)}
              className="w-full h-12 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-medium tracking-wider rounded-2xl transition-colors flex items-center justify-center disabled:opacity-40"
            >
              {isPreorderOrProxy
                ? '查看賣家聯絡方式 ／ 產生預購・代購登記與退費保障單'
                : '查看賣家聯絡方式 ／ 產生發票與採購洽詢單'}
            </button>
            <p className="text-[11px] text-[#8C7680] text-center">
              本平台僅提供去中心化商品資訊刊登與媒合看板服務，不介入買賣雙方實質交易、金流收付與商品交付，亦不承擔買賣履約與瑕疵擔保責任。
            </p>
          </div>
        </div>
      </div>

      <section className="mt-12 pt-8 border-t border-[#F3DEE7]">
        <h2 className="text-xs font-semibold tracking-wider text-[#3B2B33] mb-3 uppercase">
          商品說明與物況備註
        </h2>
        <div className="bg-white p-6 border border-[#F3DEE7] rounded-2xl text-xs leading-relaxed text-[#3B2B33] whitespace-pre-line">
          {cleanDescription || '賣家未提供進一步備註。'}
        </div>
      </section>

      {/* 狀態分級說明：幫買家看懂賣家標示，缺陷須明示 */}
      <div className="mt-6">
        <ConditionGuideSection variant="buyer" currentCondition={meta.condition} />
      </div>

      {/* 聯繫賣家與一鍵複製採購/預購退費保障明細彈窗 */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#F3DEE7] w-full max-w-lg rounded-2xl p-6 shadow-soft max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#F3DEE7] mb-4">
              <h3 className="text-sm font-bold text-[#3B2B33]">
                聯繫賣家：{product.stores?.name || '實名認證賣場'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-[#8C7680] hover:text-[#3B2B33] text-sm"
              >
                ✕
              </button>
            </div>

            <div className="mb-5 p-3.5 bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-[#3B2B33]">
                  📋 採購／代購登記與退費保障明細（可直接複製貼給賣家）
                </span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(buildOrderInquiryText(), 'inquiry')}
                  className="px-2.5 py-1 bg-[#D94F7C] text-white text-[11px] rounded-2xl"
                >
                  {copyStatus === 'inquiry' ? '✓ 已複製明細' : '一鍵複製洽詢單'}
                </button>
              </div>
              <pre className="text-[11px] text-[#3B2B33] whitespace-pre-wrap font-sans bg-white p-2.5 border border-[#F3DEE7]">
                {buildOrderInquiryText()}
              </pre>
            </div>

            <div className="mb-5 p-3.5 bg-white border border-[#F3DEE7] rounded-2xl space-y-2">
              <div className="text-xs font-bold text-[#3B2B33]">✉️ 送出洽詢，系統寄信通知賣家</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input value={buyerName} onChange={(e) => setBuyerName(e.target.value)} placeholder="買家姓名 *" className="px-3 py-2 text-xs border border-[#F3DEE7] bg-[#FFF9F6] rounded-2xl" />
                <input value={buyerPhone} onChange={(e) => setBuyerPhone(e.target.value)} placeholder="買家電話 *" className="px-3 py-2 text-xs border border-[#F3DEE7] bg-[#FFF9F6] rounded-2xl" />
                <input type="email" value={buyerEmail} onChange={(e) => setBuyerEmail(e.target.value)} placeholder="買家電子信箱 *" className="px-3 py-2 text-xs border border-[#F3DEE7] bg-[#FFF9F6] rounded-2xl" />
              </div>
              <button type="button" onClick={submitInquiry} disabled={inquirySubmitting} className="w-full py-2.5 bg-[#D94F7C] hover:bg-[#B93A66] disabled:opacity-60 text-white text-xs font-bold rounded-2xl">
                {inquirySubmitting ? '送出中...' : '送出洽詢並通知賣家信箱'}
              </button>
              {inquiryResult && <p className="text-[11px] text-[#3B2B33]">{inquiryResult}</p>}
            </div>

            <div className="space-y-3 mb-6">
              {product.stores?.contact_line && (
                <div className="p-3 bg-[#FFF9F6] border border-[#F3DEE7] flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-[#8C7680]">賣家 LINE ID</div>
                    <div className="text-xs font-bold text-[#3B2B33]">
                      {product.stores.contact_line}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(product.stores!.contact_line!, 'line')}
                    className="text-xs px-3 py-1 border border-[#F3DEE7] bg-white hover:bg-[#FFF9F6]"
                  >
                    {copyStatus === 'line' ? '已複製' : '複製 LINE ID'}
                  </button>
                </div>
              )}

              {product.stores?.contact_phone && (
                <div className="p-3 bg-[#FFF9F6] border border-[#F3DEE7] flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-[#8C7680]">賣家聯絡電話</div>
                    <div className="text-xs font-bold text-[#3B2B33]">
                      {product.stores.contact_phone}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(product.stores!.contact_phone!, 'phone')}
                    className="text-xs px-3 py-1 border border-[#F3DEE7] bg-white hover:bg-[#FFF9F6]"
                  >
                    {copyStatus === 'phone' ? '已複製' : '複製電話'}
                  </button>
                </div>
              )}
            </div>

            <div className="text-[11px] text-[#8C7680] bg-[#FFF9F6] p-3 border border-[#F3DEE7] leading-relaxed mb-4">
              免責聲明：本平台僅提供去中心化商品資訊刊登與媒合看板服務，不介入買賣雙方實質交易、金流收付與商品交付，亦不承擔買賣履約與瑕疵擔保責任。
            </div>

            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                setIsReportOpen(true);
              }}
              className="w-full py-2 mb-4 border border-[#D94F7C] bg-white text-xs font-bold text-[#D94F7C] hover:bg-[#FFF9F6] rounded-2xl"
            >
              覺得此商品可疑？⚑ 檢舉此商品 →
            </button>

            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="w-full py-2 border border-[#F3DEE7] bg-white text-xs text-[#3B2B33] hover:bg-[#FFF9F6]"
            >
              關閉視窗
            </button>
          </div>
        </div>
      )}
      {/* 檢舉可疑商品：以現有聯絡管道處理，不新增後端 API */}
      {isReportOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#F3DEE7] w-full max-w-lg rounded-2xl p-6 shadow-soft max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#F3DEE7] mb-4">
              <h3 className="text-sm font-bold text-[#3B2B33]">⚑ 檢舉可疑商品</h3>
              <button
                type="button"
                onClick={() => setIsReportOpen(false)}
                className="text-[#8C7680] hover:text-[#3B2B33] text-sm"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-[#8C7680] leading-relaxed mb-4">
              若此商品疑似詐騙、盜圖、與描述嚴重不符或要求先匯款，請告訴我們。
              檢舉會以私密方式處理，不會公開你的身份；涉及交易糾紛請保留對話與匯款紀錄。
            </p>

            <div className="space-y-3 text-xs mb-4">
              <div>
                <label className="block font-bold text-[#3B2B33] mb-1">檢舉原因</label>
                <select
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  className="w-full px-3 py-2 border border-[#F3DEE7] bg-[#FFF9F6]"
                >
                  <option>疑似詐騙／要求先匯款</option>
                  <option>商品與描述嚴重不符</option>
                  <option>盜圖／冒用他人商品照片</option>
                  <option>假冒品牌或來路不明</option>
                  <option>其他可疑情形</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-[#3B2B33] mb-1">
                  補充說明（選填：可疑之處、對話截圖重點）
                </label>
                <textarea
                  rows={3}
                  value={reportDetail}
                  onChange={(e) => setReportDetail(e.target.value)}
                  placeholder="例：賣家要求先匯款到個人帳戶才出貨，且拒絕面交驗貨。"
                  className="w-full px-3 py-2 border border-[#F3DEE7] bg-[#FFF9F6] focus:bg-white focus:outline-none focus:border-[#D94F7C]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  value={reportName}
                  onChange={(e) => setReportName(e.target.value)}
                  placeholder="稱呼（選填）"
                  className="px-3 py-2 border border-[#F3DEE7] bg-[#FFF9F6]"
                />
                <input
                  value={reportEmail}
                  onChange={(e) => setReportEmail(e.target.value)}
                  placeholder="聯絡信箱（選填）"
                  className="px-3 py-2 border border-[#F3DEE7] bg-[#FFF9F6]"
                />
              </div>
              <div className="p-3 bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl">
                <div className="font-bold text-[#3B2B33] mb-1">將送出的檢舉內容預覽</div>
                <pre className="text-[11px] text-[#3B2B33] whitespace-pre-wrap font-sans">
                  {buildReportText()}
                </pre>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={submitReport}
                disabled={reportSubmitting || reportSubmitted}
                className="block w-full py-2.5 bg-[#D94F7C] hover:bg-[#B93A66] disabled:opacity-60 text-white text-xs font-bold text-center rounded-2xl"
              >
                {reportSubmitted ? '✓ 檢舉已送出，平台將私密處理' : reportSubmitting ? '送出中...' : '送出檢舉（私密）'}
              </button>
              <a
                href={reportMailto}
                className="block w-full py-2.5 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-xs font-bold text-center rounded-2xl"
              >
                寄出檢舉信（開啟信箱）
              </a>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(buildReportText());
                  setReportCopyStatus('report');
                  setTimeout(() => setReportCopyStatus(null), 2500);
                }}
                className="w-full py-2 border border-[#F3DEE7] bg-white text-xs text-[#3B2B33] hover:bg-[#FFF9F6] rounded-2xl"
              >
                {reportCopyStatus === 'report' ? '✓ 已複製檢舉內容' : '複製檢舉內容'}
              </button>
              <Link
                href="/contact"
                className="block w-full py-2 text-center text-xs text-[#D94F7C] underline"
              >
                或改用聯絡頁面表單檢舉（類別選「檢舉違規與警政協查」）→
              </Link>
              <button
                type="button"
                onClick={() => setIsReportOpen(false)}
                className="w-full py-2 text-xs text-[#8C7680] hover:text-[#3B2B33]"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
