// Generated from contracts/ by scripts/sync-platform-contracts.mjs. Do not edit.
import type {ContentSnapshot, MessageTree} from './content';

const copy = {
  en: {
    buy: 'Buy now', updates: 'Subscribe to product updates',
    intro: 'Receive Lumiq product news and invitations by email.',
    consent: 'By submitting, you agree to our <privacy>Privacy Policy</privacy> and to receive product updates. You can request deletion or unsubscribe at any time.',
    success: 'Thank you. You’re subscribed to Lumiq product updates.', already: 'This email address is already subscribed to Lumiq product updates.',
    privacyTitle: 'Product update emails', privacy: 'We collect the email address you submit, store it in Supabase and use it for Lumiq product updates. You can request deletion at any time by emailing privacy@lumiqstudio.com.',
    faqPrivacy: 'We use the email address you submit to send product updates. You can request deletion at any time. Read our Privacy Policy for details.',
    faqBuy: 'Select Buy now on a product page to add the product to your cart. Availability is shown at checkout.',
    faqCancel: 'Can I unsubscribe from product emails?',
    cancelAnswer: 'Yes. You can unsubscribe from product emails or request removal of your email address at any time.',
    productTitle: 'Choose your products', productBody: 'Review your selections in the cart before proceeding.',
    orbBody: 'Explore {productName} and choose the display for your home.',
    goBody: 'LumiqOlaGo is included with LumiqOla. Explore how they work together.',
  },
  'zh-hant': {
    buy: '立即購買', updates: '訂閱產品消息',
    intro: '訂閱 Lumiq 產品消息與體驗活動邀請。',
    consent: '提交即表示你同意我們的<privacy>隱私政策</privacy>並接收產品消息。你可隨時申請刪除資料或取消訂閱。',
    success: '謝謝，你已訂閱 Lumiq 產品消息。', already: '這個電子郵件已訂閱 Lumiq 產品消息。',
    privacyTitle: '產品消息訂閱', privacy: '我們收集你提交的電子郵件，儲存在 Supabase，用於發送 Lumiq 產品消息。你可隨時寫信至 privacy@lumiqstudio.com 申請刪除。',
    faqPrivacy: '你提交的電子郵件會用於接收產品消息，可隨時要求刪除。詳情請見隱私權政策。',
    faqBuy: '點選產品頁的「立即購買」，即可將產品加入購物車。是否可下單，以結帳頁顯示的可售狀態為準。',
    faqCancel: '可以取消訂閱產品消息嗎？',
    cancelAnswer: '可以。你可以隨時取消訂閱產品消息，或要求移除你的電子郵件地址。',
    productTitle: '選購產品', productBody: '將喜歡的產品加入購物車，確認選品後再繼續。',
    orbBody: '探索 {productName}，為家人挑選適合的共享螢幕。',
    goBody: 'LumiqOlaGo 隨 LumiqOla 提供，了解兩款裝置如何配合使用。',
  },
  ja: {
    buy: '今すぐ購入', updates: '製品ニュースを購読',
    intro: 'Lumiqの製品ニュースや体験イベントのご案内をメールでお届けします。',
    consent: '送信すると、<privacy>プライバシーポリシー</privacy>に同意し、製品ニュースを受け取ることになります。削除依頼や配信停止はいつでも可能です。',
    success: 'Lumiqの製品ニュースに登録しました。', already: 'このメールアドレスは製品ニュースに登録済みです。',
    privacyTitle: '製品ニュースの購読', privacy: 'ご登録のメールアドレスはSupabaseに保存し、Lumiqの製品ニュース配信に使用します。privacy@lumiqstudio.com へ連絡すれば、いつでも削除を申請できます。',
    faqPrivacy: 'ご登録のメールアドレスは製品ニュース配信に使用します。削除はいつでもご依頼いただけます。詳しくはプライバシーポリシーをご覧ください。',
    faqBuy: '製品ページの「今すぐ購入」で製品をカートに追加できます。購入可能かどうかは、お会計画面でご確認ください。',
    faqCancel: '製品ニュースの配信を停止できますか？',
    cancelAnswer: 'はい。製品ニュースの配信停止やメールアドレスの削除は、いつでもご依頼いただけます。',
    productTitle: '製品を選ぶ', productBody: 'カートで選んだ製品を確認してからお進みください。',
    orbBody: '{productName}を詳しく見て、ご家庭に合うディスプレイをお選びください。',
    goBody: 'LumiqOlaGoはLumiqOlaに付属します。2つのデバイスの連携をご覧ください。',
  },
};

// Remove the specific retired launch announcements without changing product claims,
// prices, trial terms, or independently edited CMS copy.
const retiredAnnouncements = {
  en: [
    ['BrandFaq.a3', 'Lumiq products are not shipping yet. We’ll announce available regions, shipping costs, and estimated delivery dates when ordering opens.', ''],
    ['BrandFaq.a4', '; we’ll explain how each one works before launch.', '.'],
    ['BrandFaq.a11', ' Ordering, pricing, and delivery details will be confirmed before launch.', ''],
    ['BrandTablet.privacy.body', ' Consent, data retention and deletion options will be explained before launch.', ''],
  ],
  'zh-hant': [
    ['BrandFaq.a3', 'LUMIQ 產品尚未開始出貨。開放訂購時，我們會公布可配送地區、運費與預計交付時間。', ''],
    ['BrandFaq.a4', '，我們會在上市前說明各項功能的運作方式。', '。'],
    ['BrandFaq.a11', '訂購方式、價格與交付資訊會在上市前確認。', ''],
    ['BrandTablet.privacy.body', '我們會在上市前說明同意方式、資料保存與刪除選項。', ''],
  ],
  ja: [
    ['BrandFaq.a3', 'LUMIQ 製品はまだ出荷を開始していません。注文受付の開始時に、配送地域、送料、配送予定をお知らせします。', ''],
    ['BrandFaq.a4', '対応機能は製品によって異なり、発売前に仕組みをご説明します。', '対応機能は製品によって異なります。'],
    ['BrandFaq.a11', '注文、価格、配送の詳細は発売前にご案内します。', ''],
    ['BrandTablet.privacy.body', '同意、データの保存と削除の選択肢は発売前にご案内します。', ''],
  ],
};

/** Current public terminology; retained CMS keys and stored releases remain intact. */
export function withPurchaseCopy(messages: MessageTree, locale: keyof typeof copy) {
  const c = copy[locale];
  const changes: Record<string, string> = {
    'HomeRefresh.joinBody': c.intro, 'HomeRefresh.joinForm': c.updates, 'HomeRefresh.joinButton': c.updates,
    'Prelaunch.intro': c.intro, 'Prelaunch.submit': c.updates, 'Prelaunch.success': c.success, 'Prelaunch.alreadyRegistered': c.already,
    'Prelaunch.eyebrow': c.privacyTitle, 'Prelaunch.title': c.updates, 'Prelaunch.consent': c.consent,
    'Metadata.prelaunch.title': `${c.updates} — LUMIQ Studio`, 'Metadata.prelaunch.description': c.intro,
    'Legal.privacy.waitlistHeading': c.privacyTitle, 'Legal.privacy.waitlistBody': c.privacy,
    'BrandFaq.a5': c.faqPrivacy, 'BrandFaq.a7': c.faqBuy, 'BrandFaq.q17': c.faqCancel, 'BrandFaq.a17': c.cancelAnswer,
    'BrandPlans.previewNotice': '',
    'BrandProducts.waitlistTitle': c.productTitle, 'BrandProducts.waitlistBody': c.productBody,
    'BrandOrb.waitlist': c.buy, 'BrandOrb.final.body': c.orbBody,
    'OlaGo.closingBody': c.goBody,
  };
  for (const path of ['Common.login', 'Common.loginShort', 'Book.buy', 'Pal.buy', 'Tablet.buy', 'Nest.waitlist', 'Nest.join', 'OlaGo.join', 'Plans.reserve', 'Plans.choose', 'Home.panoramaNestCta']) changes[path] = c.buy;
  const output = {...messages};
  const read = (path: string) => path.split('.').reduce<string | MessageTree | undefined>((node, key) => typeof node === 'object' ? node[key] : undefined, output);
  const write = (path: string, value: string) => {
    const keys = path.split('.');
    let node: MessageTree = output;
    for (const key of keys.slice(0, -1)) {
      node[key] = {...node[key] as MessageTree};
      node = node[key] as MessageTree;
    }
    node[keys.at(-1)!] = value;
  };
  for (const [path, value] of Object.entries(changes)) {
    const existing = read(path);
    if (typeof existing === 'string' && /waitlist|候補名單|候补名单|ウェイトリスト|pre.?launch|coming soon|reservations open|launch (updates|emails)|上市預告|上市前|上市通知|即將登場|預約開放|搶先體驗|先行案内|先行アクセス|まもなく登場|予約開始|発売に関するお知らせ|発売情報|発売案内/i.test(existing)) write(path, value);
  }
  for (const [path, before, after] of retiredAnnouncements[locale]) {
    const existing = read(path);
    if (typeof existing === 'string' && existing.includes(before)) write(path, existing.replace(before, after));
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
