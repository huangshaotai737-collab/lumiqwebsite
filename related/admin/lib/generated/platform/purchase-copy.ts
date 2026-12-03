// Generated from contracts/ by scripts/sync-platform-contracts.mjs. Do not edit.
import type {ContentSnapshot, MessageTree} from './content';

const copy = {
  en: {
    buy: 'Buy now', updates: 'Subscribe to product updates',
    intro: 'Receive Lumiq product news, first looks and invitations by email.',
    success: 'Thank you. You’re subscribed to Lumiq product updates.', already: 'This email address is already subscribed to Lumiq product updates.',
    privacyTitle: 'Product update emails', privacy: 'We collect the email address you submit, store it in Supabase and use it for Lumiq product updates. You can request deletion at any time by emailing privacy@lumiqstudio.com.',
    faqPrivacy: 'We use the email address you submit to send product updates. You can request deletion at any time. Read our Privacy Policy for details.',
    faqBuy: 'Select Buy now on a product page to add the product to your cart. Availability is shown at checkout.',
    faqCancel: 'Can I unsubscribe from product emails?',
    notice: 'Adding a product to your cart does not place an order or charge you.',
    productTitle: 'Choose your products', productBody: 'Review your selections in the cart before proceeding.',
    orbBody: 'Explore {productName} and choose the display for your home.',
    goBody: 'LumiqOlaGo is included with LumiqOla. Explore how they work together.',
  },
  'zh-hant': {
    buy: '立即購買', updates: '訂閱產品消息',
    intro: '訂閱 Lumiq 產品消息，接收搶先預覽與體驗活動邀請。',
    success: '謝謝，你已訂閱 Lumiq 產品消息。', already: '這個電子郵件已訂閱 Lumiq 產品消息。',
    privacyTitle: '產品消息訂閱', privacy: '我們收集你提交的電子郵件，儲存在 Supabase，用於發送 Lumiq 產品消息。你可隨時寫信至 privacy@lumiqstudio.com 申請刪除。',
    faqPrivacy: '你提交的電子郵件會用於接收產品消息，可隨時要求刪除。詳情請見隱私權政策。',
    faqBuy: '點選產品頁的「立即購買」，即可將產品加入購物車。是否可下單，以結帳頁顯示的可售狀態為準。',
    faqCancel: '可以取消訂閱產品消息嗎？',
    notice: '加入購物車不會建立訂單或產生費用。',
    productTitle: '選購產品', productBody: '將喜歡的產品加入購物車，確認選品後再繼續。',
    orbBody: '探索 {productName}，為家人挑選適合的共享螢幕。',
    goBody: 'LumiqOlaGo 隨 LumiqOla 提供，了解兩款裝置如何配合使用。',
  },
  ja: {
    buy: '今すぐ購入', updates: '製品ニュースを購読',
    intro: 'Lumiqの製品ニュース、先行情報、体験イベントのご案内をメールでお届けします。',
    success: 'Lumiqの製品ニュースに登録しました。', already: 'このメールアドレスは製品ニュースに登録済みです。',
    privacyTitle: '製品ニュースの購読', privacy: 'ご登録のメールアドレスはSupabaseに保存し、Lumiqの製品ニュース配信に使用します。privacy@lumiqstudio.com へ連絡すれば、いつでも削除を申請できます。',
    faqPrivacy: 'ご登録のメールアドレスは製品ニュース配信に使用します。削除はいつでもご依頼いただけます。詳しくはプライバシーポリシーをご覧ください。',
    faqBuy: '製品ページの「今すぐ購入」で製品をカートに追加できます。購入可能かどうかは、お会計画面でご確認ください。',
    faqCancel: '製品ニュースの配信を停止できますか？',
    notice: 'カートへの追加だけでは注文や請求は発生しません。',
    productTitle: '製品を選ぶ', productBody: 'カートで選んだ製品を確認してからお進みください。',
    orbBody: '{productName}を詳しく見て、ご家庭に合うディスプレイをお選びください。',
    goBody: 'LumiqOlaGoはLumiqOlaに付属します。2つのデバイスの連携をご覧ください。',
  },
};

/** Current public terminology; retained CMS keys and stored releases remain intact. */
export function withPurchaseCopy(messages: MessageTree, locale: keyof typeof copy) {
  const c = copy[locale];
  const changes: Record<string, string> = {
    'HomeRefresh.joinBody': c.intro, 'HomeRefresh.joinForm': c.updates, 'HomeRefresh.joinButton': c.updates,
    'Prelaunch.intro': c.intro, 'Prelaunch.submit': c.updates, 'Prelaunch.success': c.success, 'Prelaunch.alreadyRegistered': c.already,
    'Legal.privacy.waitlistHeading': c.privacyTitle, 'Legal.privacy.waitlistBody': c.privacy,
    'BrandFaq.a5': c.faqPrivacy, 'BrandFaq.a7': c.faqBuy, 'BrandFaq.q17': c.faqCancel,
    'BrandPlans.previewNotice': c.notice,
    'BrandProducts.waitlistTitle': c.productTitle, 'BrandProducts.waitlistBody': c.productBody,
    'BrandOrb.waitlist': c.buy, 'BrandOrb.final.body': c.orbBody,
    'OlaGo.closingBody': c.goBody,
  };
  for (const path of ['Common.login', 'Common.loginShort', 'Book.buy', 'Pal.buy', 'Tablet.buy', 'Nest.waitlist', 'Nest.join', 'OlaGo.join', 'Plans.reserve', 'Plans.choose', 'Home.panoramaNestCta']) changes[path] = c.buy;
  const output = {...messages};
  for (const [path, value] of Object.entries(changes)) {
    const keys = path.split('.');
    const existing = keys.reduce<string | MessageTree | undefined>((node, key) => typeof node === 'object' ? node[key] : undefined, messages);
    if (typeof existing !== 'string' || !/waitlist|候補名單|候补名单|ウェイトリスト/i.test(existing)) continue;
    let node: MessageTree = output;
    for (const key of keys.slice(0, -1)) {
      node[key] = {...node[key] as MessageTree};
      node = node[key] as MessageTree;
    }
    node[keys.at(-1)!] = value;
  }
  const faq = {...output.BrandFaq as MessageTree};
  output.BrandFaq = faq;
  // Remove only the retired introductory sentence; preserve the subscription terms.
  faq.a6 = (faq.a6 as string).replace(/^Joining the waitlist does not start a paid plan\. /, '').replace(/^加入候補名單不會啟用付費方案。/, '').replace(/^ウェイトリストへの登録だけで有料プランが始まることはありません。/, '');
  return output;
}

export function withPurchaseContent(snapshot: ContentSnapshot): ContentSnapshot {
  return {...snapshot, messages: {
    en: withPurchaseCopy(snapshot.messages.en, 'en'),
    'zh-hant': withPurchaseCopy(snapshot.messages['zh-hant'], 'zh-hant'),
    ja: withPurchaseCopy(snapshot.messages.ja, 'ja'),
  }};
}
