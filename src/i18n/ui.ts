export const defaultLocale = 'vi' as const;
export const locales = ['vi', 'en'] as const;
export type Locale = (typeof locales)[number];

export const ui = {
  vi: {
    // Navigation
    'nav.about': 'Giới thiệu',
    'nav.businesses': 'Khối kinh doanh',
    'nav.ivsAcademy': 'IVS Academy',
    'nav.ivsTech': 'IVS Tech',
    'nav.ecosystem': 'Hệ sinh thái',
    'nav.impact': 'Tác động',
    'nav.news': 'Tin tức',
    'nav.careers': 'Tuyển dụng',
    'nav.contact': 'Liên hệ',
    'nav.companyInfo': 'Hồ sơ pháp lý',
    'nav.search': 'Tìm kiếm',
    'nav.contactIvs': 'Liên hệ IVS',
    'nav.menu': 'Menu',
    'nav.close': 'Đóng',

    // Brand & Master Slogan
    'brand.name': 'IVS JSC',
    'brand.tagline': 'Giáo dục. Công nghệ. Đổi mới số.',
    'brand.statement': 'Xây dựng các hệ thống thực tiễn kết nối giáo dục, công nghệ và vận hành hiện đại.',
    'brand.copyright': '© 2026 IVS JSC. Bảo lưu mọi quyền.',

    // Footer columns
    'footer.corporate': 'Doanh nghiệp',
    'footer.businesses': 'Đơn vị thành viên',
    'footer.resources': 'Tài nguyên',
    'footer.legal': 'Pháp lý',
    'footer.privacy': 'Chính sách bảo mật',
    'footer.terms': 'Điều khoản sử dụng',
    'footer.notices': 'Thông báo pháp lý',
    'footer.language': 'Ngôn ngữ',

    // Common UI
    'ui.viewMore': 'Xem chi tiết',
    'ui.viewAll': 'Xem tất cả',
    'ui.exploreBusiness': 'Tìm hiểu đơn vị',
    'ui.exploreEcosystem': 'Khám phá giải pháp',
    'ui.externalPortal': 'Cổng thông tin chuyên biệt',
    'ui.status': 'Trạng thái',
    'ui.relationship': 'Quan hệ pháp lý / vận hành',
    'ui.classification': 'Phân loại',
    'ui.businessUnit': 'Đơn vị phụ trách',
    'ui.back': 'Quay lại',
    'ui.verifiedBadge': 'Đơn vị thành viên IVS',
    'ui.contactPrompt': 'Hợp tác cùng IVS',
    'ui.contactDescription': 'Kết nối với Hội đồng quản trị và các khối chức năng IVS JSC.',
  },
  en: {
    // Navigation
    'nav.about': 'About',
    'nav.businesses': 'Businesses',
    'nav.ivsAcademy': 'IVS Academy',
    'nav.ivsTech': 'IVS Tech',
    'nav.ecosystem': 'Ecosystem',
    'nav.impact': 'Impact',
    'nav.news': 'News',
    'nav.careers': 'Careers',
    'nav.contact': 'Contact',
    'nav.companyInfo': 'Corporate Info',
    'nav.search': 'Search',
    'nav.contactIvs': 'Contact IVS',
    'nav.menu': 'Menu',
    'nav.close': 'Close',

    // Brand & Master Slogan
    'brand.name': 'IVS JSC',
    'brand.tagline': 'Education. Technology. Digital Innovation.',
    'brand.statement': 'Building practical systems that connect education, technology and modern operations.',
    'brand.copyright': '© 2026 IVS JSC. All rights reserved.',

    // Footer columns
    'footer.corporate': 'Corporate',
    'footer.businesses': 'Business Units',
    'footer.resources': 'Resources',
    'footer.legal': 'Legal',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.notices': 'Legal Notices',
    'footer.language': 'Language',

    // Common UI
    'ui.viewMore': 'View Details',
    'ui.viewAll': 'View All',
    'ui.exploreBusiness': 'Explore Business',
    'ui.exploreEcosystem': 'Explore Platform',
    'ui.externalPortal': 'Dedicated Portal',
    'ui.status': 'Status',
    'ui.relationship': 'Governance Relationship',
    'ui.classification': 'Classification',
    'ui.businessUnit': 'Associated Unit',
    'ui.back': 'Back',
    'ui.verifiedBadge': 'IVS Operating Entity',
    'ui.contactPrompt': 'Partner with IVS',
    'ui.contactDescription': 'Connect with IVS JSC corporate leadership and specialized teams.',
  },
} as const;

export type UIKey = keyof typeof ui['vi'];
