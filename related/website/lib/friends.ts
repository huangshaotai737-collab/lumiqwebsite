import type {Locale} from "@/i18n/routing";

export const friendsProduct = {
  id: "friends", name: "LUMIQ Friends", href: "/products/friends",
  image: "/assets/companions-20261205/friends-product.webp",
} as const;

// Product introduction uses the supplied Companions page's words and scope.
export const friendsCopy: Record<Locale, {lineup: string; pill: string; sub: string; desc: string; specs: string[]}> = {
  en: {
    lineup: "Six products. One connected world.", pill: "My companions", sub: "A little friend. A world of love.",
    desc: "Six little friends for the ordinary, extraordinary moments of your life.",
    specs: ["Six friends. Six ways to grow.", "Six islands and twenty-four special places.", "Care a little. Grow together.", "Make room for little joys."],
  },
  "zh-hant": {
    lineup: "六款產品，一個相連的世界。", pill: "我的陪伴角色", sub: "每一種心情，都有陪伴。",
    desc: "六位小小的朋友，陪你走過每個平凡而珍貴的日常。",
    specs: ["六位朋友，六種溫柔的力量。", "六座心光島嶼，二十四個專屬場景。", "用愛餵養，陪伴成長。", "把快樂，留在每一天。"],
  },
  ja: {
    lineup: "6つの製品、ひとつにつながる世界。", pill: "私の仲間", sub: "どんな気持ちにも、寄り添う仲間。",
    desc: "6人の小さな仲間が、何気ない大切な毎日に寄り添います。",
    specs: ["6人の仲間、6つの優しい力。", "6つの島と24の場所。", "お世話をして、一緒に成長。", "毎日に、小さな喜びを。"],
  },
};
