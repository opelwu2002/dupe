import type { Metadata } from 'next';
import { cache } from 'react';
import { supabase } from '@/lib/supabase';
import { decodeDescriptionAndMeta } from '@/lib/productMeta';

// 商品詳情 SSR meta：逐商品產生標題／價格／首圖，讓賣家把商品連結分享到
// Facebook、LINE 時看得到商品本身，而不是每一件都長一樣的通用文案。
// 只公開「已上架 published 且店家啟用中」的商品資訊；未上架／已下架／
// 不存在的商品一律回通用文案 + noindex，不在 meta 裡外洩標題、價格或圖片。
// 查詢走 anon client（與 sitemap.ts 相同），不碰 service key、不含聯絡方式。

const BASE_URL = 'https://dupe-one.vercel.app';
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

interface PublicProduct {
  id: string;
  title: string;
  description: string;
  price: number;
  images: string[] | null;
  product_variants: Array<{ price: number }> | null;
  stores: { name: string; is_active: boolean } | null;
}

type LookupResult =
  | { state: 'found'; product: PublicProduct }
  | { state: 'missing' }
  | { state: 'error' };

const lookupProduct = cache(async (id: string): Promise<LookupResult> => {
  if (!UUID_RE.test(id)) return { state: 'missing' };
  try {
    const { data, error } = await supabase
      .from('products')
      .select(
        'id, title, description, price, images, product_variants ( price ), stores!inner ( name, is_active )'
      )
      .eq('id', id)
      .eq('status', 'published')
      .eq('stores.is_active', true)
      .maybeSingle();
    if (error) return { state: 'error' };
    if (!data) return { state: 'missing' };
    return { state: 'found', product: data as unknown as PublicProduct };
  } catch {
    return { state: 'error' };
  }
});

function cleanText(raw: string, maxLen: number): string {
  const scrubbed = (raw || '')
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, ' ')
    .replace(/09\d{2}[- ]?\d{3}[- ]?\d{3}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return scrubbed.length > maxLen ? `${scrubbed.slice(0, maxLen)}…` : scrubbed;
}

function priceLabel(product: PublicProduct): { label: string; minPrice: number } {
  const variantPrices = (product.product_variants || [])
    .map((v) => Number(v.price))
    .filter((p) => Number.isFinite(p) && p >= 0);
  const base = Number(product.price) || 0;
  const minPrice = variantPrices.length > 0 ? Math.min(base, ...variantPrices) : base;
  const hasRange = variantPrices.some((p) => p !== minPrice) || base !== minPrice;
  const formatted = `NT$${minPrice.toLocaleString('zh-TW')}`;
  return { label: hasRange ? `${formatted} 起` : formatted, minPrice };
}

function firstImage(product: PublicProduct): string | null {
  for (const raw of product.images || []) {
    if (typeof raw !== 'string' || raw.length > 2048) continue;
    try {
      const url = new URL(raw.trim());
      if (url.protocol === 'https:') return url.toString();
    } catch {
      // 略過無法解析的圖片網址
    }
  }
  return null;
}

function genericMetadata(id: string, noindex: boolean): Metadata {
  const url = `${BASE_URL}/products/${id}`;
  const title = '商品詳情｜DUPE 嘟屁 0 抽成拍賣看板';
  const description =
    '在 DUPE 嘟屁查看商品詳情：含稅／未稅價、現貨或預購代購保障、發票資訊，直接聯繫實名賣家，成交 0 抽成。';
  return {
    title,
    description,
    alternates: { canonical: url },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      title,
      description:
        '查看商品含稅／未稅價、預購代購保障與發票資訊，直接聯繫實名賣家，成交 0 抽成。',
      url,
      siteName: '嘟屁 (Dupe)',
      locale: 'zh_TW',
      type: 'website',
    },
    twitter: { card: 'summary', title, description },
  };
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const result = await lookupProduct(params.id);
  // 查詢失敗（暫時性）不加 noindex，避免誤傷已上架商品；確定不存在才 noindex。
  if (result.state === 'error') return genericMetadata(params.id, false);
  if (result.state === 'missing') return genericMetadata(params.id, true);

  const product = result.product;
  const url = `${BASE_URL}/products/${product.id}`;
  const { label } = priceLabel(product);
  const productTitle = cleanText(product.title, 50) || '商品詳情';
  const title = `${productTitle} ${label}｜DUPE 嘟屁 0 抽成`;
  const { cleanDescription } = decodeDescriptionAndMeta(product.description || '');
  const storeName = cleanText(product.stores?.name || '', 30);
  const body = cleanText(cleanDescription, 90);
  const description = [label, storeName, body]
    .filter(Boolean)
    .join('｜')
    .concat('。在 DUPE 直接聯繫賣家，成交 0 抽成、免上架費。')
    .slice(0, 180);
  const image = firstImage(product);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: '嘟屁 (Dupe)',
      locale: 'zh_TW',
      type: 'website',
      ...(image ? { images: [{ url: image, alt: productTitle }] } : {}),
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function ProductDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { id: string };
}) {
  const result = await lookupProduct(params.id);
  if (result.state !== 'found') return children;

  const product = result.product;
  const { minPrice } = priceLabel(product);
  const { cleanDescription } = decodeDescriptionAndMeta(product.description || '');
  const image = firstImage(product);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: cleanText(product.title, 120),
    description: cleanText(cleanDescription, 300),
    // 全球 ID：無 GTIN 不編造；brand 用賣場名（無賣場名用平台名），sku/mpn 用商品 ID
    brand: {
      '@type': 'Brand',
      name: product.stores?.name ? cleanText(product.stores.name, 60) : 'DUPE 嘟屁',
    },
    sku: product.id,
    mpn: product.id,
    ...(image ? { image: [image] } : {}),
    offers: {
      '@type': 'Offer',
      url: `${BASE_URL}/products/${product.id}`,
      priceCurrency: 'TWD',
      price: minPrice,
      availability: 'https://schema.org/InStock',
      ...(product.stores?.name
        ? { seller: { '@type': 'Organization', name: cleanText(product.stores.name, 60) } }
        : {}),
      // 平台不經手金流、退費責任在賣家；退貨7天、郵寄退貨、退貨運費買家自付（使用者2026-12-31核准）
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'TW',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 7,
        returnMethod: 'https://schema.org/ReturnByMail',
        returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
        merchantReturnLink: `${BASE_URL}/terms`,
      },
      // 交付由買賣雙方自行約定（優先面交驗貨）；運費0、處理1-3天、送達2-5天（使用者2026-12-31核准）
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: 0,
          currency: 'TWD',
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: 1,
            maxValue: 3,
            unitCode: 'DAY',
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: 2,
            maxValue: 5,
            unitCode: 'DAY',
          },
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'TW',
        },
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      {children}
    </>
  );
}
