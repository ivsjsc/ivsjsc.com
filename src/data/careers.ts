import type { Career } from '../types/content';
import type { Locale } from '../i18n/ui';

export const careersData: Record<Locale, Career[]> = {
  vi: [
    {
      id: 'senior-fullstack-engineer',
      slug: 'senior-fullstack-engineer',
      locale: 'vi',
      title: 'Kỹ sư Phần mềm Fullstack (Hệ thống Nền tảng)',
      department: 'Software Engineering',
      employmentType: 'Full-time',
      location: 'Hà Nội / Linh hoạt',
      summary: 'Tham gia thiết kế, phát triển và tối ưu hóa các nền tảng số cốt lõi trong hệ sinh thái IVS JSC.',
      responsibilities: [
        'Xây dựng các dịch vụ backend hiệu năng cao và giao diện người dùng theo chuẩn thiết kế doanh nghiệp',
        'Tham gia thảo luận kiến trúc hệ thống, rà soát mã nguồn và chuẩn hóa quy trình kỹ thuật',
        'Phối hợp với đội ngũ chuyên môn để triển khai các giải pháp trên CenterCare và QRVerified',
        'Tối ưu hóa hiệu năng truy vấn dữ liệu và đảm bảo tính sẵn sàng của hệ thống'
      ],
      requirements: [
        'Kinh nghiệm thực tiễn với TypeScript, Node.js và các framework frontend hiện đại',
        'Nền tảng vững chắc về thiết kế cơ sở dữ liệu quan hệ và tối ưu hóa câu truy vấn',
        'Kỹ năng viết mã nguồn sạch, có tổ chức và tuân thủ các quy chuẩn kiểm thử',
        'Khả năng đọc hiểu và nghiên cứu tài liệu kỹ thuật chuyên sâu'
      ],
      preferredQualifications: [
        'Kinh nghiệm làm việc với hệ thống phân tán hoặc giải pháp EdTech',
        'Hiểu biết về kiến trúc vi dịch vụ và quy trình CI/CD tự động',
        'Kỹ năng giao tiếp kỹ thuật và làm việc nhóm hiệu quả'
      ],
      applicationStatus: 'sample',
      publishedAt: '2026-02-10',
      isSample: true,
      division: 'IVS Tech',
      seo: {
        title: 'Kỹ sư Phần mềm Fullstack (Mô hình vị trí tham khảo) — IVS JSC',
        description: 'Bản mô tả vị trí Kỹ sư Phần mềm Fullstack mẫu định hướng năng lực chuyên môn tại IVS Tech.'
      },
      // Backward-compatible properties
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
      isOpen: false,
      publishedDate: '2026-02-10',
    },
    {
      id: 'curriculum-specialist',
      slug: 'curriculum-specialist',
      locale: 'vi',
      title: 'Chuyên viên Phát triển Chương trình Đào tạo Công nghệ',
      department: 'Pedagogical Systems',
      employmentType: 'Full-time',
      location: 'Hà Nội / Linh hoạt',
      summary: 'Nghiên cứu, thiết kế và chuẩn hóa giáo trình các khóa đào tạo thực chiến tại IVS Academy.',
      responsibilities: [
        'Xây dựng lộ trình học tập gắn liền với các tiêu chuẩn sản xuất phần mềm thực tế',
        'Biên soạn bài giảng, đồ án mẫu và bài tập thực hành theo định hướng ứng dụng thực tiễn',
        'Phối hợp với giảng viên doanh nghiệp để cập nhật các xu hướng công nghệ mới vào bài giảng',
        'Tham gia đánh giá chất lượng học liệu và tối ưu hóa trải nghiệm học tập của học viên'
      ],
      requirements: [
        'Kinh nghiệm thực tế trong lĩnh vực công nghệ thông tin hoặc phát triển chương trình kỹ thuật',
        'Khả năng phân tích bài toán và chuyển hóa kiến thức phức tạp thành tài liệu dễ tiếp thu',
        'Kỹ năng sư phạm và phương pháp diễn đạt mạch lạc, chuẩn mực',
        'Tâm huyết với sứ mệnh nâng cao chất lượng nhân lực công nghệ tại Việt Nam'
      ],
      preferredQualifications: [
        'Kinh nghiệm giảng dạy tại các cơ sở đào tạo công nghệ hoặc tham gia dự án thực tế',
        'Khả năng biên soạn tài liệu song ngữ (Việt - Anh)',
        'Hiểu biết về các phương pháp sư phạm hiện đại dựa trên năng lực'
      ],
      applicationStatus: 'sample',
      publishedAt: '2026-02-12',
      isSample: true,
      division: 'IVS Academy',
      seo: {
        title: 'Chuyên viên Phát triển Chương trình Đào tạo (Mô hình vị trí tham khảo) — IVS JSC',
        description: 'Bản mô tả vị trí Chuyên viên Phát triển Chương trình mẫu tại IVS Academy.'
      },
      // Backward-compatible properties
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
      isOpen: false,
      publishedDate: '2026-02-12',
    },
  ],
  en: [
    {
      id: 'senior-fullstack-engineer',
      slug: 'senior-fullstack-engineer',
      locale: 'en',
      title: 'Senior Fullstack Engineer (Core Platforms)',
      department: 'Software Engineering',
      employmentType: 'Full-time',
      location: 'Hanoi / Flexible',
      summary: 'Architect, develop, and optimize core digital platforms across the IVS JSC ecosystem.',
      responsibilities: [
        'Engineer resilient backend services and responsive client interfaces adhering to corporate standards',
        'Participate in architecture reviews, code quality audits, and engineering workflow standardization',
        'Collaborate with divisional teams to deliver features across CenterCare and QRVerified platforms',
        'Optimize data access performance and maintain overall operational availability'
      ],
      requirements: [
        'Production experience with TypeScript, modern runtime environments, and frontend frameworks',
        'Disciplined approach to relational database design and query optimization',
        'Commitment to clean, well-tested code and modular software craftsmanship',
        'Strong ability to analyze technical specifications and navigate complex system architectures'
      ],
      preferredQualifications: [
        'Background with distributed systems, event-driven pipelines, or EdTech platforms',
        'Working knowledge of containerization and automated continuous delivery pipelines',
        'Effective technical communication and collaborative mindset'
      ],
      applicationStatus: 'sample',
      publishedAt: '2026-02-10',
      isSample: true,
      division: 'IVS Tech',
      seo: {
        title: 'Senior Fullstack Engineer (Sample Role Specification) — IVS JSC',
        description: 'Sample competency profile for Senior Fullstack Engineer at IVS Tech.'
      },
      // Backward-compatible properties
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
      isOpen: false,
      publishedDate: '2026-02-10',
    },
    {
      id: 'curriculum-specialist',
      slug: 'curriculum-specialist',
      locale: 'en',
      title: 'Technology Curriculum Specialist',
      department: 'Pedagogical Systems',
      employmentType: 'Full-time',
      location: 'Hanoi / Flexible',
      summary: 'Research, author, and standardize outcome-oriented instructional curricula at IVS Academy.',
      responsibilities: [
        'Structure learning trajectories aligned directly with live software production requirements',
        'Author practical lab assignments, capstone project briefs, and competency benchmarks',
        'Liaise with corporate engineering teams to incorporate current production methodologies',
        'Evaluate instructional effectiveness and iterate on learning materials based on outcome metrics'
      ],
      requirements: [
        'Hands-on technical background in computer science or technical curriculum authoring',
        'Demonstrated skill in translating complex engineering workflows into clear didactic units',
        'Disciplined instructional writing and transparent documentation practices',
        'Dedication to advancing applied software engineering standards'
      ],
      preferredQualifications: [
        'Teaching or mentoring experience within engineering bootcamps or universities',
        'Bilingual technical authoring proficiency (Vietnamese and English)',
        'Familiarity with competency-based learning assessment models'
      ],
      applicationStatus: 'sample',
      publishedAt: '2026-02-12',
      isSample: true,
      division: 'IVS Academy',
      seo: {
        title: 'Technology Curriculum Specialist (Sample Role Specification) — IVS JSC',
        description: 'Sample competency profile for Technology Curriculum Specialist at IVS Academy.'
      },
      // Backward-compatible properties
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
      isOpen: false,
      publishedDate: '2026-02-12',
    },
  ],
};
