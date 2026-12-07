// The 12 areas used to group portfolio projects on /projects/ (display order = array order).
export const PROJECT_CATEGORIES = [
  { key: 'zalo-chatbot', label: 'Chatbot Zalo' },
  { key: 'facebook-chatbot', label: 'Chatbot Facebook / Messenger' },
  { key: 'ai-agent', label: 'AI Agent & tra cứu dữ liệu' },
  { key: 'order-inventory', label: 'Đơn hàng & kho (Sapo, Misa, Nhanh…)' },
  { key: 'social-autopost', label: 'Tự động đăng bài mạng xã hội' },
  { key: 'ai-content', label: 'AI tạo nội dung (chữ, ảnh, video)' },
  { key: 'scraping', label: 'Cào dữ liệu & Chrome extension' },
  { key: 'sheet-report', label: 'Google Sheet & báo cáo' },
  { key: 'notification', label: 'Thông báo Telegram / Zalo' },
  { key: 'mass-messaging', label: 'Gửi tin hàng loạt & CSKH' },
  { key: 'web-app', label: 'Web & App' },
  { key: 'n8n-support', label: 'Cài đặt & sửa workflow n8n' },
] as const;

export type ProjectCategoryKey = (typeof PROJECT_CATEGORIES)[number]['key'];

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategoryKey;
  period: string; // YYYY-MM, may be empty
  /** Omitted = done. Unfinished work is labelled so the page never overstates it. */
  status?: 'done' | 'in-progress' | 'upcoming';
  problem: string;
  solution: string;
  stack: string[];
  flow: {
    steps: { t: string; s: string }[];
    labels: string[];
    loop: string | null;
  };
}

export const PROJECT_STATUS_LABELS = {
  'in-progress': 'Đang triển khai',
  upcoming: 'Sắp triển khai',
} as const;

/** Headline numbers shown on the home page and /projects/ (wording confirmed by the site owner). */
export const PROJECT_STATS = {
  count: '100+',
  areas: 12,
  years: '2025–2026',
  areaExamples: 'Zalo, Facebook, Sapo/Misa, cào dữ liệu…',
};
