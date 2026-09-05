import type { Article } from '../types/content';
import type { Locale } from '../i18n/ui';

export const articlesData: Record<Locale, Article[]> = {
  vi: [
    {
      id: 'ivs-corporate-strategy-2026',
      slug: 'ivs-corporate-strategy-2026',
      locale: 'vi',
      title: 'Định hướng phát triển hệ sinh thái IVS: Đồng bộ đào tạo thực chiến và giải pháp phần mềm',
      summary: 'IVS JSC củng cố mô hình kết hợp song hành giữa đào tạo nhân lực thực tiễn tại IVS Academy và nghiên cứu giải pháp số tại IVS Tech.',
      category: 'Corporate',
      verificationState: 'configured',
      publicationState: 'published',
      publishedAt: '2026-02-01',
      updatedAt: '2026-02-15',
      hero: {
        src: '/media/news/corporate-strategy.webp',
        alt: 'Định hướng chiến lược phát triển hệ sinh thái IVS JSC',
        caption: 'Mô hình phát triển kết nối chặt chẽ giữa đào tạo nhân lực và kỹ thuật phần mềm doanh nghiệp.'
      },
      contentSections: [
        {
          heading: 'Mục tiêu chiến lược và nền tảng cốt lõi',
          paragraphs: [
            'Bước sang năm 2026, IVS JSC xác định mục tiêu trọng tâm là tăng cường tính tương tác và bổ trợ lẫn nhau giữa hai đơn vị nòng cốt: IVS Academy và IVS Tech. Mô hình này giúp rút ngắn khoảng cách giữa môi trường đào tạo công nghệ và nhu cầu thực tế của thị trường sản xuất phần mềm.',
            'Định hướng đồng bộ hóa nền tảng nhằm hỗ trợ học viên tiếp cận sớm các tiêu chuẩn kỹ thuật và giúp hai đơn vị phối hợp nội dung đào tạo với phương pháp làm việc trong lĩnh vực phần mềm.'
          ]
        },
        {
          heading: 'Định hình các trụ cột công nghệ trọng điểm',
          paragraphs: [
            'Hệ sinh thái sản phẩm tập trung vào ba hướng chính: hệ thống quản lý học vụ và cơ sở (CenterCare, LearningCare), nền tảng xác thực văn bằng số (QRVerified), và các giải pháp học tập tích hợp công nghệ hỗ trợ người học.',
            'Các sản phẩm được định hướng thiết kế theo nguyên tắc kiến trúc bền vững, khả năng mở rộng linh hoạt và các yêu cầu kỹ thuật về an toàn thông tin.'
          ]
        },
        {
          heading: 'Gắn kết trách nhiệm giáo dục và phát triển bền vững',
          paragraphs: [
            'IVS JSC kiên định phương châm phát triển dựa trên chất lượng đào tạo thực chất và giá trị ứng dụng thực tế. Mỗi bước tiến trong công nghệ đều phải phục vụ trực tiếp việc nâng cao hiệu quả giảng dạy và trải nghiệm của người học.'
          ]
        }
      ],
      relatedArticles: ['tech-education-trends-vietnam', 'digital-operations-in-education'],
      readingTimeMinutes: 4,
      featured: true,
      seo: {
        title: 'Định hướng phát triển hệ sinh thái IVS — IVS JSC',
        description: 'Phân tích định hướng chiến lược kết nối đào tạo thực chiến tại IVS Academy và giải pháp số tại IVS Tech.'
      },
      publishedDate: '2026-02-01',
    },
    {
      id: 'tech-education-trends-vietnam',
      slug: 'tech-education-trends-vietnam',
      locale: 'vi',
      title: 'Thực tiễn đào tạo công nghệ gắn liền với đòi hỏi thực tế của môi trường sản xuất số',
      summary: 'Những phân tích thực tế về việc chuyển dịch từ học lập trình thuần lý thuyết sang rèn luyện tư duy kỹ thuật và tham gia các dự án thực tế.',
      category: 'Education',
      verificationState: 'configured',
      publicationState: 'published',
      publishedAt: '2026-01-18',
      hero: {
        src: '/media/news/tech-education.webp',
        alt: 'Phương pháp đào tạo công nghệ thực chiến tại IVS Academy',
        caption: 'Học viên trực tiếp tham gia đồ án kỹ thuật mô phỏng quy trình sản xuất phần mềm thực tế.'
      },
      contentSections: [
        {
          heading: 'Yêu cầu chuyển đổi từ lý thuyết sang năng lực thực hành',
          paragraphs: [
            'Thị trường công nghệ hiện nay đòi hỏi kỹ sư không chỉ nắm vững cú pháp ngôn ngữ lập trình mà phải có khả năng hiểu rõ kiến trúc hệ thống, tư duy thiết kế phần mềm và văn hóa cộng tác nhóm.',
            'Tại IVS Academy, chương trình học được thiết kế xoay quanh bài tập và đồ án mô phỏng. Mô hình này hỗ trợ người học rèn luyện kỹ năng phân tích bài toán, thiết kế cơ sở dữ liệu và làm quen với quy trình kỹ thuật.'
          ]
        },
        {
          heading: 'Vai trò của phản hồi liên tục và đánh giá định lượng',
          paragraphs: [
            'Mô hình LearningCare hỗ trợ ghi nhận tiến trình bài tập và đồ án theo các mốc đã cấu hình để giảng viên, cố vấn và người học cùng tham khảo.',
            'Cách tiếp cận này hướng tới việc giúp người học tự rà soát năng lực và xác định các kỹ năng cần tiếp tục phát triển.'
          ]
        }
      ],
      relatedArticles: ['ivs-corporate-strategy-2026', 'digital-operations-in-education'],
      readingTimeMinutes: 5,
      featured: true,
      seo: {
        title: 'Thực tiễn đào tạo công nghệ gắn liền với môi trường sản xuất số — IVS JSC',
        description: 'Góc nhìn từ IVS Academy về đổi mới phương pháp giảng dạy công nghệ theo định hướng thực chiến.'
      },
      publishedDate: '2026-01-18',
    },
    {
      id: 'digital-operations-in-education',
      slug: 'digital-operations-in-education',
      locale: 'vi',
      title: 'Ứng dụng công nghệ quản trị tinh gọn trong vận hành cơ sở đào tạo hiện đại',
      summary: 'Giới thiệu mô hình cấu hình cho các công cụ hỗ trợ số hóa điểm danh, điều phối tài nguyên và theo dõi tiến độ đào tạo.',
      category: 'Technology',
      verificationState: 'configured',
      publicationState: 'published',
      publishedAt: '2025-12-28',
      hero: {
        src: '/media/news/digital-operations.webp',
        alt: 'Ứng dụng công nghệ quản trị cơ sở đào tạo',
        caption: 'Mô hình CenterCare được thiết kế để hỗ trợ điều phối lớp học và theo dõi sĩ số.'
      },
      contentSections: [
        {
          heading: 'Thách thức trong quản lý học vụ đa cơ sở',
          paragraphs: [
            'Khi mở rộng quy mô đào tạo trên nhiều cơ sở, việc đồng bộ hóa dữ liệu điểm danh, quản lý phòng học và lịch giảng dạy trở thành bài toán phức tạp.',
            'Các phương pháp ghi chép thủ công hoặc bảng tính rời rạc thường dẫn đến sai lệch thông tin và tiêu tốn nhiều thời gian đối soát của bộ phận học vụ.'
          ]
        },
        {
          heading: 'Tối ưu hóa quy trình với CenterCare',
          paragraphs: [
            'CenterCare được thiết kế nhằm hỗ trợ quản lý thông tin học vụ trên một nền tảng tập trung. Cấu hình tham chiếu gồm công cụ điểm danh trên thiết bị di động, kiểm tra phân bổ phòng học và lập báo cáo từ dữ liệu được cập nhật.',
            'Mô hình hướng tới việc giúp ban quản lý cơ sở theo dõi tình trạng lớp học và có thêm dữ liệu tham khảo khi hỗ trợ học viên.'
          ]
        }
      ],
      relatedArticles: ['ivs-corporate-strategy-2026', 'tech-education-trends-vietnam'],
      readingTimeMinutes: 6,
      featured: true,
      seo: {
        title: 'Ứng dụng công nghệ quản trị tinh gọn trong vận hành cơ sở đào tạo — IVS JSC',
        description: 'Kinh nghiệm số hóa quy trình quản lý học vụ và cơ sở đào tạo với CenterCare.'
      },
      publishedDate: '2025-12-28',
    },
  ],
  en: [
    {
      id: 'ivs-corporate-strategy-2026',
      slug: 'ivs-corporate-strategy-2026',
      locale: 'en',
      title: 'IVS Ecosystem Strategy: Harmonizing Applied Training and Software Engineering',
      summary: 'IVS JSC reinforces the bilateral synergy between practitioner workforce training at IVS Academy and specialized software engineering at IVS Tech.',
      category: 'Corporate',
      verificationState: 'configured',
      publicationState: 'published',
      publishedAt: '2026-02-01',
      updatedAt: '2026-02-15',
      hero: {
        src: '/media/news/corporate-strategy.webp',
        alt: 'IVS JSC Ecosystem Strategic Direction',
        caption: 'A coordinated model bridging technical workforce cultivation with enterprise software engineering.'
      },
      contentSections: [
        {
          heading: 'Strategic Objectives and Foundational Principles',
          paragraphs: [
            'Entering 2026, IVS JSC prioritizes mutual synergy between its core operational divisions: IVS Academy and IVS Tech. This bilateral structure closes the gap between technical classroom instruction and contemporary software production workflows.',
            'The platform-alignment strategy is intended to introduce learners to engineering standards while helping both divisions coordinate training content with software delivery practices.'
          ]
        },
        {
          heading: 'Focusing Core Technology Pillars',
          paragraphs: [
            'The ecosystem roadmap is organized around three strategic vectors: campus and academic workflow platforms (CenterCare, LearningCare), a credential-information validation model (QRVerified), and learner-support applications.',
            'Each component is intended to follow resilient architecture, predictable workflows, and documented information-security requirements.'
          ]
        },
        {
          heading: 'Educational Stewardship and Sustainable Growth',
          paragraphs: [
            'IVS JSC remains committed to measurable educational substance and practical utility. Each technical iteration is directly aimed at enhancing instructional effectiveness and learner mastery.'
          ]
        }
      ],
      relatedArticles: ['tech-education-trends-vietnam', 'digital-operations-in-education'],
      readingTimeMinutes: 4,
      featured: true,
      seo: {
        title: 'IVS Ecosystem Strategy: Applied Training & Software Engineering — IVS JSC',
        description: 'Analysis on strategic integration between IVS Academy applied training and IVS Tech engineering.'
      },
      publishedDate: '2026-02-01',
    },
    {
      id: 'tech-education-trends-vietnam',
      slug: 'tech-education-trends-vietnam',
      locale: 'en',
      title: 'Aligning Technology Education with Contemporary Production Requirements',
      summary: 'Analysis of a shift from conceptual programming instruction toward hands-on architectural problem solving in simulated engineering workflows.',
      category: 'Education',
      verificationState: 'configured',
      publicationState: 'published',
      publishedAt: '2026-01-18',
      hero: {
        src: '/media/news/tech-education.webp',
        alt: 'Applied Tech Education Methodology at IVS Academy',
        caption: 'The learning model uses engineering capstones that simulate software production cycles.'
      },
      contentSections: [
        {
          heading: 'Transitioning from Theory to Production Capabilities',
          paragraphs: [
            'Modern software engineering environments require developers who understand more than syntax—they must grasp system architectures, database design trade-offs, and disciplined version control workflows.',
            'The IVS Academy curriculum model centers on hands-on project exercises. It is designed to help learners practice edge-case analysis, API structure, and collaborative workflows.'
          ]
        },
        {
          heading: 'The Impact of Continuous Pedagogical Feedback',
          paragraphs: [
            'The LearningCare reference workflow supports transparent milestone records that learners, mentors, and instructors can review together.',
            'This feedback model is intended to help learners assess their progression and identify areas for further practice.'
          ]
        }
      ],
      relatedArticles: ['ivs-corporate-strategy-2026', 'digital-operations-in-education'],
      readingTimeMinutes: 5,
      featured: true,
      seo: {
        title: 'Aligning Tech Education with Modern Production Requirements — IVS JSC',
        description: 'Insights from IVS Academy on outcome-based technical education methodologies.'
      },
      publishedDate: '2026-01-18',
    },
    {
      id: 'digital-operations-in-education',
      slug: 'digital-operations-in-education',
      locale: 'en',
      title: 'Applying Modern Operations Architecture in Educational Administration',
      summary: 'Engineering insights on a configured model for attendance records, classroom resource allocation, and progress tracking.',
      category: 'Technology',
      verificationState: 'configured',
      publicationState: 'published',
      publishedAt: '2025-12-28',
      hero: {
        src: '/media/news/digital-operations.webp',
        alt: 'Educational Operations Technology Application',
        caption: 'CenterCare is designed to support attendance tracking and facility resource planning.'
      },
      contentSections: [
        {
          heading: 'Multi-Campus Coordination Challenges',
          paragraphs: [
            'Managing distributed educational facilities introduces logistical complexities in attendance synchronization, room reservations, and faculty timetables.',
            'Relying on manual logs or isolated spreadsheets inevitably produces data discrepancies and administrative delays.'
          ]
        },
        {
          heading: 'Operational Streamlining with CenterCare',
          paragraphs: [
            'CenterCare is designed to support operational coordination through a unified interface. The configured model includes mobile attendance review, classroom conflict checks, and summaries built from updated records.',
            'The model is intended to give administrative teams a clearer reference view of facility utilization when planning support for learners and instructors.'
          ]
        }
      ],
      relatedArticles: ['ivs-corporate-strategy-2026', 'tech-education-trends-vietnam'],
      readingTimeMinutes: 6,
      featured: true,
      seo: {
        title: 'Applying Modern Operations Architecture in Educational Administration — IVS JSC',
        description: 'Engineering insights on administrative workflow synchronization powered by CenterCare.'
      },
      publishedDate: '2025-12-28',
    },
  ],
};
