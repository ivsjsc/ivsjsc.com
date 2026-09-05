import type { Career } from '../types/content';
import type { Locale } from '../i18n/ui';

export const careersData: Record<Locale, Career[]> = {
  vi: [
    {
      id: 'senior-fullstack-engineer',
      slug: 'senior-fullstack-engineer',
      title: 'Kỹ sư Phần mềm Fullstack (Hệ thống Nền tảng)',
      division: 'IVS Tech',
      department: 'Software Engineering',
      location: 'Hà Nội / Linh hoạt',
      employmentType: 'Full-time',
      strategicPurpose: 'Tham gia thiết kế, phát triển và tối ưu hóa các nền tảng số trong hệ sinh thái IVS.',
      coreResponsibilities: [
        'Xây dựng các dịch vụ backend hiệu năng cao và giao diện người dùng hiện đại',
        'Tham gia thảo luận kiến trúc, rà soát mã nguồn và chuẩn hóa quy trình kỹ thuật',
        'Phối hợp với đội ngũ học vụ để triển khai các tính năng mới trên CenterCare và QRVerified',
      ],
      candidateProfile: [
        'Kinh nghiệm thực tiễn với TypeScript, Node.js và các framework frontend hiện đại',
        'Tư duy thiết kế cơ sở dữ liệu và tối ưu hóa truy vấn',
        'Tinh thần trách nhiệm cao, chủ động giải quyết vấn đề kỹ thuật phức tạp',
      ],
      isOpen: true,
      publishedDate: '2026-02-10',
    },
    {
      id: 'curriculum-specialist',
      slug: 'curriculum-specialist',
      title: 'Chuyên viên Phát triển Chương trình Đào tạo Công nghệ',
      division: 'IVS Academy',
      department: 'Pedagogical Systems',
      location: 'Hà Nội / Linh hoạt',
      employmentType: 'Full-time',
      strategicPurpose: 'Nghiên cứu và chuẩn hóa giáo trình các khóa đào tạo thực chiến tại IVS Academy.',
      coreResponsibilities: [
        'Xây dựng lộ trình học tập gắn liền với tiêu chuẩn sản xuất phần mềm thực tế',
        'Biên soạn bài giảng, đồ án mẫu và bài tập thực hành theo định hướng ứng dụng',
        'Phối hợp với giảng viên doanh nghiệp để cập nhật xu hướng công nghệ mới',
      ],
      candidateProfile: [
        'Kinh nghiệm giảng dạy hoặc xây dựng chương trình đào tạo kỹ thuật công nghệ',
        'Khả năng diễn đạt sư phạm mạch lạc, dễ hiểu',
        'Đam mê nâng cao chất lượng nhân lực công nghệ tại Việt Nam',
      ],
      isOpen: true,
      publishedDate: '2026-02-12',
    },
  ],
  en: [
    {
      id: 'senior-fullstack-engineer',
      slug: 'senior-fullstack-engineer',
      title: 'Senior Fullstack Engineer (Core Platforms)',
      division: 'IVS Tech',
      department: 'Software Engineering',
      location: 'Hanoi / Hybrid',
      employmentType: 'Full-time',
      strategicPurpose: 'Design, develop, and scale core digital platforms across the IVS ecosystem.',
      coreResponsibilities: [
        'Architect high-reliability backend services and responsive front-end applications',
        'Participate in design reviews, code audits, and operational standardization',
        'Collaborate with academic teams to deliver features on CenterCare and QRVerified',
      ],
      candidateProfile: [
        'Solid production background in TypeScript, modern web runtimes, and APIs',
        'Disciplined database modeling and optimization practices',
        'Proactive engineering problem-solving and clean code discipline',
      ],
      isOpen: true,
      publishedDate: '2026-02-10',
    },
    {
      id: 'curriculum-specialist',
      slug: 'curriculum-specialist',
      title: 'Technology Curriculum Specialist',
      division: 'IVS Academy',
      department: 'Pedagogical Systems',
      location: 'Hanoi / Hybrid',
      employmentType: 'Full-time',
      strategicPurpose: 'Research, design, and standardize applied technical curricula at IVS Academy.',
      coreResponsibilities: [
        'Structure learning trajectories aligned with live software engineering requirements',
        'Author practical lab assignments, capstone briefs, and instructional frameworks',
        'Liaise with industry practitioners to integrate emerging engineering practices',
      ],
      candidateProfile: [
        'Experience in technical education or curriculum development',
        'Clear pedagogical communication and documentation ability',
        'Dedication to advancing practical technology talent in Vietnam',
      ],
      isOpen: true,
      publishedDate: '2026-02-12',
    },
  ],
};
