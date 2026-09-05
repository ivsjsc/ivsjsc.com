# Báo Cáo Nghiệm Thu Giai Đoạn 2: Content Collections & Tuyến Tĩnh Mở Rộng
## Phase 2 Content Routes Report — IVS JSC Corporate Website

**Ngày hoàn thành:** 06/09/2026  
**Trạng thái:** HOÀN THÀNH & ĐẠT TOÀN BỘ TIÊU CHÍ (PASSED)  
**Phạm vi áp dụng:** Tuyến 08–13 (Impact, Case Study Detail, Newsroom, News Article, Careers, Job Detail)

---

### 1. Tổng quan triển khai (Implemented Routes)

Toàn bộ 6 tuyến nội dung trong phạm vi Giai đoạn 2 đã được hiện thực hóa đầy đủ trên nền tảng kiến trúc tĩnh (SSG), hỗ trợ song ngữ Tiếng Việt (`/`) và Tiếng Anh (`/en/`), tuân thủ chuẩn thiết kế Design System và Content Governance Policy:

| Tuyến (Route ID & Tên) | Đường dẫn Tiếng Việt | Đường dẫn Tiếng Anh | Trạng thái Nghiệm thu |
| :--- | :--- | :--- | :--- |
| **08_impact** (Tác động & Điển hình) | `/impact` | `/en/impact` | **ACCEPTED** |
| **09_case_study_detail** (Chi tiết điển hình) | `/impact/[slug]` | `/en/impact/[slug]` | **ACCEPTED** (3 mô hình điển hình cấu hình) |
| **10_newsroom** (Trung tâm tin tức) | `/news` | `/en/news` | **ACCEPTED** |
| **11_news_article** (Chi tiết tin tức) | `/news/[slug]` | `/en/news/[slug]` | **ACCEPTED** (3 bài viết cấu hình) |
| **12_careers** (Môi trường nghề nghiệp) | `/careers` | `/en/careers` | **ACCEPTED** (Trạng thái rỗng chuẩn mực & Mạng lưới nhân tài) |
| **13_job_detail** (Chi tiết vị trí) | `/careers/[slug]` | `/en/careers/[slug]` | **ACCEPTED** (Cổng an toàn: 0 trang công khai khi chưa có vị trí xác thực) |

*Ghi chú:* Các tuyến thuộc Phase 3 (`14_contact`, `15_corporate_information`, `16_search`, `17_404`, `18_legal`) tiếp tục duy trì trạng thái **SCAFFOLDED ONLY**, không kích hoạt form sản xuất hay serverless endpoint.

---

### 2. Mô hình Quản trị Nội dung (Content Governance Architecture)

Hệ thống quản lý nội dung được tách biệt hoàn toàn khỏi logic giao diện thông qua định nghĩa TypeScript tại `src/types/content.ts` và các tập tin cấu hình tại `src/data/`:

#### A. Chuẩn hóa thuật ngữ pháp nhân (Master Brand Governance)
- **Tuyệt đối không sử dụng:** "Tập đoàn", "Tập đoàn IVS", "Holding", "Holding Company", "Corporate Group".
- **Chuẩn mực định danh áp dụng:** 
  - Tiếng Việt: `Website doanh nghiệp chính thức IVS JSC`, `Đơn vị chủ quản: IVS JSC`, `Đơn vị trực thuộc IVS JSC`.
  - Tiếng Anh: `IVS JSC Corporate Website`, `Corporate / Master Brand`, `Integrated education and technology enterprise`.

#### B. CaseStudy (`src/data/caseStudies.ts`)
- **Trường dữ liệu:** `id`, `slug`, `locale`, `title`, `summary`, `category`, `businessUnit`, `context`, `challenge`, `approach`, `solution`, `capabilities`, `implementation`, `outcome`, `relatedBusinessUnit`, `relatedEcosystemEntities`, `featured`, `publishedAt`, `verificationState`, `seo`.
- **Trạng thái xác thực:** Toàn bộ 3 nghiên cứu điển hình được gán trường `verificationState: 'configured'` (mô hình kiến trúc cấu hình, không gọi là "điển hình thực tế" hay "real-world deployment" khi chưa có kiểm toán độc lập):
  1. `campus-operations-modernization`: Hiện đại hóa vận hành cơ sở & Quản lý điểm danh tập trung.
  2. `competency-based-pedagogy`: Đổi mới phương pháp đánh giá năng lực học viên theo chuẩn thực chiến.
  3. `cryptographic-credential-verification`: Bảo vệ tính toàn vẹn chứng chỉ đào tạo bằng giải pháp xác thực số.
- **Tính toàn vẹn số liệu:** Không sử dụng chỉ số định lượng giả lập; kết quả thể hiện trung lập theo góc độ cải tiến quy trình và tối ưu vận hành định tính.

#### C. Article (`src/data/articles.ts`)
- **Trường dữ liệu:** `id`, `slug`, `locale`, `title`, `summary`, `category` (Corporate, Education, Technology, Research, Product Updates, Community), `author` (tùy chọn), `verificationState: 'configured'`, `publishedAt`, `updatedAt`, `hero`, `body`, `relatedArticles`, `seo`.
- **Quản trị định danh tác giả:**
  - Không tự ý giả lập hoặc phát minh ban biên tập hư cấu ("Ban Biên tập IVS" / "IVS Editorial Team").
  - Thuộc tính `author` để tùy chọn; khi không có tác giả xác thực, hệ thống hiển thị thông tin phát hành doanh nghiệp hoặc tổ chức đại diện `IVS JSC`.
- **Dữ liệu bài viết cấu hình:**
  1. `ivs-corporate-strategy-2026`: Định hướng phát triển hệ sinh thái IVS.
  2. `tech-education-trends-vietnam`: Thực tiễn đào tạo công nghệ gắn liền với đòi hỏi thực tế của môi trường sản xuất số.
  3. `digital-operations-in-education`: Ứng dụng công nghệ quản trị tinh gọn trong vận hành cơ sở đào tạo hiện đại.

#### D. Career & Tuyển dụng (`src/data/careers.ts` & `src/data/fixtures/careers.ts`)
- **Trường dữ liệu:** `id`, `slug`, `locale`, `title`, `department`, `employmentType`, `location`, `summary`, `responsibilities`, `requirements`, `preferredQualifications`, `applicationStatus`, `publishedAt`, `isSample`, `isPublic`, `verificationState`, `division`, `seo`.
- **Quy tắc bảo vệ người dùng và ngăn chặn vị trí tuyển dụng ảo:**
  - `src/data/careers.ts` trong môi trường sản xuất hiện có **0 vị trí tuyển dụng công khai** (`careersData.vi: []`, `careersData.en: []`).
  - Các hồ sơ năng lực tham chiếu (`senior-fullstack-engineer`, `curriculum-specialist`) được lưu trữ cách ly hoàn toàn tại `src/data/fixtures/careers.ts` và **TUYỆT ĐỐI KHÔNG sinh ra các trang công khai `/careers/[slug]`**.
  - Tuyến `/careers` và `/en/careers` hiển thị trạng thái rỗng hợp thức:
    - VI: *"Hiện chưa có vị trí tuyển dụng chính thức nào được công bố"*.
    - EN: *"No verified openings currently published"*.
    - Không bịa đặt số lượng vị trí mở, mức lương, hay địa điểm ảo.
    - Duy trì khu vực Mạng lưới nhân tài & Bày tỏ quan tâm (*Expression of Interest*) tiếp nhận thông tin ứng viên qua thư chính thức.
- **An toàn Structured Data (JobPosting Safety Gate):**
  - Schema `JobPosting` chỉ được phép kích hoạt khi đồng thời thỏa mãn: `career.verificationState === 'verified' && career.applicationStatus === 'open' && career.isPublic === true`.
  - Do chưa có vị trí tuyển dụng thỏa mãn, 100% trang web không phát sinh schema `JobPosting`.

---

### 3. SEO, Metadata & Schema Markup

- **Bilingual Parity:** Đầy đủ thẻ `canonical`, `hreflang="vi"`, `hreflang="en"`, và `hreflang="x-default"`.
- **Structured Data JSON-LD:**
  - Tin tức bài viết: Tích hợp chuẩn `NewsArticle` / `Article` với thông tin xuất bản `IVS JSC`.
  - Các trang chi tiết: Tích hợp `BreadcrumbList` định vị ngữ cảnh danh mục.
  - Tuyệt đối không có schema `JobPosting` giả mạo trên toàn bộ trang.

---

### 4. Thiết kế Responsive & Trải nghiệm Người dùng (UX/UI)

- Đã xác thực giao diện qua công cụ Browser Subagent trên các độ phân giải tiêu chuẩn:
  - Mobile: `390 × 844`
  - Tablet: `768 × 1024`
  - Desktop: `1440 × 900` & `1920 × 1080`
- Bộ lọc danh mục trên trang Impact và Newsroom hoạt động mượt mà bằng Vanilla JavaScript, giữ trang tĩnh 100%, không yêu cầu tải nặng framework runtime.
- Kiểu chữ hiển thị rõ ràng, ngắt dòng tiếng Việt chuẩn xác, hỗ trợ độ tương phản cao đạt chuẩn WCAG AA.

---

### 5. Cổng kiểm soát toàn vẹn nội dung & Hạn chế rủi ro (Quality Gates)

Hệ thống kiểm thử tự động `tests/quality-gates.test.mjs` đạt 10/10 bài kiểm tra:
1. **SSG Generation**: 53 trang HTML tĩnh biên dịch đầy đủ trong `dist/`.
2. **NO Sample Career Routes Emitted**: Khẳng định các file `careers/senior-fullstack-engineer/index.html` v.v. hoàn toàn không tồn tại trong `dist/`.
3. **Content Integrity & Governance Scrub**: Quét hồi quy toàn bộ `dist/` xác nhận không có các từ khóa bị cấm:
   - Không có Deloitte, Bureau Veritas, ISO, Cambridge/MOET credentials giả lập.
   - Không có "Tập đoàn", "IVS Group", "Holding Company".
   - Không có "real case study", "verified case", "điển hình thực tế".
   - Không có "Ban Biên tập", "IVS Editorial Team".
4. **No Unverified JobPosting Schema**: Khẳng định 100% không phát sinh `"@type": "JobPosting"`.
5. **Career Empty State & Expression of Interest Compliant**: Xác thực trạng thái rỗng chuẩn mực và khối tiếp nhận hồ sơ quan tâm.
6. **Zero Regression Routes 01–07**: Các tuyến Phase 1 duy trì nguyên vẹn cấu trúc và hoạt động.

---

### 6. Nợ kỹ thuật (Known Technical Debt) & Khuyến nghị Phase 3

1. **Bộ lọc tìm kiếm phía máy khách:** Bộ lọc tin tức hiện tại sử dụng DOM Vanilla JS với quy mô bài viết mẫu. Khi số lượng bài viết vượt quá 100, cần xem xét sinh file chỉ mục tĩnh dạng `.json` để tìm kiếm tức thì.
2. **Form liên hệ và tiếp nhận hồ sơ:** Cần chuẩn bị kiến trúc xử lý form không lưu trữ trực tiếp (stateless webhook hoặc Cloudflare Turnstile + Worker) khi bước sang Phase 3.
3. **Phase 3 Scope:** Sẵn sàng tiếp nhận triển khai cho các tuyến bổ trợ còn lại: `14_contact`, `15_corporate_information`, `16_search`, `17_404`, `18_legal`.
