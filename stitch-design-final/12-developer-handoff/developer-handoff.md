# BÀN GIAO THIẾT KẾ & TÀI LIỆU KỸ THUẬT (DEVELOPER HANDOFF)
## DỰ ÁN: SỔ KINH DOANH — SỔ BÁN HÀNG SỐ DÀNH CHO HỘ KINH DOANH VIỆT NAM

---

## 1. TỔNG QUAN SẢN PHẨM & NGUYÊN TẮC CỐT LÕI (PRODUCT VISION & PRINCIPLES)

Ứng dụng **Sổ Kinh Doanh** là ứng dụng di động ưu tiên (**Mobile-First**), thiết kế riêng biệt cho chủ Hộ kinh doanh cá thể, tiệm tạp hóa, cửa hàng thực phẩm, mini mart, quầy bán lẻ nhỏ tại Việt Nam (người dùng 30–65 tuổi, trình độ công nghệ cơ bản, không có chuyên môn kế toán).

### 6 Nguyên tắc bất biến:
1. **Đơn giản**: Không dùng thuật ngữ kế toán (Ledger, POS, Audit Trail, Tax Compliance). Giao diện trực quan, rõ ràng.
2. **Tiện dụng**: Mọi tác vụ bán lẻ, tính tiền, kiểm kho hoàn tất trong 1–3 chạm. Vùng chạm tối thiểu 44–48px.
3. **Hiệu quả**: Tự động hóa ngầm logic phức tạp (giảm tồn, tính lãi tạm tính, tích lũy doanh thu, đối soát VietQR).
4. **Chính xác**: Không bao giờ ghi đè âm thầm dữ liệu tài chính/kho. Mọi điều chỉnh đều lưu vết lịch sử hoạt động.
5. **Pháp lý**: Phân định rạch ròi giữa *Dữ liệu ghi nhận thực tế* vs *Ước tính tham khảo* vs *Căn cứ pháp lý động* (Thông tư 88/2021/TT-BTC, Thông tư 40/2021/TT-BTC).
6. **Dễ sử dụng**: Phông chữ Manrope to rõ (Body 15-16px, Số tiền 22-32px), độ tương phản cao, hỗ trợ thao tác một tay trên điện thoại.

---

## 2. DESIGN TOKENS & HỆ THỐNG GIAO DIỆN (DESIGN SYSTEM TOKENS)

### 2.1 Bảng màu quy chuẩn (Color Palette)
- **Primary Brand**: `#0f5132` (Xanh Emerald tin cậy, chuẩn fintech bán lẻ).
- **Primary Hover/Active**: `#0a3622` / `#198754`.
- **Surface / Background**:
  - `Surface Lowest`: `#ffffff` (Nền thẻ card, ô nhập liệu).
  - `Surface Low / Canvas`: `#f8f9fa` đến `#f1f3f9` (Nền ứng dụng thoáng mắt).
  - `Surface Container`: `#e9ecef` (Phân cách nhẹ).
- **Text & Hierarchy**:
  - `Text Primary`: `#1a1f2c` (Đen than tương phản cao, không gây chói).
  - `Text Secondary`: `#4a5568` (Xám trung tính, tối thiểu 14px).
  - `Text Tertiary / Placeholder`: `#718096`.
- **Trạng thái tín hiệu (Semantic Status)**:
  - `Success`: `#198754` (Đã thanh toán, đủ hàng, khớp lệnh).
  - `Warning / Alert`: `#d97706` / nền `#fffbeb` (Cận date, sắp hết hàng, nợ đến hạn).
  - `Error / Danger`: `#dc3545` / nền `#fdf2f2` (Lệch két, thất thoát, mất mạng).
  - `Neutral / Info`: `#0d6efd` / nền `#eff6ff` (Thông tin VietQR, quy đổi đơn vị).

### 2.2 Typography Scale (Phông chữ Manrope)
- **Display / Financial Hero**: 28px – 32px (Bold / Extrabold, số tiền lớn).
- **Heading 1 / Page Title**: 20px – 24px (Bold).
- **Heading 2 / Section Title**: 16px – 18px (SemiBold / Bold).
- **Body Text**: 15px – 16px (Regular / Medium, dễ đọc cho người lớn tuổi).
- **Label / Caption**: 13px – 14px (SemiBold / Medium, không thiết kế chữ nhỏ hơn 13px).

### 2.3 Khoảng cách & Bo góc (Spacing & Radius)
- **Spacing Scale**: 4px, 8px, 12px, 16px, 20px, 24px, 32px.
- **Border Radius**: 
  - `Button / Input`: 8px – 12px.
  - `Card / Bottom Sheet`: 16px – 20px.
  - `Chip / Badge`: 6px – 8px hoặc full-pill (9999px).

---

## 3. CẤU TRÚC ĐIỀU HƯỚNG CỐT LÕI (NAVIGATION ARCHITECTURE)

### 3.1 Thanh điều hướng đáy (Bottom Navigation - 5 mục cố định)
1. **Trang chủ (`HomeScreen`)**: Chỉ số doanh thu ngày, việc cần xử lý hôm nay, truy cập nhanh.
2. **Kho (`InventoryScreen`)**: Danh mục hàng tồn, cảnh báo sắp hết/cận date, quy đổi thùng/lon.
3. **Bán hàng (`POSScreen` - Nút nổi bật trung tâm)**: Bán siêu tốc, quét barcode, gợi ý tiền thối.
4. **Sổ tiền (`CashBookScreen`)**: Quản lý dòng tiền két quầy, tài khoản ngân hàng, ghi thu/chi.
5. **Thêm (`MoreMenuScreen`)**: Báo cáo, Thuế & Pháp lý, Công nợ, Thiết bị, Phân quyền, Cài đặt.

### 3.2 Quy tắc điều hướng màn hình phụ (Secondary Navigation)
- Mọi màn hình chi tiết/phụ (`Thanh toán`, `Chi tiết kho`, `Ghi thu chi`, `Đóng sổ ngày`, `Cần chú ý`, `Thuế & Nghĩa vụ`) **bắt buộc có nút Trở về (Back Navigation `<`)** ở góc trên bên trái.
- Không có bất kỳ "màn hình cụt" (Dead-end screen). Khi hoàn tất giao dịch luôn có 2 đường thoát:
  1. Thực hiện tiếp tác vụ mới (Ví dụ: `+ Bán đơn mới`, `+ Nhập thêm`, `+ Ghi khoản chi khác`).
  2. Quay về Trang chủ (`Về trang chủ`).

---

## 4. MA TRẬN 8 LUỒNG NGHIỆP VỤ ĐẦU-CUỐI (END-TO-END FLOW VALIDATION)

### FLOW 01: BÁN HÀNG & THANH TOÁN (SALES & PAYMENT)
- **Màn hình tham chiếu**: `Bán hàng POS` → `01 — Thanh toán & Tiền mặt` → `01 — QR & Thanh toán thành công`.
- **Các bước**: 
  1. Tìm kiếm/quét mã vạch → Chạm thêm món nhanh (Coca, Mì Hảo Hảo) → Tự động tính tổng giỏ hàng.
  2. Bấm `Thanh toán (72.500 ₫)` → Màn hình chọn phương thức.
  3. Chọn `Tiền mặt` → Gợi ý nhanh mệnh giá khách đưa (325k, 350k, 400k, 500k) → Hệ thống tự động tính `Tiền thừa thối khách: 175.000 ₫`.
  4. Nếu chọn `Chuyển khoản QR` → Tạo VietQR động đúng số tiền, có nút dự phòng *"Tôi đã nhận được tiền (Xác nhận thủ công)"*.
  5. Nếu chọn `Ghi nợ` → Chọn khách quen từ sổ tay, ghi nợ không tính lãi.
  6. Màn hình thành công → In bill Bluetooth, Gửi Zalo, hoặc tạo đơn mới.
- **Tác động dữ liệu ngầm**: `+ Doanh thu`, `- Tồn kho`, `+ Tiền mặt/Ngân hàng`, `+ Ghi lịch sử hoạt động`.

### FLOW 02: NHẬP HÀNG NHÀ CUNG CẤP (STOCK RECEIVING)
- **Màn hình tham chiếu**: `02 — Nhập hàng NCC`.
- **Các bước**: 
  1. Từ Kho hàng bấm `+ Nhập hàng`.
  2. Chọn Nhà cung cấp quen thuộc (hiển thị công nợ cũ hiện tại: 12.450.000 ₫).
  3. Thêm sản phẩm & quy cách thùng (Coca 10 thùng, Hảo Hảo 5 thùng).
  4. Chụp hóa đơn/phiếu giao hàng đính kèm để lưu làm bằng chứng đối soát.
  5. Chọn hình thức: Đã trả tiền mặt / Chuyển khoản / Ghi nợ NCC.
  6. Bấm `Hoàn tất nhập hàng (2.675.000 ₫)`.
- **Tác động dữ liệu ngầm**: `+ Tồn kho (+390 đơn vị lon/gói)`, `+ Ghi phiếu chi vào Sổ tiền` (nếu trả ngay) hoặc `+ Tăng công nợ NCC` (nếu nợ).

### FLOW 03: KIỂM KÊ & ĐIỀU CHỈNH TỒN KHO (STOCKTAKE)
- **Màn hình tham chiếu**: `03 — Chi tiết & Kiểm kê`.
- **Các bước**: 
  1. Từ danh sách kho chọn sản phẩm `Coca Cola 330ml` (Tồn hệ thống: 56 lon = 2 thùng 8 lon).
  2. Đếm thực tế tại quầy/kệ: Nhập `54 lon` → Hệ thống phát hiện chênh lệch `-2 lon` (Thất thoát ước tính ~17.000 ₫).
  3. **Quy tắc an toàn**: Bắt buộc chọn lý do (*Hư hỏng/móp, Thất thoát, Nhập sai, Khác*).
  4. Bấm `Xác nhận điều chỉnh (-2 lon)`.
- **Tác động dữ liệu ngầm**: Tuyệt đối không ghi đè số cũ; tạo một bản ghi điều chỉnh âm kho và gắn nhãn tài khoản nhân viên/chủ tiệm thực hiện.

### FLOW 04: SỔ TIỀN & GHI CHI PHÍ (CASH BOOK)
- **Màn hình tham chiếu**: `04 — Ghi thu chi Sổ tiền`.
- **Các bước**: 
  1. Từ Sổ tiền bấm `+ Ghi thu / chi nhanh`.
  2. Chọn tab `[ - Chi tiền ]` hoặc `[ + Thu tiền ]`.
  3. Nhập số tiền (ví dụ: 1.850.000 ₫ kèm phiên âm chữ *"Một triệu tám trăm năm mươi nghìn đồng"*).
  4. Chọn danh mục lưới 8 icon trực quan (Điện, Nước, Tiền hàng, Vận chuyển, v.v.).
  5. Chọn nguồn tiền (Két quầy hoặc Ngân hàng Vietcombank) + Chụp ảnh biên lai EVN.
  6. Bấm `Lưu khoản chi`.
- **Tác động dữ liệu ngầm**: Giảm số dư két tiền mặt, tính toán lại lãi ròng cuối ngày.

### FLOW 05: ĐÓNG SỔ NGÀY & ĐỐI CHIẾU KÉT (DAILY CLOSING)
- **Màn hình tham chiếu**: `05 — Đóng sổ ngày`.
- **Các bước**: 
  1. Cuối ca trực hoặc cuối ngày, chủ tiệm/nhân viên mở `Đóng sổ ngày`.
  2. Xem Doanh thu hệ thống ghi nhận trong ca: 9.250.000 ₫ (Chuyển khoản 5.100k, Công nợ mới 300k).
  3. Tiền mặt hệ thống tính toán: 3.850.000 ₫.
  4. Nhân viên đếm thực tế trong két và nhập: `3.820.000 ₫`.
  5. Hệ thống tính tự động: `Chênh lệch: -30.000 ₫` (Cảnh báo thẻ vàng Lệch két).
  6. Bắt buộc chọn nguyên nhân: `Thối nhầm tiền cho khách` và ghi chú giải trình.
  7. Bấm `Xác nhận đóng sổ ngày`.
- **Tác động dữ liệu ngầm**: Khóa sổ giao dịch ca trực, gửi thông báo cảnh báo về điện thoại chủ tiệm nếu có lệch tiền.

### FLOW 06: TRUNG TÂM CẢNH BÁO (ALERT CENTER)
- **Màn hình tham chiếu**: `06 — Cần chú ý (Cảnh báo)`.
- **Các bước**: 
  1. Truy cập từ Trang chủ (huy hiệu đỏ 4 việc) hoặc menu.
  2. Các đầu việc được gom nhóm: *Hàng hóa kho*, *Tài chính & Tiền nợ*, *Dữ liệu & Pháp lý*.
  3. **100% cảnh báo đều có nút xử lý 1 chạm**:
     - Hàng sắp hết → Nút `Nhập hàng ngay`.
     - Sắp hết hạn (cận date) → Nút `Xả hàng sớm (-30%)` hoặc `Đổi trả NCC`.
     - Khách nợ quá hạn → Nút `Nhắn Zalo` kèm mẫu nhắc nợ văn minh hoặc `Thu nợ ngay`.
     - Lệch két → Nút `Xem giải trình ca`.
     - QR chưa khớp đơn → Nút `Khớp tiền tự động`.

### FLOW 07: THUẾ & NGHĨA VỤ PHÁP LÝ (TAX & COMPLIANCE)
- **Màn hình tham chiếu**: `07.1 — Thuế & nghĩa vụ` & `07.2 — Cần kiểm tra dữ liệu`.
- **Các bước**: 
  1. Chọn kỳ kê khai (Tháng 09/2026 hoặc Quý 3/2026).
  2. Xem Doanh thu thực tế đã ghi nhận: 186.500.000 ₫ (92% hoàn tất).
  3. Kiểm tra mục `Tình trạng dữ liệu & đối soát`: Xem các mục đã chốt và các mục cảnh báo (3 giao dịch cần kiểm tra, 5 khoản chi thiếu chứng từ).
  4. Chạm vào `Kiểm tra dữ liệu` → Sang màn hình `07.2` xử lý từng việc theo mô hình: *Vấn đề gì? Ảnh hưởng gì? Cần làm gì?*
  5. Xem khối `Ước tính nghĩa vụ theo biểu mẫu (Tự động tính)`: Thuế GTGT tạm tính 1%, TNCN tạm tính 0.5% (Có disclaimer rõ ràng: Đây là số liệu tạm tính giúp chủ hộ chuẩn bị dòng tiền, không thay thế tờ khai chính thức).
  6. Xem `Căn cứ pháp lý`: Expandable card cập nhật theo Thông tư 40/2021/TT-BTC & Nghị định 123/2020/NĐ-CP.
  7. Xuất file bảng kê phục vụ nộp thuế gửi kế toán/người nhà.

### FLOW 08: BÁO CÁO KINH DOANH & CÀI ĐẶT (REPORTS & SETTINGS)
- **Màn hình tham chiếu**: `08 — Báo cáo kinh doanh` & `09 — Menu Thêm (Cài đặt)`.
- **Các bước**: 
  1. Lọc thời gian: Hôm nay / 7 ngày qua / Tháng này.
  2. Theo dõi 6 báo cáo trọng yếu: *Doanh thu & Lợi nhuận*, *Nhập - Xuất - Tồn*, *Hàng bán chạy*, *Sổ nợ*, *Dòng tiền*, *Thuế & Nghĩa vụ*.
  3. Menu Thêm phân nhóm 4 khối chức năng minh bạch: *Kinh doanh & Đối tác*, *Quản lý cửa hàng*, *Hệ thống & Thiết bị* (Máy in bill K80, VietQR), *Trợ giúp & Pháp lý*.

---

## 5. MA TRẬN TRẠNG THÁI GIAO DIỆN (UI STATE MATRIX)

| Trạng thái (State) | Biểu hiện giao diện (Visual Representation) | Hành vi người dùng & Hệ thống |
|---|---|---|
| **Default / Normal** | Giao diện chuẩn, thẻ trắng/xám nhạt, viền tinh tế `#e2e8f0`. | Đầy đủ dữ liệu, sẵn sàng thao tác 1 chạm. |
| **Loading / Skeleton** | Shimmer animation màu xám nhạt (`animate-pulse`) mô phỏng đúng kích thước khối nội dung. | Vô hiệu hóa tạm thời các nút bấm để tránh duplicate submit. |
| **Empty State** | Icon minh họa thân thiện + Thông điệp tích cực + Nút CTA hành động tiếp theo. Ví dụ: *"Chưa có đơn hàng hôm nay" → Nút `+ Bán đơn đầu tiên`*. | Không để màn hình trống trơn gây hoang mang. |
| **Success State** | Huy hiệu tròn xanh lá `#198754` với biểu tượng checkmark + âm thanh tinh tế (nếu bật). | Hiển thị tóm tắt kết quả (Tổng tiền, mã đơn) kèm 2 lối thoát rõ ràng. |
| **Warning State** | Nền vàng hổ phách nhạt `#fffbeb`, viền `#fcd34d`, chữ `#b45309`. | Không chặn thao tác, cảnh báo rủi ro (lệch két, cận date, nợ đến hạn). |
| **Error State** | Nền đỏ nhạt `#fef2f2`, icon chấm than, thông báo giải thích cụ thể lý do & nút `Thử lại`. | Ngăn ngừa việc lưu sai lệch tài chính. |
| **Offline (Ngoại tuyến)** | Thanh trạng thái chuyển sang màu cam đất: `● Đang ngoại tuyến — Bán hàng bình thường, dữ liệu tự đồng bộ khi có mạng`. | Không chặn bán hàng; lưu trữ IndexedDB/Local Storage an toàn. |
| **Syncing / Sync Pending** | Biểu tượng mây xoay nhẹ `Đang đồng bộ...` hoặc badge `Chờ đồng bộ (3 giao dịch)`. | Tự động thử lại chạy ngầm khi phát hiện mạng Wi-Fi/4G. |
| **Confirmation Required** | Bottom Sheet / Hộp thoại xác nhận rủi ro: *"Hủy giao dịch này? Tồn kho và doanh thu sẽ được hoàn lại"*. | Bắt buộc xác nhận chủ động với các thao tác hủy đơn/xóa chứng từ. |

---

## 6. QUY TẮC AN TOÀN TÀI CHÍNH & PHÁP LÝ (FINANCIAL & LEGAL SAFETY RULES)

1. **Không ghi đè âm thầm (Zero Silent Overwrites)**:
   - Mọi thay đổi về tiền mặt, ngân hàng, công nợ hoặc hàng tồn đều phải sinh ra một bản ghi giao dịch đối ứng kèm thời gian và tài khoản thao tác.
2. **Nguyên tắc phân định thuế (Tax Transparency Principle)**:
   - Nghiêm cấm hiển thị số liệu thuế ước tính như một con số nghĩa vụ bắt buộc đã được cơ quan thuế xác nhận. Luôn gắn nhãn *"Ước tính tham khảo"* và kèm liên kết mở xem văn bản quy định pháp luật.
3. **Chống thất thoát lúc đóng ca**:
   - Khi có chênh lệch tiền thực tế vs sổ sách, ứng dụng bắt buộc nhân viên chọn lý do và cho phép ghi chú cụ thể để chủ tiệm đối chiếu minh bạch.

---

## 7. ĐẶC TẢ RESPONSIVE & MOBILE ACCESSIBILITY (WCAG & FORM FACTORS)

### 7.1 Chuẩn hiển thị Mobile (Source of Truth)
- **Thiết bị chuẩn**: Viewport **390 × 844 px** (iPhone 12/13/14/15, Samsung Galaxy tương đương).
- **Hỗ trợ dải màn hình**: 360px (Android phổ thông), 375px (iPhone SE/8), 412px (Pixel/Galaxy Note), 430px (Pro Max).
- **Đảm bảo không vỡ khung**:
  - Tiền tệ hàng trăm triệu đồng (ví dụ: `186.500.000 ₫`) dùng cỡ chữ linh hoạt `text-2xl sm:text-3xl font-extrabold tracking-tight`, tự động co nhỏ nếu màn hình <375px.
  - Tên hàng hóa dài dùng `truncate` hoặc tối đa 2 dòng với `line-clamp-2`.
  - Nút bấm chính ở đáy màn hình luôn nằm trong vùng an toàn (Safe Area Bottom: `pb-safe` hoặc `bottom-20`), không bao giờ bị Bottom Navigation đè lên.

### 7.2 Mở rộng Tablet (768px+) & Desktop (1280px+)
- Không tạo sản phẩm khác biệt: Giữ nguyên ngôn ngữ thiết kế, màu sắc và logic luồng nghiệp vụ.
- Tablet/Desktop mở rộng layout dạng 2 cột:
  - Cột trái (65%): Danh sách đơn hàng/POS, bảng kê nhập kho, chi tiết sản phẩm.
  - Cột phải (35%): Hóa đơn giỏ hàng, thông tin thanh toán, tóm tắt sổ tiền cố định (Sticky Sidebar).

---

## 8. BẢN ĐỒ TỔ CHỨC CÁC PHÂN HỆ TRÊN CANVAS (CANVAS MASTER LAYOUT)

Các màn hình và tài sản trên hệ thống Canvas được phân bổ thành 12 cụm trực quan:
- **00 — DESIGN SYSTEM**: Design System Tokens (`{{DATA:DESIGN_SYSTEM:DESIGN_SYSTEM_1}}`), Logo nhận diện (`{{DATA:IMAGE:IMAGE_26}}`), Hướng dẫn thiết kế (`{{DATA:DOCUMENT:DOCUMENT_27}}`).
- **01 — HOME**: Hôm nay - Trang chủ (`{{DATA:SCREEN:SCREEN_20}}`).
- **02 — SALES & PAYMENT**: Bán hàng POS (`{{DATA:SCREEN:SCREEN_22}}`), Thanh toán & Tiền mặt (`{{DATA:SCREEN:SCREEN_15}}`), QR & Thành công (`{{DATA:SCREEN:SCREEN_17}}`).
- **03 — INVENTORY & RECEIVING**: Kho hàng (`{{DATA:SCREEN:SCREEN_24}}`), Chi tiết & Kiểm kê (`{{DATA:SCREEN:SCREEN_12}}`), Nhập hàng NCC (`{{DATA:SCREEN:SCREEN_14}}`).
- **04 — CASH & EXPENSES**: Sổ tiền dòng tiền (`{{DATA:SCREEN:SCREEN_18}}`), Ghi thu chi chi tiết (`{{DATA:SCREEN:SCREEN_9}}`).
- **05 — DAILY CLOSING**: Đóng sổ ngày & Kiểm két (`{{DATA:SCREEN:SCREEN_11}}`).
- **06 — ALERTS**: Trung tâm Cần chú ý (`{{DATA:SCREEN:SCREEN_7}}`).
- **07 — TAX & COMPLIANCE**: Thuế & Nghĩa vụ (`{{DATA:SCREEN:SCREEN_5}}`), Kiểm tra dữ liệu sai lệch (`{{DATA:SCREEN:SCREEN_6}}`).
- **08 — REPORTS**: Báo cáo kinh doanh 6 nhóm trọng yếu (`{{DATA:SCREEN:SCREEN_2}}`).
- **09 — SETTINGS & MORE**: Menu Thêm & Cài đặt hệ thống (`{{DATA:SCREEN:SCREEN_4}}`).
- **10 — STATES & ERROR PREVENTION**: Ma trận Empty states, Offline indicator, Loading, Confirm dialogs (Tài liệu Handoff).
- **11 — DEVELOPER HANDOFF**: Toàn văn đặc tả kỹ thuật, logic ngầm và quy tắc bàn giao kỹ thuật Frontend/Backend.

---
*Tài liệu hoàn tất bàn giao kỹ thuật — Dự án sẵn sàng bước vào giai đoạn lập trình và triển khai sản phẩm.*
