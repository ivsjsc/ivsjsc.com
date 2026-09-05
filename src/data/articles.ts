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
            'Việc đồng bộ hóa nền tảng cho phép học viên tại IVS Academy được tiếp cận sớm với các tiêu chuẩn kỹ thuật thực tế, trong khi IVS Tech có nguồn nhân lực được chuẩn bị kỹ lưỡng về tác phong kỹ thuật và phương pháp làm việc.'
          ]
        },
        {
          heading: 'Định hình các trụ cột công nghệ trọng điểm',
          paragraphs: [
            'Hệ sinh thái sản phẩm tập trung vào ba hướng chính: hệ thống quản lý học vụ và cơ sở (CenterCare, LearningCare), nền tảng xác thực văn bằng số (QRVerified), và các giải pháp học tập tích hợp công nghệ hỗ trợ người học.',
            'Tất cả các sản phẩm đều được phát triển dựa trên nguyên tắc kiến trúc bền vững, khả năng mở rộng linh hoạt và tuân thủ chặt chẽ các quy chuẩn kỹ thuật an toàn thông tin.'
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
            'Tại IVS Academy, chương trình học được thiết kế xoay quanh các dự án thực chiến. Học viên được trực tiếp rèn luyện kỹ năng phân tích bài toán, thiết kế cơ sở dữ liệu và triển khai sản phẩm theo quy trình kỹ thuật chuẩn mực.'
          ]
        },
        {
          heading: 'Vai trò của phản hồi liên tục và đánh giá định lượng',
          paragraphs: [
            'Thông qua nền tảng LearningCare, tiến trình hoàn thiện bài tập và đồ án của học viên được cập nhật liên tục. Giảng viên và cố vấn chuyên môn có thể nắm bắt ngay những điểm nghẽn của từng cá nhân để hỗ trợ kịp thời.',
            'Cách tiếp cận này giúp học viên tự đánh giá được năng lực của bản thân, từ đó nâng cao sự tự tin khi bước vào môi trường làm việc chuyên nghiệp.'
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
      summary: 'Chia sẻ kinh nghiệm triển khai các công cụ số hóa quy trình điểm danh, điều phối tài nguyên và theo dõi tiến độ đào tạo.',
      category: 'Technology',
      verificationState: 'configured',
      publicationState: 'published',
      publishedAt: '2025-12-28',
      hero: {
        src: '/media/news/digital-operations.webp',
        alt: 'Ứng dụng công nghệ quản trị cơ sở đào tạo',
        caption: 'Giải pháp CenterCare giúp tối ưu hóa điều phối lớp học và sĩ số trên toàn hệ thống.'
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
            'CenterCare được thiết kế nhằm hợp nhất toàn bộ thông tin vận hành trên một nền tảng tập trung. Hệ thống cung cấp công cụ điểm danh nhanh trên thiết bị di động, tự động phân bổ phòng học phù hợp với sĩ số và tạo báo cáo tổng hợp theo thời gian thực.',
            'Nhờ đó, ban quản lý cơ sở có thể chủ động theo dõi tình trạng lớp học và nâng cao chất lượng phục vụ học viên.'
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
            'Synchronizing foundational platforms ensures learners at IVS Academy encounter authentic engineering standards early, while IVS Tech gains access to practitioners well-versed in systematic architecture and team delivery practices.'
          ]
        },
        {
          heading: 'Focusing Core Technology Pillars',
          paragraphs: [
            'The ecosystem roadmap is organized around three strategic vectors: campus and academic workflow platforms (CenterCare, LearningCare), tamper-evident digital credential verification (QRVerified), and learner-support applications.',
            'Every component is designed on architectural resilience, deterministic execution, and adherence to transparent information security specifications.'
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
      summary: 'Analysis on shifting from purely conceptual programming instruction toward hands-on architectural problem solving in live engineering workflows.',
      category: 'Education',
      verificationState: 'configured',
      publicationState: 'published',
      publishedAt: '2026-01-18',
      hero: {
        src: '/media/news/tech-education.webp',
        alt: 'Applied Tech Education Methodology at IVS Academy',
        caption: 'Students directly engage in engineering capstones simulating real software production cycles.'
      },
      contentSections: [
        {
          heading: 'Transitioning from Theory to Production Capabilities',
          paragraphs: [
            'Modern software engineering environments require developers who understand more than syntax—they must grasp system architectures, database design trade-offs, and disciplined version control workflows.',
            'At IVS Academy, curricula center on hands-on project execution. Learners build real solutions from scratch, learning to solve edge cases, structure clean APIs, and work collaboratively.'
          ]
        },
        {
          heading: 'The Impact of Continuous Pedagogical Feedback',
          paragraphs: [
            'Supported by LearningCare, student milestones are tracked transparently. Mentors and instructors can immediately observe individual blockers and provide targeted technical assistance.',
            'This feedback rhythm empowers students to gauge their own progression objectively, developing the confidence necessary for modern technical careers.'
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
      summary: 'Engineering insights on deploying automated attendance synchronization, classroom resource allocation, and progress tracking.',
      category: 'Technology',
      verificationState: 'configured',
      publicationState: 'published',
      publishedAt: '2025-12-28',
      hero: {
        src: '/media/news/digital-operations.webp',
        alt: 'Educational Operations Technology Application',
        caption: 'CenterCare optimizes attendance tracking and facility resource distribution across campuses.'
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
            'CenterCare consolidates operational coordination into a single, unified system. It offers rapid attendance verification on mobile devices, resolves classroom scheduling conflicts deterministically, and generates real-time operational summaries.',
            'Campus administrative teams gain dependable visibility into facility utilization, improving support quality for students and faculty alike.'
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