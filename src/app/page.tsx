import { supabase } from '@/lib/supabase';
import { getServiceSupabase } from '@/lib/supabaseAdmin';
import {
  DEFAULT_PORTAL_CONFIG,
  PortalConfig,
  scrubSupportContact,
} from '@/lib/portalConfig';
import HomePortalClient, {
  PortalProductItem,
  PortalStoreItem,
} from '@/components/HomePortalClient';
import HomeFaq from '@/components/HomeFaq';

export const revalidate = 0;

async function getInitialPortalConfig(): Promise<PortalConfig> {
  try {
    const adminSb = getServiceSupabase();
    const { data, error } = await adminSb.storage
      .from('product-images')
      .download('cms/portal_config.json');
    if (error || !data) return DEFAULT_PORTAL_CONFIG;
    const text = await data.text();
    const parsed = JSON.parse(text);
    return scrubSupportContact({
      ...DEFAULT_PORTAL_CONFIG,
      ...parsed,
      // 後台設定若存成空陣列，前台熱門搜尋會只剩標籤沒有詞；空值時回退預設入口詞
      hotKeywords:
        Array.isArray(parsed.hotKeywords) && parsed.hotKeywords.length > 0
          ? parsed.hotKeywords
          : DEFAULT_PORTAL_CONFIG.hotKeywords,
    });
  } catch {
    return DEFAULT_PORTAL_CONFIG;
  }
}

export default async function HomePage() {
  const [{ data: dbProducts }, { data: dbStores }, portalConfig] = await Promise.all([
    supabase
      .from('products')
      .select(`
        id,
        store_id,
        title,
        description,
        price,
        images,
        status,
        created_at,
        product_variants (
          name,
          price,
          stock
        ),
        stores (
          id,
          user_id,
          name,
          meetup_location,
          description,
          contact_line,
          custom_shipping_note,
          is_active
        )
      `)
      .eq('status', 'published')
      .order('created_at', { ascending: false }),
    supabase
      .from('stores')
      .select('id, user_id, name, description, contact_line, meetup_location, custom_shipping_note, is_active')
      .eq('is_active', true)
      .order('created_at', { ascending: false }),
    getInitialPortalConfig(),
  ]);

  // P0 狀態過濾：關店（is_active=false）與停權賣家的商品不曝光
  const adminSb = getServiceSupabase();
  const { data: suspendedProfiles } = await adminSb
    .from('profiles')
    .select('id')
    .eq('status', 'suspended');
  const suspendedIds = new Set((suspendedProfiles || []).map((p: { id: string }) => p.id));
  const rawProducts = (dbProducts as unknown as Array<PortalProductItem & { stores: (PortalProductItem['stores'] & { user_id?: string; is_active?: boolean }) | null }>) || [];
  const products: PortalProductItem[] = rawProducts.filter(
    (p) => p.stores && p.stores.is_active !== false && !suspendedIds.has(p.stores.user_id || '')
  );
  const stores: PortalStoreItem[] = ((dbStores as unknown as Array<PortalStoreItem & { user_id?: string }>) || []).filter(
    (s) => !suspendedIds.has(s.user_id || '')
  );

  return (
    <>
      <HomePortalClient
        initialPortalConfig={portalConfig}
        initialProducts={products}
        initialStores={stores}
      />
      <HomeFaq />
    </>
  );
}
