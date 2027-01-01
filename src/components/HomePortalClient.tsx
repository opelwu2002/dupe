'use client';

import React, { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import {
  decodeDescriptionAndMeta,
  calculateTaxBreakdown,
  encodeDescriptionWithMeta,
  FULFILLMENT_TYPE_OPTIONS,
  PRODUCT_CATEGORIES,
  getConditionLabel,
  getEffectiveFulfillment,
  getFulfillmentBadge,
} from '@/lib/productMeta';
import {
  PortalConfig,
  DEFAULT_PORTAL_CONFIG,
  evaluateScheduleState,
  QuickFilterMode,
  scrubSupportContact,
} from '@/lib/portalConfig';
import PillarGuideSection from '@/components/PillarGuideSection';
import FeeCalculator from '@/components/FeeCalculator';

export interface PortalProductItem {
  id: string;
  store_id?: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  status?: string;
  created_at?: string;
  isDemo?: boolean;
  product_variants?: Array<{ name: string; price: number; stock: number }>;
  stores: {
    id?: string;
    name: string;
    meetup_location: string;
    description?: string;
    contact_line?: string;
    custom_shipping_note?: string;
  } | null;
}

export interface PortalStoreItem {
  id: string;
  name: string;
  description: string;
  contact_line: string;
  contact_phone: string;
  meetup_location: string;
  custom_shipping_note: string;
}

interface HomePortalClientProps {
  initialProducts: PortalProductItem[];
  initialStores: PortalStoreItem[];
  initialPortalConfig?: PortalConfig;
}

const SHOWCASE_DEMO_PRODUCTS: PortalProductItem[] = [
  {
    id: 'demo-proxy-jjk',
    title: '【日本原宿展場代購】咒術迴戰 五條悟／夏油傑 高透壓克力立牌（沒買到全額退費）',
    price: 680,
    images: ['https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&q=80'],
    isDemo: true,
    description: encodeDescriptionWithMeta('日本東京展場連線代購，現場若完售沒買到於 24 小時內全額退費取消。', {
      category: '日貨／動漫周邊／展覽代購',
      condition: '全新代購／預購品 (Pre-order / Proxy)',
      brand: '日本東京展場限定',
      hasMultiSpec: true,
      stock: 10,
      deliveryMethods: ['店到店（7-11 / 全家）', '面交當面點交'],
      taxMode: 'tax_free',
      invoiceCapability: 'none',
      invoiceTypes: [],
      fulfillmentType: 'proxy',
      orderCutoffDate: '11/25 23:59',
      estimatedArrival: '預計 12 月上旬抵台',
      paymentTerm: 'pay_after_secured',
      depositPercent: 30,
      shortagePolicy: '免預付登記制：採購當下若現場完售沒買到，賣家直接通知取消該筆登記，買賣雙方互不負賠償責任',
      buyerCancelRule: '收單前可免費取消',
      purchaseLimit: '每人每款限購 2 件',
      negotiable: '不二價（一口價）',
      shippingFeeRule: '買方負擔運費（依實支計）',
      leadTime: '日本連線／海外代購（採購後約 7～14 個工作天抵台寄出）',
      warranty: '全新專櫃／日本官方正品代購保證（未買到全額退費）',
    }),
    stores: {
      name: '秋葉原連線代購社',
      meetup_location: '台北捷運忠孝復興站',
      custom_shipping_note: '7-11 店到店或台北面交',
    },
  },
  {
    id: 'demo-bag-muji',
    title: '【日本專櫃現貨】極簡有機棉防潑水肩背托特包・通勤筆電收納袋',
    price: 1280,
    images: ['https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&q=80'],
    isDemo: true,
    description: encodeDescriptionWithMeta('厚磅有機帆布製作，內附 14 吋筆電緩衝夾層。', {
      category: '精品／服飾鞋包',
      condition: '全新未拆 (New)',
      brand: 'MUJI Labo 選品',
      hasMultiSpec: false,
      stock: 5,
      deliveryMethods: ['店到店（7-11 / 全家）', '面交當面點交'],
      taxMode: 'tax_included',
      invoiceCapability: 'invoice',
      invoiceTypes: ['二聯式發票（對個人／自然人買家）', '三聯式發票（對公司行號／附統一編號與抬頭）'],
      fulfillmentType: 'in_stock',
      orderCutoffDate: '',
      estimatedArrival: '',
      paymentTerm: 'full_upfront',
      depositPercent: 30,
      shortagePolicy: '',
      buyerCancelRule: '',
      purchaseLimit: '不限購',
      negotiable: '多件合購可議價',
      shippingFeeRule: '賣方負擔（本商品免運費）',
      leadTime: '現貨（24～48小時內寄出）',
      warranty: '全新專櫃／官方正品保證',
    }),
    stores: {
      name: '原質日常工作室',
      meetup_location: '台北市松山區捷運松山站',
      custom_shipping_note: '全館免運店到店',
    },
  },
  {
    id: 'demo-3c-umpc',
    title: '【企業可報帳・附三聯發票】日本製輕薄行動商務筆電 / 行動工作站（近全新盒裝完整）',
    price: 18500,
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80'],
    isDemo: true,
    description: encodeDescriptionWithMeta('公司汰換備機，外觀 95 成新，可開立三聯式統一發票供企業報帳扣抵。', {
      category: '3C數位／筆電家電',
      condition: '近全新・僅拆檢 (Like New)',
      brand: '日本商務機種',
      hasMultiSpec: false,
      stock: 2,
      deliveryMethods: ['郵寄 / 宅配寄送', '面交當面點交'],
      taxMode: 'tax_included',
      invoiceCapability: 'invoice',
      invoiceTypes: ['二聯式發票（對個人／自然人買家）', '三聯式發票（對公司行號／附統一編號與抬頭）'],
      fulfillmentType: 'in_stock',
      orderCutoffDate: '',
      estimatedArrival: '',
      paymentTerm: 'cod_or_meetup',
      depositPercent: 30,
      shortagePolicy: '',
      buyerCancelRule: '',
      purchaseLimit: '不限購',
      negotiable: '誠可小議（歡迎私訊討論）',
      shippingFeeRule: '面交免運／寄送由買方自理',
      leadTime: '現貨（24～48小時內寄出）',
      warranty: '賣家個人保固 7 天（非人為機能故障可退）',
    }),
    stores: {
      name: '松北數位整備室',
      meetup_location: '台北市中山區南京復興站',
      custom_shipping_note: '建議高單價3C當面點交測試',
    },
  },
  {
    id: 'demo-stone-hualien',
    title: '【花蓮立霧溪天然原石】收藏級台灣白玉髓／豐田玉雅石擺件（附實木底座）',
    price: 4200,
    images: ['https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80'],
    isDemo: true,
    description: encodeDescriptionWithMeta('天然無酸洗原石，溫潤透光，適合書房案頭擺設。', {
      category: '古董／原石雅石收藏',
      condition: '歲月老件／收藏品 (Vintage)',
      brand: '花蓮天然溪石',
      hasMultiSpec: false,
      stock: 1,
      deliveryMethods: ['郵寄 / 宅配寄送', '面交當面點交'],
      taxMode: 'tax_free',
      invoiceCapability: 'personal_declaration',
      invoiceTypes: [],
      fulfillmentType: 'in_stock',
      orderCutoffDate: '',
      estimatedArrival: '',
      paymentTerm: 'cod_or_meetup',
      depositPercent: 30,
      shortagePolicy: '',
      buyerCancelRule: '',
      purchaseLimit: '限量孤品／最後現貨（售完即止）',
      negotiable: '誠可小議（歡迎私訊討論）',
      shippingFeeRule: '賣方負擔（本商品免運費）',
      leadTime: '現貨（24～48小時內寄出）',
      warranty: '二手／實品現況點交（售出無退換）',
    }),
    stores: {
      name: '東海岸山海石藝',
      meetup_location: '台北／花蓮皆可約定面交',
      custom_shipping_note: '氣泡布厚實防撞宅配',
    },
  },
  {
    id: 'demo-home-ceramic',
    title: '【日本美濃燒預購】溫潤手作白瓷圓口茶杯與胡桃木托盤組（兩件組）',
    price: 880,
    images: ['https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80'],
    isDemo: true,
    description: encodeDescriptionWithMeta('日本窯場直送預購，若遇窯場缺貨將全額無息退還訂金。', {
      category: '居家生活／無印良物',
      condition: '全新代購／預購品 (Pre-order / Proxy)',
      brand: '日本岐阜美濃燒',
      hasMultiSpec: false,
      stock: 8,
      deliveryMethods: ['店到店（7-11 / 全家）', '郵寄 / 宅配寄送'],
      taxMode: 'tax_included',
      invoiceCapability: 'receipt',
      invoiceTypes: [],
      fulfillmentType: 'preorder',
      orderCutoffDate: '11/30',
      estimatedArrival: '預計 12 月中旬到貨',
      paymentTerm: 'deposit_balance',
      depositPercent: 30,
      shortagePolicy: '沒買到／缺貨／官方砍單：賣家主動通知取消訂單，並於 24 小時內 100% 全額無息退還已付款項（不扣跨行手續費）',
      buyerCancelRule: '收單前可免費取消',
      purchaseLimit: '不限購',
      negotiable: '不二價（一口價）',
      shippingFeeRule: '買方負擔運費（依實支計）',
      leadTime: '預購較長備貨（依官方發售／預計到貨月份依序寄出）',
      warranty: '全新專櫃／官方正品保證',
    }),
    stores: {
      name: '山林器物舍',
      meetup_location: '台北市大安區捷運忠孝新生站',
      custom_shipping_note: '易碎品雙層防撞包裝',
    },
  },
];

const CATEGORY_SUBTAGS: Record<string, string[]> = {
  '精品／服飾鞋包': ['托特包', '真皮肩背包', '日本女裝'],
  '日貨／動漫周邊／展覽代購': ['咒術迴戰', '趴娃/立牌', '日本連線'],
  '3C數位／筆電家電': ['商務筆電', 'UMPC', '機械鍵盤'],
  '居家生活／無印良物': ['亞麻收納', '美濃燒陶器', '檜木桌燈'],
  '古董／原石雅石收藏': ['白玉髓', '台灣豐田玉', '立霧溪原石'],
  '書籍／文具小物': ['同人誌', '日文畫集', '鋼筆墨水'],
  '美妝保養／個人清潔': ['日本藥妝', '專櫃香氛', '旅用組'],
  '其他精選好物': ['限量孤品', '企業報帳品', '雙北面交'],
};

export default function HomePortalClient({
  initialProducts,
  initialStores,
  initialPortalConfig,
}: HomePortalClientProps) {
  const router = useRouter();
  const [portalConfig, setPortalConfig] = useState<PortalConfig>(
    scrubSupportContact(initialPortalConfig || DEFAULT_PORTAL_CONFIG)
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('全部商品');
  const [quickFilter, setQuickFilter] = useState<QuickFilterMode>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'popular' | 'price_asc' | 'price_desc'>(
    'newest'
  );
  // 價格區間與面交地區：只用現有資料欄位（products.price、stores.meetup_location）
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [meetupFilter, setMeetupFilter] = useState('全部地區');
  const [includeDemoShowcase, setIncludeDemoShowcase] = useState<boolean>(
    initialPortalConfig?.defaultShowDemoProducts ?? true
  );
  const [activeSlide, setActiveSlide] = useState(0);

  const [userInfo, setUserInfo] = useState<{
    name: string;
    email: string;
    idCard: string;
    hasStore: boolean;
    storeName: string;
  } | null>(null);

  // 依據後台設定與當前台灣時間，過濾出正在生效中的輪播活動與樓層
  const activeHeroSlides = useMemo(() => {
    const valid = (portalConfig.heroCampaigns || []).filter(
      (c) => evaluateScheduleState(c).isVisibleOnFrontend
    );
    return valid.length > 0 ? valid : DEFAULT_PORTAL_CONFIG.heroCampaigns.slice(0, 1);
  }, [portalConfig.heroCampaigns]);

  const activeFloors = useMemo(() => {
    return (portalConfig.floors || []).filter(
      (fl) => evaluateScheduleState(fl).isVisibleOnFrontend
    );
  }, [portalConfig.floors]);

  const featuredStore = useMemo(() => {
    if (portalConfig.featuredStoreId) {
      const found = initialStores.find((s) => s.id === portalConfig.featuredStoreId);
      if (found) return found;
    }
    return initialStores[0] || null;
  }, [portalConfig.featuredStoreId, initialStores]);

  useEffect(() => {
    // 確保前端載入時同步最新 CMS 設定
    fetch('/api/system', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'get_portal_config' }),
    })
      .then((r) => r.json())
      .then((res) => {
        if (res.ok && res.portalConfig) {
          setPortalConfig(scrubSupportContact(res.portalConfig));
          setIncludeDemoShowcase(res.portalConfig.defaultShowDemoProducts ?? true);
        }
      })
      .catch(() => {});

    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        const meta = user.user_metadata || {};
        const myStore = initialStores.find((s) => s.name && user.id);
        setUserInfo({
          name: meta.full_name || user.email?.split('@')[0] || '實名會員',
          email: user.email || '',
          idCard: meta.id_card_number
            ? `${meta.id_card_number.slice(0, 3)}*****${meta.id_card_number.slice(-2)}`
            : '已實名認證',
          hasStore: Boolean(myStore),
          storeName: myStore?.name || '',
        });
      }
    });
  }, [initialStores]);

  useEffect(() => {
    if (activeSlide >= activeHeroSlides.length) {
      setActiveSlide(0);
    }
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % activeHeroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeHeroSlides.length, activeSlide]);

  const allMergedProducts = useMemo(() => {
    const realItems = initialProducts.map((p) => ({ ...p, isDemo: false }));
    if (!includeDemoShowcase) return realItems;
    return [...realItems, ...SHOWCASE_DEMO_PRODUCTS];
  }, [initialProducts, includeDemoShowcase]);

  // 面交地區選項：只取現有商品實際有的 stores.meetup_location，不編造地區
  const meetupOptions = useMemo(() => {
    const seen = new Set<string>();
    allMergedProducts.forEach((p) => {
      const loc = (p.stores?.meetup_location || '').trim();
      if (loc) seen.add(loc);
    });
    return Array.from(seen).sort();
  }, [allMergedProducts]);

  const filteredProducts = useMemo(() => {
    const min = minPrice.trim() === '' ? null : Number(minPrice);
    const max = maxPrice.trim() === '' ? null : Number(maxPrice);
    // 熱門推薦：符合後台設定的熱門關鍵字者優先，其次實名商品優先
    const hotTerms = (portalConfig.hotKeywords || [])
      .flatMap((t) => [t.label, t.keyword || ''])
      .filter(Boolean)
      .map((t) => t.toLowerCase());
    const matchesHot = (item: PortalProductItem) => {
      if (hotTerms.length === 0) return false;
      const { meta } = decodeDescriptionAndMeta(item.description, item.product_variants);
      const haystack = `${item.title} ${meta.category} ${meta.brand || ''} ${
        item.stores?.name || ''
      }`.toLowerCase();
      return hotTerms.some((t) => haystack.includes(t));
    };

    return allMergedProducts
      .filter((item) => {
        const { cleanDescription, meta } = decodeDescriptionAndMeta(
          item.description,
          item.product_variants
        );
        if (selectedCategory !== '全部商品' && meta.category !== selectedCategory) {
          return false;
        }
        if (meetupFilter !== '全部地區') {
          if ((item.stores?.meetup_location || '').trim() !== meetupFilter) return false;
        }
        if (min !== null && !Number.isNaN(min) && item.price < min) return false;
        if (max !== null && !Number.isNaN(max) && item.price > max) return false;
        if (quickFilter === 'in_stock' && getEffectiveFulfillment(meta, item.title) !== 'in_stock') {
          return false;
        }
        if (quickFilter === 'preorder_proxy' && !['preorder','proxy','group_buy','custom'].includes(getEffectiveFulfillment(meta, item.title))) {
          return false;
        }
        if (
          quickFilter === 'invoice_only' &&
          meta.invoiceCapability !== 'invoice' &&
          meta.invoiceCapability !== 'receipt'
        ) {
          return false;
        }
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            item.title.toLowerCase().includes(q) ||
            cleanDescription.toLowerCase().includes(q) ||
            (item.stores?.name || '').toLowerCase().includes(q) ||
            meta.category.toLowerCase().includes(q) ||
            (meta.brand || '').toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.price - b.price;
        if (sortBy === 'price_desc') return b.price - a.price;
        if (sortBy === 'popular') {
          const hotA = matchesHot(a) ? 0 : 1;
          const hotB = matchesHot(b) ? 0 : 1;
          if (hotA !== hotB) return hotA - hotB;
        }
        if (!a.isDemo && b.isDemo) return -1;
        if (a.isDemo && !b.isDemo) return 1;
        return 0;
      });
  }, [
    allMergedProducts,
    selectedCategory,
    quickFilter,
    searchQuery,
    sortBy,
    minPrice,
    maxPrice,
    meetupFilter,
    portalConfig.hotKeywords,
  ]);

  const stats = useMemo(() => {
    let invoiceCount = 0;
    let preorderCount = 0;
    // 統計只計真實上架商品，策展範例（isDemo）不計入首頁統計
    allMergedProducts
      .filter((p) => !p.isDemo)
      .forEach((p) => {
      const { meta } = decodeDescriptionAndMeta(p.description, p.product_variants);
      if (meta.invoiceCapability === 'invoice' || meta.invoiceCapability === 'receipt') {
        invoiceCount++;
      }
      if (['preorder','proxy','group_buy','custom'].includes(getEffectiveFulfillment(meta, p.title))) {
        preorderCount++;
      }
      });
    return {
      totalReal: initialProducts.length,
      // 全站展售品項只計真實商品，不含策展範例
      totalDisplay: initialProducts.length,
      storeCount: Math.max(1, initialStores.length),
      invoiceCount,
      preorderCount,
    };
  }, [allMergedProducts, initialProducts.length, initialStores.length]);

  const scrollToExplorer = (category?: string, filter?: QuickFilterMode, keyword?: string) => {
    if (category !== undefined) setSelectedCategory(category);
    if (filter !== undefined) setQuickFilter(filter);
    if (keyword !== undefined) setSearchQuery(keyword);
    const el = document.getElementById('dupe-product-explorer');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const renderProductCard = (item: PortalProductItem) => {
    const { meta } = decodeDescriptionAndMeta(item.description, item.product_variants);
    const taxInfo = calculateTaxBreakdown(item.price, meta.taxMode);
    const effFulfillment = getEffectiveFulfillment(meta, item.title);
    const isPreorderOrProxy = ['preorder','proxy','group_buy','custom'].includes(effFulfillment);
    const cardHref = item.isDemo ? '/dashboard/products/new' : `/products/${item.id}`;

    return (
      <Link
        key={item.id}
        href={cardHref}
        className="group bg-white border border-[#F3DEE7] rounded-3xl overflow-hidden shadow-soft hover:shadow-lift hover:border-[#D94F7C] hover:-translate-y-1 transition-all flex flex-col justify-between"
      >
        <div>
          <div className="relative aspect-square bg-[#FFF9F6] overflow-hidden flex items-center justify-center border-b border-[#F3DEE7]">
            {item.images && item.images[0] ? (
              <img
                src={item.images[0]}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            ) : (
              <span className="text-xs text-[#8C7680]">無商品圖片</span>
            )}

            <div className="absolute top-2 left-2 flex flex-wrap gap-1 pr-2">
              {!item.isDemo ? (
                <span className="px-2.5 py-0.5 text-[10px] font-bold bg-[#D94F7C] text-white rounded-full">
                  實名賣家上架
                </span>
              ) : (
                <span className="px-2.5 py-0.5 text-[10px] font-bold bg-amber-400 text-black border border-amber-600 rounded-full">
                  策展範例・非真實商品
                </span>
              )}
              <span
                className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full ${
                  isPreorderOrProxy ? 'bg-[#8B7BC7] text-white' : 'bg-[#3B2B33] text-white'
                }`}
              >
                {getFulfillmentBadge(meta, item.title)}
              </span>
              {meta.invoiceCapability === 'invoice' && (
                <span className="px-2.5 py-0.5 text-[10px] bg-white/95 border border-[#D94F7C] text-[#D94F7C] font-bold rounded-full">
                  可開發票
                </span>
              )}
              {meta.invoiceCapability === 'receipt' && (
                <span className="px-2.5 py-0.5 text-[10px] bg-white/95 border border-[#3B2B33] text-[#3B2B33] font-medium rounded-full">
                  可開收據
                </span>
              )}
            </div>

            {isPreorderOrProxy && (
              <div className="absolute bottom-0 inset-x-0 bg-[#D94F7C]/90 text-white text-[10px] px-2.5 py-1 flex justify-between items-center">
                <span>⏳ {meta.estimatedArrival || '較長備貨'}</span>
                <span>✓ 賣家承諾沒買到100%退費</span>
              </div>
            )}
          </div>

          <div className="p-3.5 space-y-1.5">
            <div className="text-[11px] text-[#8C7680] flex justify-between items-center">
              <span className="font-medium text-[#3B2B33] truncate max-w-[55%]">
                {item.stores?.name || '實名認證賣家'}
              </span>
              <span className="truncate max-w-[42%]">
                {item.stores?.meetup_location || '店到店/面交'}
              </span>
            </div>

            <h3 className="text-xs sm:text-sm font-medium text-[#3B2B33] line-clamp-2 leading-snug group-hover:text-[#D94F7C] transition-colors min-h-[2.5rem]">
              {item.title}
            </h3>
          </div>
        </div>

        <div className="px-3.5 pb-3.5 pt-2 border-t border-[#F3DEE7]/70 space-y-1">
          <div className="flex items-baseline justify-between">
            <span className="text-sm sm:text-base font-bold text-[#D94F7C]">
              含稅 NT$ {taxInfo.taxIncludedPrice.toLocaleString()}
            </span>
            <span className="text-[11px] text-[#8C7680]">
              未稅 ${taxInfo.taxExcludedPrice.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between text-[10px] text-[#8C7680]">
            <span>{getConditionLabel(meta.condition, item.title)}</span>
            <span>{meta.shippingFeeRule.includes('免運') ? '★ 免運費' : '運費依約定'}</span>
          </div>
        </div>
      </Link>
    );
  };

  const currentSlide = activeHeroSlides[activeSlide] || activeHeroSlides[0];

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-10">
      <h1 className="sr-only">DUPE 嘟屁｜零抽成、實名認證的 P2P 拍賣資訊平台</h1>
      {/* 1. 頂部搜尋列 ＋ 熱門關鍵字 ＋ 防詐騙提醒條 */}
      <section className="bg-gradient-to-br from-white via-white to-[#FDF2F6] border border-[#F3DEE7] rounded-3xl p-4 shadow-soft">
        <p className="text-sm sm:text-base font-bold text-[#3B2B33] mb-3">
          二手與代購好物看板：直接聯繫賣家，平台不抽成
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-8 space-y-2">
            <div className="flex">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2.5 text-xs bg-[#FFF9F6] border border-r-0 border-[#F3DEE7] text-[#3B2B33] font-medium focus:outline-none rounded-l-2xl"
              >
                <option value="全部商品">全站分類</option>
                {PRODUCT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c.split('／')[0]}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="輸入商品關鍵字、品牌、賣場名稱（例：手提購物袋、日貨小判、五條悟、三聯發票）..."
                className="flex-1 px-3.5 py-2.5 text-xs sm:text-sm border border-[#F3DEE7] bg-white focus:outline-none focus:border-[#D94F7C]"
              />
              <button
                type="button"
                onClick={() => scrollToExplorer()}
                className="px-6 py-2.5 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-xs font-bold tracking-wider rounded-r-2xl transition-colors"
              >
                搜尋看板
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#8C7680]">
              <span className="font-bold text-[#3B2B33]">熱門搜尋：</span>
              {(portalConfig.hotKeywords && portalConfig.hotKeywords.length > 0
                ? portalConfig.hotKeywords
                : DEFAULT_PORTAL_CONFIG.hotKeywords
              ).map((tag) => (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => {
                    if (tag.filterMode) {
                      scrollToExplorer('全部商品', tag.filterMode, '');
                    } else if (tag.keyword) {
                      scrollToExplorer('全部商品', 'all', tag.keyword);
                    } else {
                      scrollToExplorer('全部商品', 'all', tag.label);
                    }
                  }}
                  className="hover:text-[#D94F7C] hover:underline"
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="p-3 bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl flex items-start space-x-2.5">
              <span className="px-1.5 py-0.5 text-[10px] font-bold bg-[#D94F7C] text-white rounded-2xl flex-shrink-0 mt-0.5">
                防詐提醒
              </span>
              <div className="text-[11px] text-[#3B2B33] leading-relaxed">
                <div className="font-bold">{portalConfig.antiFraudTitle}</div>
                <p className="text-[#8C7680] text-[10px] mt-0.5">{portalConfig.antiFraudText}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1.5 0 抽成試算器：首頁明顯位置，手機版單欄顯示 */}
      <section aria-label="0 抽成試算器">
        <FeeCalculator />
      </section>

      {/* 1.6 賣家招募：首頁明顯位置，0 抽成免費開店 */}
      <section aria-label="賣家招募" className="bg-gradient-to-r from-[#FDEEF4] via-white to-[#F3EDFB] border border-[#F3DEE7] rounded-3xl p-5 sm:p-6 shadow-soft">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold tracking-widest text-[#D94F7C]">DUPE 嘟屁・賣家招募 ♥</p>
            <h2 className="text-lg font-bold text-[#3B2B33]">你是賣家嗎？來開一間 0 抽成的賣場</h2>
            <p className="text-xs sm:text-sm text-[#8C7680] leading-relaxed">
              成交抽成 0%、免費上架，賣多少就拿多少。註冊、開店、上架三步驟就能開店，
              台北市松山區面交、店到店都方便。
            </p>
          </div>
          <div className="flex flex-col sm:items-end gap-2 flex-shrink-0">
            <Link
              href="/become-seller"
              className="px-6 py-2.5 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-bold rounded-2xl shadow-soft transition-colors text-center"
            >
              ♥ 成為賣家・免費開店 →
            </Link>
            <Link href="/guide/sell" className="text-xs text-[#8C7680] hover:text-[#D94F7C] underline">
              先看刊登教學
            </Link>
          </div>
        </div>
      </section>

      {/* 2. 首屏三欄式黃金佈局（中間輪播與活動排程完全由後台 CMS 控制） */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-3 bg-white border border-[#F3DEE7] rounded-2xl flex flex-col justify-between overflow-hidden">
          <div>
            <div className="px-4 py-2.5 bg-gradient-to-r from-[#D94F7C] to-[#8B7BC7] text-white text-xs font-bold tracking-wider flex items-center justify-between">
              <span>☰ 全站商品分類</span>
              <span className="text-[10px] font-normal opacity-90">8 大館別</span>
            </div>
            <ul className="divide-y divide-[#F3DEE7] text-xs">
              {PRODUCT_CATEGORIES.map((cat) => {
                const subTags = CATEGORY_SUBTAGS[cat] || [];
                const isSelected = selectedCategory === cat;
                return (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => scrollToExplorer(cat, 'all')}
                      className={`w-full text-left px-3.5 py-2.5 hover:bg-[#FFF9F6] transition-colors flex items-center justify-between ${
                        isSelected ? 'bg-[#FFF9F6] font-bold text-[#D94F7C]' : 'text-[#3B2B33]'
                      }`}
                    >
                      <span className="font-medium">{cat.split('／')[0]}</span>
                      <span className="text-[11px] text-[#8C7680] truncate ml-2">
                        {subTags.slice(0, 2).join('・')}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="p-2.5 bg-[#FFF9F6] border-t border-[#F3DEE7] text-center">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('全部商品');
                setQuickFilter('all');
                setSearchQuery('');
                setMinPrice('');
                setMaxPrice('');
                setMeetupFilter('全部地區');
              }}
              className="text-[11px] text-[#D94F7C] font-medium hover:underline"
            >
              顯示全站所有品項 ({stats.totalDisplay}) →
            </button>
          </div>
        </div>

        {/* 中欄：後台動態主視覺輪播 */}
        <div className="lg:col-span-6 bg-white border border-[#F3DEE7] rounded-2xl flex flex-col justify-between overflow-hidden">
          <div className="relative flex-1 min-h-[260px] sm:min-h-[310px] bg-[#3B2B33] overflow-hidden flex items-end">
            {currentSlide && (
              <>
                <img
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-55 transition-all duration-500"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#F6C9DA]/25 via-transparent to-[#DCD2F7]/30"
                />
                <span aria-hidden className="dupe-float pointer-events-none absolute top-3 right-4 z-[5] text-xl text-white/70">
                  ♥
                </span>
                <span aria-hidden className="dupe-float-slow pointer-events-none absolute top-12 right-16 z-[5] text-sm text-white/60">
                  ✦
                </span>
                <span aria-hidden className="dupe-float pointer-events-none absolute bottom-24 right-6 z-[5] text-base text-white/50">
                  ☁
                </span>
                <div className="relative z-10 p-6 sm:p-8 text-white space-y-2.5 bg-gradient-to-t from-black/85 via-black/45 to-transparent w-full">
                  <div className="flex items-center space-x-2">
                    <span className="inline-block px-2.5 py-0.5 text-[10px] font-bold tracking-widest bg-[#D94F7C] text-white rounded-2xl">
                      {currentSlide.badge}
                    </span>
                    {currentSlide.scheduleEnabled && currentSlide.endAt && (
                      <span className="text-[10px] px-2 py-0.5 bg-black/60 border border-white/30 text-amber-200 rounded-2xl">
                        活動檔期至 {currentSlide.endAt.replace('T', ' ')}
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold leading-snug">
                    {currentSlide.title}
                  </h2>
                  <p className="text-xs text-gray-200 leading-relaxed max-w-lg">
                    {currentSlide.subtitle}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (currentSlide.customUrl && currentSlide.customUrl.trim()) {
                          router.push(currentSlide.customUrl.trim());
                        } else {
                          scrollToExplorer('全部商品', currentSlide.filterMode);
                        }
                      }}
                      className="px-4 py-2 bg-white text-[#3B2B33] hover:bg-[#FFF9F6] text-xs font-bold rounded-2xl transition-colors"
                    >
                      {currentSlide.ctaText || '立即查看'} →
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          <div
            className="grid divide-x divide-[#F3DEE7] border-t border-[#F3DEE7] bg-[#FFF9F6]"
            style={{
              gridTemplateColumns: `repeat(${Math.max(1, activeHeroSlides.length)}, minmax(0, 1fr))`,
            }}
          >
            {activeHeroSlides.map((slide, idx) => {
              const active = activeSlide === idx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onMouseEnter={() => setActiveSlide(idx)}
                  onClick={() => setActiveSlide(idx)}
                  className={`py-2.5 px-1.5 text-center text-[11px] transition-colors truncate ${
                    active ? 'bg-[#D94F7C] text-white font-bold' : 'text-[#3B2B33] hover:bg-white'
                  }`}
                >
                  {slide.tabTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* 右欄：實名會員狀態與賣家快捷中心 */}
        <div className="lg:col-span-3 bg-white border border-[#F3DEE7] rounded-2xl p-4 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center space-x-3 pb-3 border-b border-[#F3DEE7]">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D94F7C] to-[#8B7BC7] text-white flex items-center justify-center font-bold text-sm flex-shrink-0 shadow-soft">
                {userInfo ? userInfo.name.slice(0, 1) : 'DU'}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#3B2B33] truncate">
                  {userInfo ? `您好，${userInfo.name}` : '歡迎光臨 DUPE 嘟屁'}
                </div>
                <div className="text-[11px] text-[#D94F7C] font-medium">
                  {userInfo ? `✓ 實名認證 (${userInfo.idCard})` : '零抽成・實名認證拍賣'}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-center bg-[#FFF9F6] p-2.5 border border-[#F3DEE7] rounded-2xl">
              <div>
                <div className="text-[10px] text-[#8C7680]">全站展售品項</div>
                <div className="text-sm font-bold text-[#3B2B33]">{stats.totalDisplay} 件</div>
              </div>
              <div>
                <div className="text-[10px] text-[#8C7680]">可開發票/收據</div>
                <div className="text-sm font-bold text-[#D94F7C]">{stats.invoiceCount} 件</div>
              </div>
              <div>
                <div className="text-[10px] text-[#8C7680]">預購/代購保障</div>
                <div className="text-sm font-bold text-[#3B2B33]">{stats.preorderCount} 件</div>
              </div>
              <div>
                <div className="text-[10px] text-[#8C7680]">平台成交抽成</div>
                <div className="text-sm font-bold text-emerald-800">0.0%</div>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <Link
                href="/dashboard/products/new"
                className="block w-full py-2 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-center text-xs font-bold rounded-2xl transition-colors"
              >
                + 免費刊登商品（支援5圖上傳）
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/dashboard/store"
                  className="py-1.5 border border-[#F3DEE7] bg-[#FFF9F6] hover:bg-white text-[#3B2B33] text-center text-xs font-medium rounded-2xl"
                >
                  賣家管理中心
                </Link>
                {userInfo ? (
                  <Link
                    href="/admin"
                    className="py-1.5 border border-[#F3DEE7] bg-[#FFF9F6] hover:bg-white text-[#3B2B33] text-center text-xs font-medium rounded-2xl"
                  >
                    首頁與營運後台
                  </Link>
                ) : (
                  <Link
                    href="/become-seller"
                    className="py-1.5 border border-[#F3DEE7] bg-[#FFF9F6] hover:bg-white text-[#D94F7C] text-center text-xs font-bold rounded-2xl"
                  >
                    ♥ 成為賣家
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="p-2.5 bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl text-[11px] space-y-1">
            <div className="font-bold text-[#3B2B33]">★ 嘟屁三大交易準則</div>
            <div className="text-[#8C7680]">1. 含稅／未稅價格與發票主動揭露</div>
            <div className="text-[#8C7680]">2. 預購／代購沒買到：賣家承諾無條件退費取消（平台要求揭露並協助申訴，非平台代墊退費）</div>
            <div className="text-[#8C7680]">3. 實名制防幽靈，支援警政調閱</div>
          </div>
        </div>
      </section>

      {/* 3. 四大核心機制與交易保障詳解卡片（點擊開啟詳解與試算專書視窗，不再誤跳商品區） */}
      <PillarGuideSection
        onApplyProductFilter={(filter) => scrollToExplorer('全部商品', filter)}
      />

      {/* 4. 注目實名店家推薦 */}
      <section className="bg-white border border-[#F3DEE7] rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F3DEE7] pb-3">
          <div className="flex items-center space-x-2">
            <span aria-hidden className="w-2 h-5 rounded-full bg-gradient-to-b from-[#F6C9DA] to-[#D94F7C] inline-block" />
            <h2 className="text-base font-bold text-[#3B2B33]">注目實名認證賣場</h2>
            <span className="text-xs text-[#8C7680]">
              （已完成實名身分證號與聯絡地址登錄之精選店家）
            </span>
          </div>
          <Link href="/become-seller" className="text-xs text-[#D94F7C] font-medium hover:underline">
            進駐開立我的零抽成賣場 →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4 p-5 bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 text-[10px] font-bold bg-[#D94F7C] text-white rounded-2xl">
                實名認證注目店鋪
              </span>
              <span className="text-[11px] text-[#8C7680]">0% 抽成直營</span>
            </div>
            <h3 className="text-lg font-bold text-[#3B2B33]">
              {featuredStore?.name || '日貨小判・實名精選賣場'}
            </h3>
            <p className="text-xs text-[#8C7680] leading-relaxed">
              {featuredStore?.description &&
              featuredStore.description.trim().toUpperCase() !== 'TEST'
                ? featuredStore.description
                :
                '專營日本直送精品包袋、限定周邊與生活器物，全館透明標示含稅與未稅價，支援開立二聯／三聯式發票。'}
            </p>
            <div className="pt-2 border-t border-[#F3DEE7] space-y-1 text-[11px] text-[#3B2B33]">
              <div>
                <span className="text-[#8C7680]">面交自取：</span>
                {featuredStore?.meetup_location || '台北市松山區小巨蛋3號出口'}
              </div>
              <div>
                <span className="text-[#8C7680]">交付方式：</span>
                {featuredStore?.custom_shipping_note || '宅配 或 便利商店店到店'}
              </div>
            </div>
            <button
              type="button"
              onClick={() => scrollToExplorer('全部商品', 'all', featuredStore?.name || '')}
              className="w-full py-2 bg-[#3B2B33] hover:bg-[#D94F7C] text-white text-xs font-medium rounded-2xl transition-colors"
            >
              查看此賣場所有商品
            </button>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {allMergedProducts.slice(0, 3).map((item) => renderProductCard(item))}
          </div>
        </div>
      </section>

      {/* 5. 百貨樓層式主題導覽（完全由後台樓層管理與排程控制） */}
      <div className="space-y-8">
        {activeFloors.map((fl) => {
          const floorItems = allMergedProducts
            .filter((p) => {
              const { meta } = decodeDescriptionAndMeta(p.description, p.product_variants);
              return (fl.matchCategories || []).includes(meta.category);
            })
            .slice(0, 3);

          const displayFloorItems =
            floorItems.length > 0 ? floorItems : allMergedProducts.slice(0, 3);

          return (
            <section
              key={fl.id}
              className="bg-white border border-[#F3DEE7] rounded-2xl overflow-hidden shadow-soft"
            >
              <div className="px-5 py-3.5 border-b border-[#F3DEE7] flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#FFF9F6]/60">
                <div className="flex items-baseline space-x-2.5">
                  <span
                    className="px-2 py-0.5 text-xs font-bold text-white rounded-2xl"
                    style={{ backgroundColor: fl.accentColor || '#D94F7C' }}
                  >
                    {fl.floorNum}
                  </span>
                  <h2 className="text-base font-bold text-[#3B2B33]">{fl.title}</h2>
                  <span className="text-xs text-[#8C7680] hidden md:inline">{fl.subtitle}</span>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToExplorer(fl.matchCategories?.[0] || '全部商品', 'all')}
                  className="text-xs text-[#D94F7C] font-medium hover:underline"
                >
                  看更多本層商品 →
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div
                  className="lg:col-span-2 p-4 text-white flex flex-col justify-between"
                  style={{ backgroundColor: fl.accentColor || '#D94F7C' }}
                >
                  <div>
                    <div className="text-xs font-bold tracking-wider pb-2 mb-3 border-b border-white/20">
                      大家都在找
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                      {(fl.hotTags || []).map((t, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => scrollToExplorer('全部商品', 'all', t)}
                          className="text-left text-xs text-white/90 hover:text-white hover:underline truncate"
                        >
                          ・{t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 mt-4 border-t border-white/20 text-[11px] text-white/80">
                    DUPE 嚴選樓層導覽
                  </div>
                </div>

                <div className="lg:col-span-3 relative min-h-[220px] bg-[#3B2B33] flex items-end overflow-hidden border-b lg:border-b-0 lg:border-r border-[#F3DEE7]">
                  <img
                    src={fl.bannerImg}
                    alt={fl.bannerTitle}
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                  />
                  <div className="relative z-10 p-5 text-white bg-gradient-to-t from-black/85 via-black/40 to-transparent w-full space-y-1.5">
                    <div className="text-[10px] font-bold tracking-widest uppercase text-amber-200">
                      {fl.floorNum} CURATED ZONE
                    </div>
                    <h3 className="text-base font-bold">{fl.bannerTitle}</h3>
                    <p className="text-[11px] text-gray-200 leading-relaxed">{fl.bannerDesc}</p>
                  </div>
                </div>

                <div className="lg:col-span-7 p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#FFF9F6]/30">
                  {displayFloorItems.map((item) => renderProductCard(item))}
                </div>
              </div>

              <div className="px-4 py-2.5 bg-[#FFF9F6] border-t border-[#F3DEE7] flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold text-[#8C7680] mr-1">本層快篩：</span>
                {(fl.bottomPills || []).map((pill, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => scrollToExplorer('全部商品', 'all', pill)}
                    className="px-3 py-1 bg-white border border-[#F3DEE7] hover:border-[#D94F7C] hover:text-[#D94F7C] text-xs text-[#3B2B33] rounded-2xl transition-colors"
                  >
                    {pill}
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* 6. 猜你喜歡・全站即時尋寶區 */}
      <section id="dupe-product-explorer" className="pt-4 space-y-5">
        <div className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#F3DEE7] pb-4">
            <div>
              <div className="flex items-center space-x-2">
                <span aria-hidden className="w-2 h-5 rounded-full bg-gradient-to-b from-[#F6C9DA] to-[#D94F7C] inline-block" />
                <h2 className="text-lg font-bold text-[#3B2B33]">猜你喜歡・全站精選刊登看板</h2>
              </div>
              <p className="text-xs text-[#8C7680] mt-1">
                透明標示現貨／預購代購等待期、賣家沒買到 100% 退費承諾（退費責任歸賣家）與含稅／未稅發票資訊
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="flex items-center space-x-1.5 text-xs text-[#8C7680] bg-[#FFF9F6] px-3 py-1.5 border border-[#F3DEE7] rounded-2xl cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeDemoShowcase}
                  onChange={(e) => setIncludeDemoShowcase(e.target.checked)}
                  className="accent-[#D94F7C]"
                />
                <span>併同顯示平台策展範例（豐富樓層視覺）</span>
              </label>
              <Link
                href="/dashboard/products/new"
                className="px-4 py-1.5 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-xs font-bold rounded-2xl"
              >
                + 我要刊登商品
              </Link>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: '全部品項' },
                { id: 'in_stock', label: '現貨供應' },
                { id: 'preorder_proxy', label: '預購／日本連線代購（沒買到退費）' },
                { id: 'invoice_only', label: '可開發票／收據（企業報帳友善）' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setQuickFilter(tab.id as QuickFilterMode)}
                  className={`px-3 py-1.5 border rounded-2xl transition-colors ${
                    quickFilter === tab.id
                      ? 'bg-[#D94F7C] border-[#D94F7C] text-white font-bold'
                      : 'bg-[#FFF9F6] border-[#F3DEE7] text-[#3B2B33] hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-2">
              {selectedCategory !== '全部商品' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('全部商品')}
                  className="px-2.5 py-1 bg-[#FFF9F6] border border-[#D94F7C] text-[#D94F7C] rounded-2xl"
                >
                  分類：{selectedCategory.split('／')[0]} ✕
                </button>
              )}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="px-3 py-1.5 border border-[#F3DEE7] bg-[#FFF9F6] text-[#3B2B33] rounded-2xl"
              >
                <option value="newest">排序：實名最新上架優先</option>
                <option value="popular">排序：熱門推薦優先</option>
                <option value="price_asc">排序：價格由低至高</option>
                <option value="price_desc">排序：價格由高至低</option>
              </select>
            </div>
          </div>

          {/* 價格區間與面交地區篩選：只用現有資料欄位 */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-xs pt-1">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[#3B2B33] whitespace-nowrap">價格區間：</span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="最低價"
                aria-label="最低價格"
                className="w-24 px-2.5 py-1.5 border border-[#F3DEE7] bg-[#FFF9F6] rounded-2xl"
              />
              <span className="text-[#8C7680]">～</span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="最高價"
                aria-label="最高價格"
                className="w-24 px-2.5 py-1.5 border border-[#F3DEE7] bg-[#FFF9F6] rounded-2xl"
              />
              <span className="text-[#8C7680]">元</span>
            </div>
            <div className="flex items-center gap-1.5">
              <label htmlFor="dupe-meetup-filter" className="font-bold text-[#3B2B33] whitespace-nowrap">
                面交地區：
              </label>
              <select
                id="dupe-meetup-filter"
                value={meetupFilter}
                onChange={(e) => setMeetupFilter(e.target.value)}
                className="px-3 py-1.5 border border-[#F3DEE7] bg-[#FFF9F6] text-[#3B2B33] rounded-2xl max-w-[220px]"
              >
                <option value="全部地區">全部地區</option>
                {meetupOptions.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
            {(minPrice !== '' || maxPrice !== '' || meetupFilter !== '全部地區') && (
              <button
                type="button"
                onClick={() => {
                  setMinPrice('');
                  setMaxPrice('');
                  setMeetupFilter('全部地區');
                }}
                className="text-[#D94F7C] font-medium hover:underline text-left"
              >
                清除價格／地區篩選 ✕
              </button>
            )}
            <span className="text-[#8C7680]">
              符合條件：{filteredProducts.length} 件
              {filteredProducts.some((p) => p.isDemo) &&
                `（含策展範例 ${filteredProducts.filter((p) => p.isDemo).length} 件，不計入全站統計）`}
            </span>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-[#F3DEE7] rounded-2xl p-12 text-center space-y-3">
            <p className="text-sm text-[#3B2B33] font-medium">查無符合目前篩選條件之商品</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('全部商品');
                setQuickFilter('all');
                setSearchQuery('');
                setMinPrice('');
                setMaxPrice('');
                setMeetupFilter('全部地區');
                setIncludeDemoShowcase(true);
              }}
              className="px-4 py-2 bg-[#D94F7C] text-white text-xs font-medium rounded-2xl"
            >
              重置所有篩選條件
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredProducts.map((item) => renderProductCard(item))}
          </div>
        )}
      </section>
    </div>
  );
}
