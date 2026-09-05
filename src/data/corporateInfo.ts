import type { CorporateInformation } from '../types/content';
import type { Locale } from '../i18n/ui';

export const corporateInfoData: Record<Locale, CorporateInformation> = {
  vi: {
    legalCompanyNameVi: 'IVS JSC',
    legalCompanyNameEn: 'IVS JSC',
    officialWebsites: {
      corporate: 'https://ivsjsc.com',
      academy: 'https://ivsacademy.edu.vn/',
      tech: 'https://ivstech.store/',
    },
    statutoryNotices: [
      {
        title: 'Hồ sơ pháp lý & Công bố thông tin',
        description: 'Thông tin pháp lý chi tiết chỉ được công bố sau khi được đối chiếu với hồ sơ doanh nghiệp có thẩm quyền.',
      },
      {
        title: 'Quản trị thương hiệu thành viên',
        description: 'IVS Academy và IVS Tech được trình bày trên website như hai khối hoạt động cùng cấp trong kiến trúc thương hiệu IVS JSC.',
      },
    ],
  },
  en: {
    legalCompanyNameVi: 'IVS JSC',
    legalCompanyNameEn: 'IVS JSC',
    officialWebsites: {
      corporate: 'https://ivsjsc.com',
      academy: 'https://ivsacademy.edu.vn/',
      tech: 'https://ivstech.store/',
    },
    statutoryNotices: [
      {
        title: 'Corporate Registry & Statutory Disclosure',
        description: 'Detailed legal information is published only after verification against authoritative company records.',
      },
      {
        title: 'Business Unit Governance',
        description: 'IVS Academy and IVS Tech are presented as equal-level operating brands within the IVS JSC corporate architecture.',
      },
    ],
  },
};
