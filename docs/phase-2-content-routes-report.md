# Báo Cáo Nghiệm Thu Giai Đoạn 2: Content Collections & Tuyến Tĩnh Mở Rộng
## Phase 2 Content Routes Report — IVS JSC Corporate Website

**Ngày hoàn thành:** 06/09/2026  
**Trạng thái:** HOÀN THÀNH & ĐẠT TOÀN BỘ TIÊU CHÍ (PASSED)  
**Phạm vi áp dụng:** Tuyến 08–13 (Impact, Case Study Detail, Newsroom, News Article, Careers, Job Detail)

---

### 1. Tổng quan triển khai (Implemented Routes)

Toàn bộ 6 tuyến nội dung trong phạm vi Giai đoạn 2 đã được hiện thực hóa đầy đủ trên nền tảng kiến trúc tĩnh (SSG), hỗ trợ song ngữ Tiếng Việt (`/`) và Tiếng Anh (`/en/`), tuân thủ chuẩn thiết kế Design System và Content Policy:

| Tuyến (Route ID & Tên) | Đường dẫn Tiếng Việt | Đường dẫn Tiếng Anh | Trạng thái Nghiệm thu |
| :--- | :--- | :--- | :--- |
| **08_impact** (Tác động & Điển hình) | `/impact` | `/en/impact` | **ACCEPTED** |
| **09_case_study_detail** (Chi tiết điển hình) | `/impact/[slug]` | `/en/impact/[slug]` | **ACCEPTED** (3 case studies) |
| **10_newsroom** (Trung tâm báo chí) | `/news` | `/en/news` | **ACCEPTED** |
| **11_news_article** (Chi tiết tin tức) | `/news/[slug]` | `/en/news/[slug]` | **ACCEPTED** (3 bài viết) |
| **12_careers** (Cơ hội nghề nghiệp) | `/careers` | `/en/careers` | **ACCEPTED** |
| **13_job_detail** (Mô tả vị trí mẫu) | `/careers/[slug]` | `/en/careers/[slug]` | **ACCEPTED** (2 hồ sơ năng lực mẫu) |

*Ghi chú:* Các tuyến thuộc Phase 3 (`14_contact`, `15_corporate_information`, `16_search`, `17_404`, `18_legal`) tiếp tục duy trì trạng thái **SCAFFOLDED ONLY**, không kích hoạt form sản xuất hay serverless endpoint.

---

### 2. Mô hình Content Collections & Dữ liệu Định kiểu (Typed Data)

Hệ thống quản lý nội dung được tách biệt hoàn toàn khỏi logic giao diện thông qua định nghĩa TypeScript tại `src/types/content.ts` và các tập tin cấu hình tại `src/data/`:

#### A. CaseStudy (`src/data/caseStudies.ts`)
- **Trường dữ liệu:** `id`, `slug`, `locale`, `title`, `summary`, `category`, `businessUnit`, `context`, `challenge`, `approach`, `solution`, `capabilities`, `implementation`, `outcome`, `relatedBusinessUnit`, `relatedEcosystemEntities`, `featured`, `publishedAt`, `seo`.
- **Dữ liệu thực tế:** 
  1. `campus-operations-modernization`: Hiện đại hóa hạ tầng vận hành học đường số.
  2. `competency-based-pedagogy`: Nền tảng đánh giá năng lực tích hợp cho hệ thống đào tạo.
  3. `cryptographic-credential-verification`: Nền tảng đối soát chứng chỉ số mật mã bảo an.
- **Tính toàn vẹn số liệu:** Không bịa đặt chỉ số định lượng giả lập từ Stitch; toàn bộ kết quả thể hiện trung lập dưới góc độ cải tiến quy trình và nâng cao năng lực định tính.

#### B. Article (`src/data/articles.ts`)
- **Trường dữ liệu:** `id`, `slug`, `locale`, `title`, `summary`, `category` (Corporate, Education, Technology, Research, Product Updates, Community), `author`, `publishedAt`, `updatedAt`, `hero`, `body`, `relatedArticles`, `seo`.
- **Dữ liệu thực tế:**
  1. `ivs-corporate-strategy-2026`: Định hướng chiến lược phát triển hệ sinh thái IVS 2026.
  2. `tech-education-trends-vietnam`: Xu hướng đào tạo công nghệ gắn liền nhu cầu doanh nghiệp tại Việt Nam.
  3. `digital-operations-in-education`: Tối ưu hóa mô hình vận hành số trong tổ chức giáo dục.
- **Định danh tác giả:** Không phát minh nhân sự hư cấu. Sử dụng xác nhận trách nhiệm cơ quan: *"Ban Biên tập IVS"* / *"IVS Editorial Team"*.

#### C. Career (`src/data/careers.ts`)
- **Trường dữ liệu:** `id`, `slug`, `locale`, `title`, `department`, `employmentType`, `location`, `summary`, `responsibilities`, `requirements`, `preferredQualifications`, `applicationStatus`, `publishedAt`, `seo`, `isSample`.
- **Hồ sơ năng lực tham chiếu:**
  1. `senior-fullstack-engineer`: Kỹ sư Công nghệ Phần mềm Cấp cao (Mẫu tiêu chuẩn năng lực).
  2. `curriculum-specialist`: Chuyên viên Phát triển Chương trình Đào tạo (Mẫu tiêu chuẩn năng lực).
- **Quy tắc bảo vệ người dùng:**
  - Được đánh dấu rõ ràng `isSample: true` và hiển thị nhãn cảnh báo *"Hồ sơ vị trí tham khảo năng lực (Không phải tin tuyển dụng tuyển dụng trực tiếp)"*.
  - **TUYỆT ĐỐI KHÔNG phát sinh schema `JobPosting`** vào mã nguồn trang.
  - Nút ứng tuyển hiển thị trạng thái chuẩn mực, không kích hoạt cơ chế thu thập dữ liệu trái phép.

---

### 3. SEO, Metadata & Schema Markup

- **Bilingual Parity:** Đầy đủ thẻ `canonical`, `hreflang="vi"`, `hreflang="en"`, và `hreflang="x-default"`.
- **Structured Data JSON-LD:**
  - Tin tức bài viết: Tích hợp chuẩn `NewsArticle` / `Article` với thông tin xuất bản và tác giả hợp thức.
  - Các trang chi tiết: Tích hợp `BreadcrumbList` định vị ngữ cảnh danh mục.
  - Tuyệt đối không có schema `JobPosting` giả mạo.

---

### 4. Thiết kế Responsive & Trải nghiệm Người dùng (UX/UI)

- Đã xác thực giao diện qua công cụ Browser Subagent trên các độ phân giải tiêu chuẩn:
  - Mobile: `390 × 844` (iPhone 12/13/14)
  - Tablet: `768 × 1024` (iPad)
  - Desktop: `1440 × 900` & `1920 × 1080`
- Bộ lọc danh mục trên trang Impact và Newsroom hoạt động mượt mà bằng Vanilla JavaScript, giữ trang tĩnh 100%, không yêu cầu tải nặng framework runtime.
- Kiểu chữ hiển thị rõ ràng, ngắt dòng tiếng Việt chuẩn xác, hỗ trợ độ tương phản cao đạt chuẩn WCAG AA.

---

### 5. Cổng kiểm soát toàn vẹn nội dung & Hạn chế rủi ro (Quality Gates)

Hệ thống kiểm thử tự động `tests/quality-gates.test.mjs` mở rộng 9 nhóm kiểm tra:
1. **SSG Generation**: 57 trang HTML tĩnh biên dịch đầy đủ trong `dist/`.
2. **Factual Integrity Scrub**: Quét hồi quy toàn bộ thư mục `dist/` nhằm triệt tiêu các từ khóa bị cấm:
   - Không có Deloitte, Bureau Veritas, ISO, Cambridge/MOET credentials giả lập.
   - Không có RBAC specifications, corporate audit notices hoặc statutory registry hư cấu.
3. **No Fake JobPosting Schema**: Khẳng định 100% không phát sinh `"@type": "JobPosting"`.
4. **Sample Role Transparency**: Bắt buộc mọi trang chi tiết tuyển dụng mẫu đều chứa thông báo minh bạch.
5. **Zero Regression Routes 01–07**: Các tuyến Homepage, About, Leadership, Business Units, Ecosystem, Governance, Education duy trì nguyên vẹn cấu trúc và hoạt động.

---

### 6. Nợ kỹ thuật (Known Technical Debt) & Khuyến nghị Phase 3

1. **Bộ lọc tìm kiếm phía máy khách:** Bộ lọc tin tức hiện tại sử dụng DOM Vanilla JS với quy mô bài viết mẫu. Khi số lượng bài viết vượt quá 100, cần xem xét sinh file chỉ mục tĩnh dạng `.json` để tìm kiếm tức thì.
2. **Form liên hệ và tiếp nhận hồ sơ:** Cần chuẩn bị kiến trúc xử lý form không lưu trữ trực tiếp (stateless webhook hoặc Cloudflare Turnstile + Worker) khi bước sang Phase 3.
3. **Phase 3 Scope:** Sẵn sàng tiếp nhận nghiệm thu cho các tuyến còn lại: `14_contact`, `15_corporate_information`, `16_search`, `17_404`, `18_legal`.
