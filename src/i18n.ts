// ===== Bilingual support (EN / VI) =====
export type Lang = 'en' | 'vi';

const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('lang') : null;
let currentLang: Lang = saved === 'vi' ? 'vi' : 'en';

export function getLang(): Lang {
  return currentLang;
}

export function setLang(lang: Lang): void {
  currentLang = lang;
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('lang', lang);
  }
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('lang', lang);
  }
}

export function initLang(): void {
  setLang(currentLang);
}

export function toggleLang(): Lang {
  const next: Lang = currentLang === 'en' ? 'vi' : 'en';
  setLang(next);
  return next;
}

export const UI_TEXT = {
  en: {
    navProducts: 'Products',
    heroEyebrow: 'INDEX / ENOLALAB.COM',
    heroTitle: 'Open-source tools and systems built by Enolalab.',
    heroCta: 'Browse products',
    summaryLabel: 'Registry Summary',
    entrySingular: 'entry',
    entryPlural: 'entries',
    indexEyebrow: 'Product Index',
    indexTitle: (count: number) => `All ${count} Systems & Tools`,
    indexNote: 'Featured items marked in teal',
    colProduct: 'Product / Category',
    colDetails: 'Summary & Stack',
    colStatus: 'Status',
    colLinks: 'Links',
    featuredBadge: 'featured',
    linkDocs: 'Documentation',
    linkSource: 'Source',
    linkReleases: 'Releases',
    searchPlaceholder: 'Search docs...',
    searchInputPlaceholder: (name: string) => `Search ${name} documentation...`,
    searchEmpty: (q: string) => `No documentation pages match "${q}".`,
    onThisPage: 'On this page',
    noSections: 'No sections',
    copy: 'Copy',
    copied: 'Copied',
    prev: '← Previous',
    next: 'Next →',
    backToCatalogue: 'Back to catalogue',
    notFoundTitle: 'Documentation page not found.',
    footerTag: 'Open-source tools and systems built by Enolalab.',
    switchLangLabel: 'Chuyển sang tiếng Việt',
  },
  vi: {
    navProducts: 'Sản phẩm',
    heroEyebrow: 'DANH MỤC / ENOLALAB.COM',
    heroTitle: 'Các công cụ và hệ thống mã nguồn mở của Enolalab.',
    heroCta: 'Xem sản phẩm',
    summaryLabel: 'Tổng quan',
    entrySingular: 'mục',
    entryPlural: 'mục',
    indexEyebrow: 'Chỉ mục sản phẩm',
    indexTitle: (count: number) => `Tất cả ${count} công cụ & hệ thống`,
    indexNote: 'Sản phẩm nổi bật được đánh dấu màu teal',
    colProduct: 'Sản phẩm / Phân loại',
    colDetails: 'Mô tả & Công nghệ',
    colStatus: 'Trạng thái',
    colLinks: 'Liên kết',
    featuredBadge: 'nổi bật',
    linkDocs: 'Tài liệu',
    linkSource: 'Mã nguồn',
    linkReleases: 'Bản phát hành',
    searchPlaceholder: 'Tìm tài liệu...',
    searchInputPlaceholder: (name: string) => `Tìm trong tài liệu ${name}...`,
    searchEmpty: (q: string) => `Không tìm thấy trang tài liệu nào khớp "${q}".`,
    onThisPage: 'Trên trang này',
    noSections: 'Không có mục nào',
    copy: 'Sao chép',
    copied: 'Đã chép',
    prev: '← Trang trước',
    next: 'Trang tiếp →',
    backToCatalogue: 'Về trang danh mục',
    notFoundTitle: 'Không tìm thấy trang tài liệu.',
    footerTag: 'Các công cụ và hệ thống mã nguồn mở của Enolalab.',
    switchLangLabel: 'Switch to English',
  },
} as const;

export const PRODUCT_SUMMARIES_VI: Record<string, string> = {
  dotagen: 'Định nghĩa coding agents và skills một lần, sau đó đồng bộ qua nhiều nền tảng.',
  sunset: 'Công cụ index codebase dùng Tree-sitter để sinh tài liệu Markdown có cấu trúc.',
  'grid-screen': 'Công cụ sắp xếp cửa sổ desktop Linux X11 theo vùng trực quan và layout đã lưu.',
  'linear-cli': 'Linear CLI non-interactive thiết kế tối ưu cho workflow của AI agent.',
  sunbeam: 'OMR Vision API tự động chấm bài thi trắc nghiệm từ ảnh chụp hoặc bản quét.',
  'java-interview-drill': 'Bộ luyện phỏng vấn Java senior có tính giờ, giải thích chi tiết và theo dõi tiến độ.',
  'java-core-lts': 'Ôn tập Java Core chuyên sâu qua các bản LTS (8, 11, 17, 21): 123 bài hướng dẫn và 233 bài tập chấm điểm.',
};
