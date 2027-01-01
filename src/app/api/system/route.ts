import { NextRequest, NextResponse } from 'next/server';
import { SUPABASE_URL } from '@/lib/supabase';
import { getServiceSupabase } from '@/lib/supabaseAdmin';
import { ADMIN_TOKEN, checkAdminCredentials, isAdminToken } from '@/lib/adminAuth';
import {
  DEFAULT_CONTACT_PAGE_CONFIG,
  DEFAULT_PORTAL_CONFIG,
  FeedbackTicket,
  INITIAL_FEEDBACK_TICKETS,
  PortalConfig,
  scrubSupportContact,
} from '@/lib/portalConfig';

const BUCKET_NAME = 'product-images';
const CMS_CONFIG_PATH = 'cms/portal_config.json';
const FEEDBACK_STORAGE_PATH = 'cms/feedback_tickets.json';
const REPORT_CATEGORY = '檢舉違規與警政協查';
const INQUIRIES_STORAGE_PATH = 'cms/inquiries.json';
const MODERATION_STORAGE_PATH = 'cms/moderation_log.json';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Inquiry = {
  id: string; productId: string; productTitle: string; storeId: string; storeName: string;
  sellerUserId: string; buyerName: string; buyerEmail: string; buyerPhone: string;
  quantity: number; variantName: string; unitPrice: number; total: number;
  message: string; emailStatus: string; status: 'pending' | 'handled'; createdAt: string;
};

async function loadInquiries(adminSb: ReturnType<typeof getServiceSupabase>): Promise<Inquiry[]> {
  try {
    const { data, error } = await adminSb.storage.from(BUCKET_NAME).download(INQUIRIES_STORAGE_PATH);
    if (error || !data) return [];
    const parsed = JSON.parse(await data.text());
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}
async function saveInquiries(adminSb: ReturnType<typeof getServiceSupabase>, list: Inquiry[]) {
  await ensureBucketExists(adminSb);
  await adminSb.storage.from(BUCKET_NAME).upload(INQUIRIES_STORAGE_PATH,
    Buffer.from(JSON.stringify(list.slice(0, 1000), null, 2), 'utf-8'),
    { contentType: 'application/json', upsert: true });
}
// 免費寄信：優先 Resend（若已設定環境變數），否則 FormSubmit 免費轉寄（賣家首次需點啟用信）。
async function sendSellerEmail(to: string, subject: string, text: string, replyTo: string): Promise<string> {
  try {
    const key = process.env.RESEND_API_KEY;
    const from = process.env.EMAIL_FROM;
    if (key && from) {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from, to: [to], subject, text, reply_to: replyTo }),
      });
      return r.ok ? 'sent' : 'failed';
    }
    const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: subject, _replyto: replyTo, _template: 'basic', message: text }),
    });
    const body = await r.text();
    if (/activate|activation/i.test(body)) return 'activation_required';
    return r.ok ? 'sent' : 'failed';
  } catch { return 'failed'; }
}


// 自動下架：疑似詐騙關鍵字（強訊號）與同賣場重複商品。紀錄存 storage，後台可看可復原，復原後列入豁免不再自動下架。
type ModerationLog = { id:string; productId:string; productTitle:string; storeId:string; reason:string; detail:string; status:'archived'|'restored'; createdAt:string; restoredAt?:string };
const SCAM_PATTERNS: {re:RegExp;label:string}[] = [
  {re:/保證獲利|穩賺不賠|保證賺錢|高報酬保證/,label:'保證獲利話術'},
  {re:/代操|帶單|跟單賺|投資群組|飆股群/,label:'投資代操話術'},
  {re:/刷單|刷評價賺|兼職日領|在家賺錢|手機賺錢|點讚賺錢/,label:'刷單兼職詐騙話術'},
  {re:/先匯款|先轉帳|匯款後出貨|轉帳後寄出|先付訂金加賴|加LINE匯款/i,label:'要求先匯款話術'},
  {re:/免費領取.*(現金|紅包)|領錢加賴|加賴領|LINE.*領現金/i,label:'加賴領錢話術'},
  {re:/解除分期|ATM操作|網銀驗證碼|提供驗證碼/,label:'ATM/驗證碼詐騙話術'},
  {re:/博弈|賭場代理|娛樂城代理|彩票代購保證/,label:'博弈代理話術'},
];
function scamHit(title:string, description:string): string|null {
  const text=`${title} ${description}`;
  for(const p of SCAM_PATTERNS) if(p.re.test(text)) return p.label;
  return null;
}
const normTitle=(t:string)=>String(t||'').toLowerCase().replace(/[^\w\u4e00-\u9fff]+/g,'');
async function loadModeration(adminSb: ReturnType<typeof getServiceSupabase>): Promise<ModerationLog[]> {
  try{const{data,error}=await adminSb.storage.from(BUCKET_NAME).download(MODERATION_STORAGE_PATH);
  if(error||!data)return[];const v=JSON.parse(await data.text());return Array.isArray(v)?v:[];}catch{return[];}
}
async function saveModeration(adminSb: ReturnType<typeof getServiceSupabase>, list:ModerationLog[]){
  await ensureBucketExists(adminSb);
  await adminSb.storage.from(BUCKET_NAME).upload(MODERATION_STORAGE_PATH,Buffer.from(JSON.stringify(list.slice(0,1000),null,2),'utf-8'),{contentType:'application/json',upsert:true});
}

function isAdminRequest(req: NextRequest): boolean {
  return (
    isAdminToken(req.headers.get('x-admin-token')) ||
    isAdminToken(req.cookies.get('dupe_admin_session')?.value)
  );
}

type Caller = { id: string; email: string };

// Signed-in member from the Supabase session token the frontend sends as
// Authorization: Bearer <access_token>. Verified against Supabase Auth.
async function getCaller(
  req: NextRequest,
  adminSb: ReturnType<typeof getServiceSupabase>
): Promise<Caller | null> {
  const auth = req.headers.get('authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!token) return null;
  const { data, error } = await adminSb.auth.getUser(token);
  if (error || !data.user) return null;
  return { id: data.user.id, email: (data.user.email || '').toLowerCase() };
}

const unauthorized = () =>
  NextResponse.json({ ok: false, error: '未授權，請先登入' }, { status: 401 });
const forbidden = (error = '未授權') =>
  NextResponse.json({ ok: false, error }, { status: 403 });

async function isOwnerSuspended(
  adminSb: ReturnType<typeof getServiceSupabase>,
  userId: string | null | undefined
): Promise<boolean> {
  if (!userId) return false;
  const { data: profile } = await adminSb
    .from('profiles')
    .select('status')
    .eq('id', userId)
    .maybeSingle();
  if (profile?.status === 'suspended') return true;
  const { data: authUser } = await adminSb.auth.admin.getUserById(userId);
  return authUser?.user?.user_metadata?.status === 'suspended';
}

async function ensureBucketExists(adminSb: ReturnType<typeof getServiceSupabase>) {
  const { data: buckets } = await adminSb.storage.listBuckets();
  const exists = (buckets || []).some((b) => b.name === BUCKET_NAME);
  if (!exists) {
    await adminSb.storage.createBucket(BUCKET_NAME, {
      public: true,
      fileSizeLimit: 5242880,
    });
  }
}

async function loadPortalConfigFromStorage(
  adminSb: ReturnType<typeof getServiceSupabase>
): Promise<PortalConfig> {
  try {
    const { data, error } = await adminSb.storage.from(BUCKET_NAME).download(CMS_CONFIG_PATH);
    if (error || !data) return DEFAULT_PORTAL_CONFIG;
    const text = await data.text();
    const parsed = JSON.parse(text);
    return scrubSupportContact({
      ...DEFAULT_PORTAL_CONFIG,
      ...parsed,
      heroCampaigns: Array.isArray(parsed.heroCampaigns)
        ? parsed.heroCampaigns
        : DEFAULT_PORTAL_CONFIG.heroCampaigns,
      floors: Array.isArray(parsed.floors) ? parsed.floors : DEFAULT_PORTAL_CONFIG.floors,
      hotKeywords:
        Array.isArray(parsed.hotKeywords) && parsed.hotKeywords.length > 0
          ? parsed.hotKeywords
          : DEFAULT_PORTAL_CONFIG.hotKeywords,
      contactPage: parsed.contactPage
        ? {
            ...DEFAULT_CONTACT_PAGE_CONFIG,
            ...parsed.contactPage,
            faqs: Array.isArray(parsed.contactPage.faqs)
              ? parsed.contactPage.faqs
              : DEFAULT_CONTACT_PAGE_CONFIG.faqs,
          }
        : DEFAULT_CONTACT_PAGE_CONFIG,
    });
  } catch {
    return DEFAULT_PORTAL_CONFIG;
  }
}

async function loadFeedbackTicketsFromStorage(
  adminSb: ReturnType<typeof getServiceSupabase>
): Promise<FeedbackTicket[]> {
  try {
    const { data, error } = await adminSb.storage.from(BUCKET_NAME).download(FEEDBACK_STORAGE_PATH);
    if (error || !data) return INITIAL_FEEDBACK_TICKETS;
    const text = await data.text();
    const parsed = JSON.parse(text);
    return Array.isArray(parsed) ? parsed : INITIAL_FEEDBACK_TICKETS;
  } catch {
    return INITIAL_FEEDBACK_TICKETS;
  }
}

async function saveFeedbackTicketsToStorage(
  adminSb: ReturnType<typeof getServiceSupabase>,
  tickets: FeedbackTicket[]
) {
  await ensureBucketExists(adminSb);
  const jsonBuffer = Buffer.from(JSON.stringify(tickets, null, 2), 'utf-8');
  await adminSb.storage.from(BUCKET_NAME).upload(FEEDBACK_STORAGE_PATH, jsonBuffer, {
    contentType: 'application/json',
    upsert: true,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action } = body;
    const payload = body.payload || {};
    const adminSb = getServiceSupabase();
    const isAdmin = isAdminRequest(req);
    let caller: Caller | null = null;
    let callerResolved = false;
    // Admin, or a signed-in member (ownership is checked per action below).
    const resolveCaller = async (): Promise<Caller | null> => {
      if (!callerResolved) {
        caller = isAdmin ? null : await getCaller(req, adminSb);
        callerResolved = true;
      }
      return caller;
    };

    // 0. 圖片上傳至 Supabase Storage
    if (action === 'upload_image') {
      if (!isAdmin && !(await resolveCaller())) return unauthorized();
      const { base64, ext = 'jpg', contentType = 'image/jpeg' } = payload;
      if (!base64) {
        return NextResponse.json({ ok: false, error: '未收到圖片資料' }, { status: 400 });
      }
      const safeExt = String(ext).toLowerCase();
      if (!['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(safeExt) ||
          !String(contentType).startsWith('image/')) {
        return NextResponse.json({ ok: false, error: '僅支援圖片檔案' }, { status: 400 });
      }
      if (String(base64).length > 7_000_000) {
        return NextResponse.json({ ok: false, error: '圖片檔案過大' }, { status: 400 });
      }

      await ensureBucketExists(adminSb);
      const fileBuffer = Buffer.from(base64, 'base64');
      const fileName = `items/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${safeExt}`;

      const { error: uploadErr } = await adminSb.storage
        .from(BUCKET_NAME)
        .upload(fileName, fileBuffer, {
          contentType,
          upsert: true,
        });

      if (uploadErr) {
        return NextResponse.json({ ok: false, error: uploadErr.message }, { status: 400 });
      }

      const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/${BUCKET_NAME}/${fileName}`;
      return NextResponse.json({ ok: true, url: publicUrl });
    }

    // 0-B. 讀取首頁與活動排程設定 (CMS)
    if (action === 'get_portal_config') {
      const config = await loadPortalConfigFromStorage(adminSb);
      return NextResponse.json({ ok: true, portalConfig: config });
    }

    // 0-C. 儲存首頁與活動排程設定 (CMS)
    if (action === 'save_portal_config') {
      if (!isAdmin) return forbidden('僅管理員可儲存網站設定');
      await ensureBucketExists(adminSb);
      const updatedConfig: PortalConfig = scrubSupportContact({
        ...DEFAULT_PORTAL_CONFIG,
        ...payload,
        updatedAt: new Date().toISOString(),
      });
      const jsonBuffer = Buffer.from(JSON.stringify(updatedConfig, null, 2), 'utf-8');
      const { error: saveErr } = await adminSb.storage
        .from(BUCKET_NAME)
        .upload(CMS_CONFIG_PATH, jsonBuffer, {
          contentType: 'application/json',
          upsert: true,
        });

      if (saveErr) {
        return NextResponse.json({ ok: false, error: saveErr.message }, { status: 400 });
      }
      return NextResponse.json({ ok: true, portalConfig: updatedConfig });
    }

    // 0-D. 讀取「與我們聯絡」設定與公開留言板列表
    if (action === 'get_contact_and_feedback') {
      const config = await loadPortalConfigFromStorage(adminSb);
      const tickets = await loadFeedbackTicketsFromStorage(adminSb);
      const ownEmail = String(payload?.email || '').trim().toLowerCase();
      const verifiedCaller = isAdmin ? null : await resolveCaller();
      const canSeeOwn =
        Boolean(ownEmail) && verifiedCaller?.email === ownEmail;
      const visibleTickets = isAdmin
        ? tickets
        : tickets.filter(
            (t) => t.isPublic || (canSeeOwn && t.email.toLowerCase() === ownEmail)
          );
      return NextResponse.json({
        ok: true,
        contactPage: config.contactPage || DEFAULT_CONTACT_PAGE_CONFIG,
        feedbackTickets: visibleTickets.map((t) => ({
          ...t,
          adminReply: t.adminReply
            ? scrubSupportContact(t.adminReply)
            : t.adminReply,
        })),
      });
    }

    // 0-E. 前台訪客／會員提交聯絡我們或意見反映留言
    if (action === 'submit_feedback') {
      const {
        phone = '',
        category = '一般平台諮詢',
        subject,
        content,
        isPublic = false,
        productId,
        productTitle,
        storeId,
        storeName,
        reportReason,
      } = payload;
      const isReport = category === REPORT_CATEGORY;
      const name = payload.name || (isReport ? '匿名檢舉' : '');
      const email = payload.email || (isReport ? 'anonymous@dupe.local' : '');

      if (!name || !email || !subject || !content) {
        return NextResponse.json(
          { ok: false, error: '請填寫稱呼、聯絡信箱、主旨與反映內容' },
          { status: 400 }
        );
      }

      const currentTickets = await loadFeedbackTicketsFromStorage(adminSb);
      const newTicket: FeedbackTicket = {
        id: `fb-${Date.now()}`,
        name: String(name).trim(),
        email: String(email).trim(),
        phone: String(phone || '').trim(),
        category,
        subject: String(subject).trim(),
        content: String(content).trim(),
        isPublic: isReport ? false : Boolean(isPublic),
        status: 'pending',
        handled: false,
        productId: productId ? String(productId) : undefined,
        productTitle: productTitle ? String(productTitle) : undefined,
        storeId: storeId ? String(storeId) : undefined,
        storeName: storeName ? String(storeName) : undefined,
        reportReason: reportReason ? String(reportReason) : undefined,
        createdAt: new Date().toISOString(),
      };

      const nextTickets = [newTicket, ...currentTickets];
      await saveFeedbackTicketsToStorage(adminSb, nextTickets);
      return NextResponse.json({ ok: true, ticket: newTicket });
    }

    // 0-F. 後台管理員回覆或更新留言狀態
    if (action === 'reply_feedback') {
      if (!isAdmin) return forbidden('僅管理員可回覆留言');
      const { id, adminReply, isPublic, status, handled } = payload;
      const currentTickets = await loadFeedbackTicketsFromStorage(adminSb);
      const nextTickets = currentTickets.map((t) => {
        if (t.id !== id) return t;
        const hasReply = typeof adminReply === 'string' && adminReply.trim().length > 0;
        return {
          ...t,
          adminReply: typeof adminReply === 'string' ? adminReply.trim() : t.adminReply,
          isPublic: typeof isPublic === 'boolean' ? isPublic : t.isPublic,
          status: status || (hasReply ? 'replied' : t.status || 'pending'),
          handled: typeof handled === 'boolean' ? handled : t.handled,
          handledAt:
            handled === true ? new Date().toISOString() : handled === false ? undefined : t.handledAt,
          repliedAt: hasReply ? new Date().toISOString() : t.repliedAt,
        };
      });
      await saveFeedbackTicketsToStorage(adminSb, nextTickets);
      return NextResponse.json({ ok: true, feedbackTickets: nextTickets });
    }

    // 0-G. 後台管理員刪除留言
    if (action === 'delete_feedback') {
      if (!isAdmin) return forbidden('僅管理員可刪除留言');
      const { id } = payload;
      const currentTickets = await loadFeedbackTicketsFromStorage(adminSb);
      const nextTickets = currentTickets.filter((t) => t.id !== id);
      await saveFeedbackTicketsToStorage(adminSb, nextTickets);
      return NextResponse.json({ ok: true, feedbackTickets: nextTickets });
    }

    // 1. 管理員帳號密碼驗證
    if (action === 'admin_login') {
      if (checkAdminCredentials(payload.username, payload.password)) {
        return NextResponse.json({ ok: true, token: ADMIN_TOKEN });
      }
      return NextResponse.json({ ok: false, error: '管理員帳號或密碼錯誤' }, { status: 401 });
    }

    // 2. 前台/後台 實名制會員註冊與新增
    if (action === 'register_user' || action === 'admin_create_user') {
      if (action === 'admin_create_user' && !isAdmin) {
        return NextResponse.json({ ok: false, error: '未授權' }, { status: 403 });
      }
      const {
        email,
        password,
        full_name,
        id_card_number,
        phone,
        address,
        line_id = '',
        role = 'seller',
        status = 'active',
        notes = '',
      } = payload;

      if (!email || !password || !full_name || !id_card_number || !phone || !address) {
        return NextResponse.json({ ok: false, error: '所有實名制欄位皆為必填（電子信箱為登入帳號與訂單通知信箱）' }, { status: 400 });
      }
      if (!EMAIL_RE.test(String(email).trim())) {
        return NextResponse.json({ ok: false, error: '電子信箱格式不正確，買家與賣家註冊皆須留下可收訂單通知的信箱' }, { status: 400 });
      }

      const { data, error } = await adminSb.auth.admin.createUser({
        email: email.trim(),
        password,
        email_confirm: true,
        user_metadata: {
          full_name: full_name.trim(),
          id_card_number: id_card_number.trim().toUpperCase(),
          phone: phone.trim(),
          address: address.trim(),
          line_id: line_id.trim(),
          contact_email: email.trim().toLowerCase(),
          role: action === 'register_user' ? 'seller' : role,
          status: action === 'register_user' ? 'active' : status,
          notes: action === 'register_user' ? '' : notes,
          updated_at: new Date().toISOString(),
        },
      });

      if (error) {
        return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
      }

      return NextResponse.json({ ok: true, user: data.user });
    }

    // 3. 更新會員實名資料
    if (action === 'update_user') {
      const {
        user_id,
        email,
        password,
        full_name,
        id_card_number,
        phone,
        address,
        line_id,
        role,
        status,
        notes,
      } = payload;

      if (!isAdmin) {
        const self = await resolveCaller();
        if (!self) return unauthorized();
        if (self.id !== user_id) return forbidden('僅能更新自己的會員資料');
      }
      const { data: existingUser } = await adminSb.auth.admin.getUserById(user_id);
      const existingMeta = existingUser?.user?.user_metadata || {};
      const wantsRoleChange = role !== undefined && role !== existingMeta.role;
      const wantsStatusChange = status !== undefined && status !== existingMeta.status;
      const wantsNotesChange = notes !== undefined && notes !== (existingMeta.notes || '');
      if ((wantsRoleChange || wantsStatusChange || wantsNotesChange) && !isAdmin) {
        return NextResponse.json(
          { ok: false, error: '角色與停權狀態僅能由管理員變更' },
          { status: 403 }
        );
      }
      if (!isAdmin && email && email.trim().toLowerCase() !== (existingUser?.user?.email || '').toLowerCase()) {
        return forbidden('登入信箱變更請聯絡管理員協助');
      }
      const nextStatus = status !== undefined ? status : existingMeta.status || 'active';
      const updateData: Record<string, unknown> = {
        user_metadata: {
          ...existingMeta,
          full_name: full_name !== undefined ? full_name : existingMeta.full_name,
          id_card_number:
            id_card_number !== undefined
              ? id_card_number?.toUpperCase()
              : existingMeta.id_card_number,
          phone: phone !== undefined ? phone : existingMeta.phone,
          address: address !== undefined ? address : existingMeta.address,
          line_id: line_id !== undefined ? line_id || '' : existingMeta.line_id || '',
          role: role !== undefined ? role : existingMeta.role || 'seller',
          status: nextStatus,
          notes: notes !== undefined ? notes || '' : existingMeta.notes || '',
          updated_at: new Date().toISOString(),
        },
      };

      if (email) updateData.email = email.trim();
      if (password && password.trim().length >= 6) {
        updateData.password = password.trim();
      }

      const { data, error } = await adminSb.auth.admin.updateUserById(user_id, updateData);
      if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
      // 同步 profiles.status，讓首頁停權過濾與 metadata 一致
      await adminSb.from('profiles').update({ status: nextStatus }).eq('id', user_id);
      return NextResponse.json({ ok: true, user: data.user });
    }

    // 4. 刪除會員
    if (action === 'delete_user') {
      if (!isAdmin) return forbidden('僅管理員可刪除會員');
      const { user_id } = payload;
      const { error } = await adminSb.auth.admin.deleteUser(user_id);
      if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
      return NextResponse.json({ ok: true });
    }

    // 5. 取得全站同步資料（含首頁 CMS 設定）
    if (action === 'fetch_all_data') {
      const member = isAdmin ? null : await resolveCaller();
      if (!isAdmin && !member) return unauthorized();
      const { data: usersData, error: usersErr } = await adminSb.auth.admin.listUsers({
        page: 1,
        perPage: 1000,
      });
      if (usersErr) throw usersErr;

      const members = (usersData?.users || []).map((u) => {
        const meta = u.user_metadata || {};
        return {
          id: u.id,
          email: u.email || '',
          full_name: meta.full_name || '未填寫姓名',
          id_card_number: meta.id_card_number || '未填寫證號',
          phone: meta.phone || '未填寫電話',
          address: meta.address || '未填寫地址',
          line_id: meta.line_id || '',
          role: meta.role || 'seller',
          status: meta.status || 'active',
          notes: meta.notes || '',
          created_at: u.created_at,
          last_sign_in_at: u.last_sign_in_at,
        };
      });

      const { data: stores } = await adminSb
        .from('stores')
        .select('*')
        .order('created_at', { ascending: false });

      const { data: products } = await adminSb
        .from('products')
        .select(`
          *,
          product_variants (*),
          stores (id, name, user_id, contact_line, contact_phone, meetup_location, custom_shipping_note)
        `)
        .order('created_at', { ascending: false });

      const portalConfig = await loadPortalConfigFromStorage(adminSb);
      const feedbackTickets = isAdmin
        ? await loadFeedbackTicketsFromStorage(adminSb)
        : [];
      const allInquiries = await loadInquiries(adminSb);
      const moderationLogs = isAdmin ? await loadModeration(adminSb) : [];

      if (isAdmin) {
        return NextResponse.json({
          ok: true,
          members,
          stores: stores || [],
          products: products || [],
          portalConfig,
          feedbackTickets,
          inquiries: allInquiries,
          moderationLogs,
        });
      }
      // Signed-in member: only their own member row, store(s) and products.
      const ownStores = (stores || []).filter((st) => st.user_id === member!.id);
      const ownStoreIds = new Set(ownStores.map((st) => st.id));
      return NextResponse.json({
        ok: true,
        members: members.filter((mb) => mb.id === member!.id),
        stores: ownStores,
        products: (products || []).filter((pr) => ownStoreIds.has(pr.store_id)),
        portalConfig,
        feedbackTickets,
        inquiries: allInquiries.filter((q) => q.sellerUserId === member!.id),
      });
    }

    // 5-B. 買家送出洽詢／訂單意向：寫入後台並寄信通知賣家註冊信箱
    if (action === 'submit_inquiry') {
      const buyerName = String(payload.buyerName || '').trim();
      const buyerEmail = String(payload.buyerEmail || '').trim().toLowerCase();
      const buyerPhone = String(payload.buyerPhone || '').trim();
      const quantity = Math.min(999, Math.max(1, Number(payload.quantity) || 1));
      if (!buyerName || !buyerPhone || !EMAIL_RE.test(buyerEmail)) {
        return NextResponse.json({ ok: false, error: '請填寫買家姓名、電話與正確的電子信箱（必填，賣家回覆與訂單通知用）' }, { status: 400 });
      }
      const { data: product } = await adminSb.from('products')
        .select('id,title,price,status,store_id,stores(id,name,user_id,is_active)')
        .eq('id', String(payload.productId || '')).maybeSingle();
      const store = (product as any)?.stores;
      if (!product || product.status !== 'published' || !store || store.is_active === false) {
        return NextResponse.json({ ok: false, error: '商品已下架或查無此商品' }, { status: 404 });
      }
      if (await isOwnerSuspended(adminSb, store.user_id)) {
        return NextResponse.json({ ok: false, error: '賣家帳號停權中，無法受理洽詢' }, { status: 403 });
      }
      const { data: sellerAuth } = await adminSb.auth.admin.getUserById(store.user_id);
      const sellerEmail = sellerAuth?.user?.email || sellerAuth?.user?.user_metadata?.contact_email || '';
      const unitPrice = Number(product.price) || 0;
      const inquiry: Inquiry = {
        id: `inq-${Date.now()}`, productId: product.id, productTitle: product.title,
        storeId: store.id, storeName: store.name || '', sellerUserId: store.user_id,
        buyerName, buyerEmail, buyerPhone, quantity,
        variantName: String(payload.variantName || '單一標準品').slice(0, 100),
        unitPrice, total: unitPrice * quantity,
        message: String(payload.message || '').slice(0, 3000),
        emailStatus: sellerEmail ? 'pending' : 'no_seller_email',
        status: 'pending', createdAt: new Date().toISOString(),
      };
      if (sellerEmail) {
        const text = [
          `您好，您在嘟屁 DUPE 的商品收到新的買家洽詢／訂單意向：`, '',
          `商品：${inquiry.productTitle}`,
          `規格：${inquiry.variantName}，數量 ${quantity} 件`,
          `單價 NT$ ${unitPrice.toLocaleString()}，合計 NT$ ${inquiry.total.toLocaleString()}`,
          `買家：${buyerName}（信箱 ${buyerEmail}，電話 ${buyerPhone}）`,
          `商品連結：https://dupe-one.vercel.app/products/${product.id}`,
          `賣家後台查看洽詢：https://dupe-one.vercel.app/dashboard/store?tab=inquiries`, '',
          inquiry.message || '（買家未附加訊息）', '',
          '請直接回覆買家信箱或電話聯繫出貨事宜。— 嘟屁 DUPE',
        ].join('\n');
        inquiry.emailStatus = await sendSellerEmail(sellerEmail, `【DUPE 新洽詢】${inquiry.productTitle}`, text, buyerEmail);
      }
      const list = await loadInquiries(adminSb);
      await saveInquiries(adminSb, [inquiry, ...list]);
      return NextResponse.json({ ok: true, inquiryId: inquiry.id, emailStatus: inquiry.emailStatus });
    }

    // 5-C. 賣家／管理員標記洽詢已處理
    if (action === 'update_inquiry_status') {
      const list = await loadInquiries(adminSb);
      const target = list.find((q) => q.id === payload.id);
      if (!target) return NextResponse.json({ ok: false, error: '查無此洽詢' }, { status: 404 });
      if (!isAdmin) {
        const self = await resolveCaller();
        if (!self) return unauthorized();
        if (target.sellerUserId !== self.id) return forbidden('僅能處理自己賣場的洽詢');
      }
      target.status = payload.status === 'handled' ? 'handled' : 'pending';
      await saveInquiries(adminSb, list);
      return NextResponse.json({ ok: true });
    }

    // 6. 建立或更新賣場
    if (action === 'save_store') {
      const {
        id,
        user_id,
        name,
        description,
        contact_line,
        contact_phone,
        meetup_location,
        custom_shipping_note,
        commission_rate = 0,
        is_active,
      } = payload;

      let existingStore: { user_id: string; is_active: boolean } | null = null;
      if (id) {
        const { data } = await adminSb
          .from('stores')
          .select('user_id, is_active')
          .eq('id', id)
          .maybeSingle();
        existingStore = data;
        if (!existingStore) {
          return NextResponse.json({ ok: false, error: '查無此賣場' }, { status: 404 });
        }
      } else if (await isOwnerSuspended(adminSb, user_id)) {
        return NextResponse.json(
          { ok: false, error: '帳號停權中，無法建立賣場' },
          { status: 403 }
        );
      }
      if (!isAdmin) {
        const self = await resolveCaller();
        if (!self) return unauthorized();
        const ownerId = existingStore ? existingStore.user_id : user_id;
        if (ownerId !== self.id) return forbidden('僅能管理自己的賣場');
      }
      const requestedActive = is_active === undefined ? undefined : Boolean(is_active);
      const nextIsActive = existingStore
        ? existingStore.is_active === false && requestedActive === true && !isAdmin
          ? false
          : requestedActive !== undefined
            ? requestedActive
            : existingStore.is_active
        : requestedActive !== undefined
          ? requestedActive
          : true;
      const storeRecord = {
        user_id: existingStore ? existingStore.user_id : user_id,
        name,
        description: description || '',
        contact_line: contact_line || '',
        contact_phone: contact_phone || '',
        meetup_location: meetup_location || '',
        custom_shipping_note: custom_shipping_note || '',
        commission_rate: Number(commission_rate) || 0,
        is_active: nextIsActive,
        updated_at: new Date().toISOString(),
      };

      if (id) {
        const { data, error } = await adminSb
          .from('stores')
          .update(storeRecord)
          .eq('id', id)
          .select()
          .single();
        if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
        return NextResponse.json({ ok: true, store: data });
      } else {
        const { data, error } = await adminSb
          .from('stores')
          .insert([storeRecord])
          .select()
          .single();
        if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
        return NextResponse.json({ ok: true, store: data });
      }
    }

    // 7. 刪除賣場
    if (action === 'delete_store') {
      if (!isAdmin) return forbidden('僅管理員可刪除賣場');
      const { id } = payload;
      const { error } = await adminSb.from('stores').delete().eq('id', id);
      if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
      return NextResponse.json({ ok: true });
    }


    // 自動下架掃描（管理員）：疑似詐騙關鍵字＋同賣場重複商品（同標題同價，保留最早上架）
    if (action === 'run_auto_moderation') {
      if (!isAdmin) return forbidden('僅管理員可執行自動下架掃描');
      const logs = await loadModeration(adminSb);
      const exempt = new Set(logs.filter(l=>l.status==='restored').map(l=>l.productId));
      const { data: pubs } = await adminSb.from('products').select('id,title,description,price,store_id,created_at').eq('status','published').order('created_at',{ascending:true});
      const seen = new Map<string,string>(); const hits:{id:string;title:string;store_id:string;reason:string;detail:string}[]=[];
      for(const pr of pubs||[]){
        if(exempt.has(pr.id)) continue;
        const hit=scamHit(pr.title||'',pr.description||'');
        if(hit){hits.push({id:pr.id,title:pr.title,store_id:pr.store_id,reason:'疑似詐騙關鍵字',detail:hit});continue;}
        const key=`${pr.store_id}|${normTitle(pr.title)}|${pr.price}`;
        if(seen.has(key)) hits.push({id:pr.id,title:pr.title,store_id:pr.store_id,reason:'重複商品',detail:`與已上架商品 ${seen.get(key)} 同賣場同標題同價格`});
        else seen.set(key,pr.id);
      }
      for(const h of hits){
        await adminSb.from('products').update({status:'archived',updated_at:new Date().toISOString()}).eq('id',h.id);
        logs.unshift({id:`mod-${Date.now()}-${h.id}`,productId:h.id,productTitle:h.title,storeId:h.store_id,reason:h.reason,detail:h.detail,status:'archived',createdAt:new Date().toISOString()});
      }
      await saveModeration(adminSb,logs);
      return NextResponse.json({ok:true,archived:hits.length,hits,moderationLogs:logs});
    }
    // 復原自動下架商品（管理員）：重新上架並豁免後續自動掃描
    if (action === 'restore_moderated') {
      if (!isAdmin) return forbidden('僅管理員可復原商品');
      const logs = await loadModeration(adminSb);
      const log = logs.find(l=>l.id===payload.id);
      if(!log) return NextResponse.json({ok:false,error:'查無此下架紀錄'},{status:404});
      const { error } = await adminSb.from('products').update({status:'published',updated_at:new Date().toISOString()}).eq('id',log.productId);
      if(error) return NextResponse.json({ok:false,error:error.message},{status:400});
      log.status='restored'; log.restoredAt=new Date().toISOString();
      await saveModeration(adminSb,logs);
      return NextResponse.json({ok:true,moderationLogs:logs});
    }

    // 8. 新增或更新商品與規格
    if (action === 'save_product') {
      const {
        id,
        store_id,
        title,
        description,
        price,
        images,
        status = 'published',
        variants = [],
        has_multi_spec = false,
        single_stock = 1,
      } = payload;

      const allowedStatuses = ['draft', 'published', 'sold_out', 'archived'];
      if (!allowedStatuses.includes(status)) {
        return NextResponse.json({ ok: false, error: '不支援的商品狀態' }, { status: 400 });
      }
      let existingProduct: { store_id: string } | null = null;
      if (id) {
        const { data } = await adminSb
          .from('products')
          .select('store_id')
          .eq('id', id)
          .maybeSingle();
        existingProduct = data;
        if (!existingProduct) {
          return NextResponse.json({ ok: false, error: '查無此商品' }, { status: 404 });
        }
      }
      const effectiveStoreId = existingProduct ? existingProduct.store_id : store_id;
      if (!isAdmin) {
        const self = await resolveCaller();
        if (!self) return unauthorized();
        const { data: ownerStore } = await adminSb
          .from('stores')
          .select('user_id, is_active')
          .eq('id', effectiveStoreId)
          .maybeSingle();
        if (!ownerStore) {
          return NextResponse.json({ ok: false, error: '查無此賣場' }, { status: 404 });
        }
        if (ownerStore.user_id !== self.id) {
          return forbidden('僅能管理自己賣場的商品');
        }
        if (status === 'published' && ownerStore.is_active === false) {
          return NextResponse.json(
            { ok: false, error: '賣場已關閉，無法上架商品' },
            { status: 403 }
          );
        }
        if (await isOwnerSuspended(adminSb, ownerStore.user_id)) {
          return NextResponse.json(
            { ok: false, error: '帳號停權中，無法上架商品' },
            { status: 403 }
          );
        }
      }
      const numericPrice = Number(price) || 0;
      const safeImages = Array.isArray(images) ? images.slice(0, 5) : [];

      const autoHit = status === 'published' ? scamHit(String(title||''), String(description||'')) : null;
      const productRecord = {
        store_id: effectiveStoreId,
        title,
        description: description || '',
        price: numericPrice,
        images: safeImages,
        status: autoHit ? 'archived' : status,
        updated_at: new Date().toISOString(),
      };

      let productId = id;

      if (id) {
        const { error } = await adminSb.from('products').update(productRecord).eq('id', id);
        if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
        await adminSb.from('product_variants').delete().eq('product_id', id);
      } else {
        const { data, error } = await adminSb
          .from('products')
          .insert([productRecord])
          .select()
          .single();
        if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
        productId = data.id;
      }

      let validVariants;
      if (!has_multi_spec) {
        const fallbackStock =
          Number(single_stock) >= 0
            ? Number(single_stock)
            : variants?.[0]?.stock !== undefined
            ? Number(variants[0].stock)
            : 1;
        validVariants = [
          {
            product_id: productId,
            name: '__SINGLE__',
            price: numericPrice,
            stock: fallbackStock,
          },
        ];
      } else {
        validVariants =
          variants.length > 0
            ? variants.map((v: { name: string; price: number; stock: number }) => ({
                product_id: productId,
                name: v.name && v.name !== '__SINGLE__' ? v.name : '款式一',
                price: Number(v.price) >= 0 ? Number(v.price) : numericPrice,
                stock: Number(v.stock) >= 0 ? Number(v.stock) : 1,
              }))
            : [
                {
                  product_id: productId,
                  name: '__SINGLE__',
                  price: numericPrice,
                  stock: 1,
                },
              ];
      }

      await adminSb.from('product_variants').insert(validVariants);
      if (autoHit) {
        const logs = await loadModeration(adminSb);
        logs.unshift({id:`mod-${Date.now()}-${productId}`,productId:String(productId),productTitle:String(title||''),storeId:effectiveStoreId,reason:'疑似詐騙關鍵字',detail:autoHit,status:'archived',createdAt:new Date().toISOString()});
        await saveModeration(adminSb, logs);
        return NextResponse.json({ ok: true, product_id: productId, moderated: true, moderationReason: autoHit });
      }
      return NextResponse.json({ ok: true, product_id: productId });
    }

    // 9. 刪除商品
    if (action === 'delete_product') {
      const { id } = payload;
      if (!isAdmin) {
        const self = await resolveCaller();
        if (!self) return unauthorized();
        const { data: product } = await adminSb
          .from('products')
          .select('store_id')
          .eq('id', id)
          .maybeSingle();
        if (!product) {
          return NextResponse.json({ ok: false, error: '查無此商品' }, { status: 404 });
        }
        const { data: ownerStore } = await adminSb
          .from('stores')
          .select('user_id')
          .eq('id', product.store_id)
          .maybeSingle();
        if (!ownerStore || ownerStore.user_id !== self.id) {
          return forbidden('僅能刪除自己賣場的商品');
        }
      }
      const { error } = await adminSb.from('products').delete().eq('id', id);
      if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: false, error: '未知的操作指令' }, { status: 400 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : '伺服器內部錯誤';
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
