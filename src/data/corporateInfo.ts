import type { CorporateInformation } from '../types/content';
import type { Locale } from '../i18n/ui';

export const corporateInfoData: Record<Locale, CorporateInformation> = {
  vi: {
    legalCompanyNameVi: 'Công ty Cổ phần IVS (IVS JSC)',
    legalCompanyNameEn: 'IVS Joint Stock Company',
    officialWebsites: {
      corporate: 'https://ivsjsc.com',
      academy: 'https://ivsacademy.edu.vn/',
      tech: 'https://ivstech.store/',
    },
    statutoryNotices: [
      {
        title: 'Hồ sơ pháp lý & Công bố thông tin',
        description: 'IVS JSC hoạt động theo quy định pháp luật Việt Nam. Các thông tin công bố tuân thủ tiêu chuẩn minh bạch và chính xác.',
      },
      {
        title: 'Quản trị thương hiệu thành viên',
        description: 'IVS Academy và IVS Tech là hai khối kinh doanh trực thuộc hệ sinh thái IVS JSC, hoạt động theo định hướng chiến lược chung của Hội đồng quản trị.',
      },
    ],
  },
  en: {
    legalCompanyNameVi: 'Công ty Cổ phần IVS (IVS JSC)',
    legalCompanyNameEn: 'IVS Joint Stock Company',
    officialWebsites: {
      corporate: 'https://ivsjsc.com',
      academy: 'https://ivsacademy.edu.vn/',
      tech: 'https://ivstech.store/',
    },
    statutoryNotices: [
      {
        title: 'Corporate Registry & Statutory Disclosure',
        description: 'IVS JSC operates in accordance with Vietnamese enterprise regulations. Corporate disclosures follow strict transparency and integrity standards.',
      },
      {
        title: 'Business Unit Governance',
        description: 'IVS Academy and IVS Tech are operating business units within the IVS JSC ecosystem, guided by corporate strategy and governance oversight.',
      },
    ],
  },
};
