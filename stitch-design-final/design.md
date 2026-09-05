# DESIGN.md — Ứng dụng quản lý Hộ kinh doanh

## 1. Product Vision

Thiết kế một ứng dụng **mobile-first** dành cho Hộ kinh doanh tại Việt Nam, đặc biệt phù hợp với:

- Tạp hóa
- Cửa hàng thực phẩm
- Mini mart
- Bán lẻ nhỏ
- Cửa hàng gia đình
- Hộ kinh doanh cá thể

Ứng dụng phải giúp người dùng quản lý hoạt động kinh doanh hằng ngày mà **không cần kiến thức kế toán chuyên sâu**.

### 6 nguyên tắc bắt buộc

1. **Đơn giản**
2. **Tiện dụng**
3. **Hiệu quả**
4. **Chính xác**
5. **Pháp lý**
6. **Dễ sử dụng**

Ứng dụng phải tạo cảm giác như một **“Sổ kinh doanh số”**, không phải ERP hay phần mềm kế toán phức tạp.

---

# 2. Core UX Philosophy

## 2.1 Nguyên tắc sử dụng

Người dùng chỉ cần thực hiện các hoạt động kinh doanh tự nhiên:

- Bán hàng
- Nhập hàng
- Kiểm kho
- Ghi thu
- Ghi chi
- Theo dõi tiền mặt
- Theo dõi chuyển khoản
- Theo dõi công nợ
- Xem doanh thu
- Xem lợi nhuận
- Xem nghĩa vụ thuế
- Xử lý cảnh báo

Hệ thống tự động xử lý các logic phía sau.

Ví dụ khi hoàn tất một giao dịch bán hàng:

- ghi nhận doanh thu
- giảm tồn kho
- ghi nhận thanh toán
- tính giá vốn
- tính lợi nhuận tạm tính
- cập nhật công nợ nếu có
- lưu lịch sử giao dịch
- chuẩn bị dữ liệu phục vụ báo cáo và thuế

Người dùng không cần nhìn thấy các thuật ngữ kế toán phức tạp.

---

# 3. Target Users

## Primary Users

- Chủ Hộ kinh doanh
- Chủ tiệm tạp hóa
- Chủ cửa hàng thực phẩm
- Chủ mini mart
- Người bán lẻ nhỏ
- Nhân viên bán hàng
- Người dùng 30–65 tuổi
- Người dùng có trình độ công nghệ cơ bản

## Device Priority

Ưu tiên:

1. Smartphone
2. Tablet
3. Desktop

Mobile là trải nghiệm chuẩn.

---

# 4. UX Rules

## Bắt buộc

- Mobile-first
- Một hành động chính mỗi màn hình
- Tối đa 2–3 thao tác cho tác vụ thường xuyên
- Touch target lớn
- Font dễ đọc
- Tương phản cao
- Ngôn ngữ tự nhiên
- Không dùng jargon kế toán
- Không dashboard quá nhiều biểu đồ
- Không nested menu sâu
- Không ẩn hành động quan trọng
- Không sử dụng quá nhiều màu
- Không animation thừa
- Progressive disclosure
- Cơ bản trước, nâng cao sau

## Không được thiết kế giống

- ERP
- Phần mềm kế toán truyền thống
- Crypto dashboard
- Gaming app
- Social app

---

# 5. Visual Direction

## Style

Modern Vietnamese fintech + retail SaaS.

## Characteristics

- Clean
- Minimal
- Professional
- Trustworthy
- Friendly
- Practical
- Accessible
- Enterprise-ready

## Color Principles

- Background: trắng / neutral rất sáng
- Text chính: dark neutral
- 1 primary brand color
- Green: success
- Amber: warning
- Red: danger/error
- Không dùng màu làm tín hiệu duy nhất

## Typography

- Body: 15–16px
- Label: >= 14px
- Metric: 22–32px
- CTA: rõ, dễ đọc
- Line height thoáng

## Component Style

- Border nhẹ
- Shadow tối thiểu
- Rounded corner vừa phải
- Không quá playful

---

# 6. Navigation Architecture

Bottom navigation cố định, tối đa 5 mục:

1. **Trang chủ**
2. **Bán hàng**
3. **Kho**
4. **Sổ tiền**
5. **Thêm**

“Bán hàng” phải là hành động nổi bật nhất.

Không nhồi thêm mục vào bottom navigation.

---

# 7. Screen Architecture

## 7.1 Home — Hôm nay

### Mục tiêu

Trả lời 4 câu hỏi:

1. Hôm nay bán được bao nhiêu?
2. Còn bao nhiêu tiền?
3. Có vấn đề gì cần xử lý?
4. Tôi cần làm gì tiếp theo?

### Layout

Header:

- Chào buổi sáng / chiều / tối
- Tên cửa hàng

Primary metric:

**Doanh thu hôm nay**

Ví dụ:

> 4.850.000 ₫

Các card nhỏ:

- Lợi nhuận tạm tính
- Số đơn
- Tiền mặt
- Chuyển khoản

Primary CTA:

**+ BÁN HÀNG**

Quick actions:

- Nhập hàng
- Ghi chi
- Kiểm kê

Section:

### Cần chú ý

Ví dụ:

- 8 sản phẩm sắp hết
- 4 sản phẩm sắp hết hạn
- 2 khoản công nợ đến hạn
- 3 giao dịch cần kiểm tra

Không dùng biểu đồ phức tạp trên Home.

---

# 8. Sell / POS

## Mục tiêu

Bán hàng nhanh nhất có thể.

### Search

Placeholder:

> Tìm tên hoặc quét mã sản phẩm

Hỗ trợ:

- Search
- Barcode scan
- Chọn sản phẩm
- Thêm sản phẩm chưa có

### Cart

Ví dụ:

Coca Cola 330ml  
25.000 ₫ × 2  
50.000 ₫

Mì Hảo Hảo  
4.500 ₫ × 5  
22.500 ₫

### Bottom Summary

**Tổng cộng**

72.500 ₫

CTA:

**Thanh toán**

Payment methods:

- Tiền mặt
- Chuyển khoản
- Ghi nợ

Optional:

- Thêm khách hàng

Không bắt nhập khách hàng nếu không cần.

---

# 9. Payment

Hiển thị tổng tiền lớn:

**325.000 ₫**

Payment options:

- Tiền mặt
- Chuyển khoản QR
- Ghi nợ

Nếu tiền mặt:

- Khách đưa
- Tiền thừa

Success state:

### Thanh toán thành công

325.000 ₫

Actions:

- In / gửi hóa đơn
- Bán đơn mới
- Về trang chủ

---

# 10. Inventory

## Header

**Kho hàng**

Search:

> Tìm sản phẩm

Filters:

- Tất cả
- Sắp hết
- Hết hàng
- Sắp hết hạn

### Product Card

- Image
- Product name
- Tồn
- Giá bán
- Status

Example:

Coca Cola 330ml

Tồn: 56 lon  
Giá bán: 12.000 ₫

Badge:

- Còn tốt
- Sắp hết
- Hết hàng
- Sắp hết hạn

Quick actions:

- Nhập hàng
- Điều chỉnh

Không show data kỹ thuật quá nhiều mặc định.

---

# 11. Product Detail

Example:

## Coca Cola 330ml

Tồn kho  
56 lon

Giá nhập  
8.500 ₫

Giá bán  
12.000 ₫

Lãi dự kiến  
3.500 ₫

Sections:

- Tồn kho
- Giá
- Nhà cung cấp
- Lịch sử

Advanced sections có thể collapse.

### Multiple Units

Ví dụ:

1 thùng = 24 lon

Tồn:

> 2 thùng 8 lon

---

# 12. Receive Stock

Flow nhanh:

1. Chọn nhà cung cấp
2. Thêm sản phẩm
3. Nhập số lượng
4. Xác nhận thanh toán
5. Hoàn tất

Ví dụ:

Coca Cola  
10 thùng × 210.000 ₫

Mì Hảo Hảo  
5 thùng × 115.000 ₫

Tổng nhập:

**2.675.000 ₫**

Payment:

- Đã thanh toán
- Thanh toán một phần
- Ghi nợ

Optional:

- Chụp hóa đơn / phiếu hàng

CTA:

**Hoàn tất nhập hàng**

---

# 13. Cash Book — Sổ tiền

Header:

**Sổ tiền**

Summary:

**Tiền hiện có**

12.850.000 ₫

Tabs:

- Tất cả
- Thu
- Chi

Transaction examples:

+ 450.000 ₫  
Bán hàng  
09:35

- 1.850.000 ₫  
Tiền điện  
Hôm qua

+ 700.000 ₫  
Thu nợ  
Hôm qua

CTA:

**+ Ghi thu / chi**

---

# 14. Add Expense

Title:

**Ghi chi**

Fields:

- Số tiền
- Danh mục
- Phương thức
- Ghi chú
- Chứng từ

Categories:

- Nhập hàng
- Điện
- Nước
- Internet
- Vận chuyển
- Thuê mặt bằng
- Lương
- Chi phí khác

Payment:

- Tiền mặt
- Ngân hàng

Optional:

- Chụp chứng từ

CTA:

**Lưu khoản chi**

---

# 15. Debt Management

Title:

**Công nợ**

Tabs:

- Khách nợ
- Nợ nhà cung cấp

Example:

## Anh Nam

Còn nợ  
850.000 ₫

Last transaction:  
05/09/2026

Supplier:

## Coca-Cola Việt Nam

Phải trả  
12.450.000 ₫

Hiển thị cảnh báo đến hạn nếu có.

---

# 16. Stocktake

Title:

**Kiểm kê**

Product:

Coca Cola

Hệ thống: 56  
Thực tế: 54

Chênh lệch:

**-2**

Reason:

- Hư hỏng
- Thất thoát
- Nhập sai
- Khác

CTA:

**Xác nhận điều chỉnh**

Phải ghi rõ:

> Mọi điều chỉnh đều được lưu trong lịch sử.

---

# 17. Expiry Management

Title:

**Hạn sử dụng**

Categories:

- Sắp hết hạn
- Đã hết hạn
- Còn tốt

Example:

Sữa Vinamilk

24 hộp

HSD: 15/09/2026

Badge:

**Còn 9 ngày**

CTA:

**Xem sản phẩm**

Không dùng visual quá alarming.

---

# 18. Reports

Chỉ giữ 6 nhóm:

1. Doanh thu & lợi nhuận
2. Nhập – Xuất – Tồn
3. Hàng bán chạy
4. Công nợ
5. Dòng tiền
6. Thuế & nghĩa vụ

Filters:

- Hôm nay
- 7 ngày
- Tháng này
- Tùy chọn

Biểu đồ chỉ dùng khi thực sự giúp ra quyết định.

---

# 19. Tax & Compliance

Tên màn hình:

**Thuế & nghĩa vụ**

Không dùng:

> Accounting

### Example

THÁNG 09/2026

Doanh thu ghi nhận:

**186.500.000 ₫**

### Tình trạng dữ liệu

✓ Doanh thu đã ghi nhận  
✓ Dữ liệu bán hàng đầy đủ  
✓ Đã đối chiếu thanh toán  
! 3 giao dịch cần kiểm tra  
! 5 chứng từ thiếu thông tin

Actions:

- Xem doanh thu
- Xem chứng từ
- Hóa đơn
- Báo cáo thuế
- Xuất dữ liệu

### Legal UI Rule

Không hardcode mức thuế hoặc ngưỡng pháp lý chưa xác minh.

Thiết kế hệ thống cho phép cập nhật động:

- mức thuế
- threshold
- thời gian hiệu lực
- đối tượng áp dụng
- căn cứ pháp lý

Có section:

**Căn cứ pháp lý**

dạng expandable.

---

# 20. Daily Closing

Feature bắt buộc:

**Đóng sổ ngày**

Example:

06/09/2026

Doanh thu  
9.250.000 ₫

Tiền mặt hệ thống  
3.850.000 ₫

Tiền mặt thực tế  
3.820.000 ₫

Chênh lệch  
-30.000 ₫

Chuyển khoản  
5.100.000 ₫

Công nợ  
300.000 ₫

Nếu lệch:

Field:

**Lý do chênh lệch**

CTA:

**Xác nhận đóng ngày**

Màn hình phải tạo cảm giác quan trọng, tin cậy, nhưng không đáng sợ.

---

# 21. Alert Center

Title:

**Cần chú ý**

Groups:

## Hàng hóa

- 8 sản phẩm sắp hết
- 4 sản phẩm sắp hết hạn
- 3 sản phẩm tồn lâu

## Tài chính

- 2 khoản công nợ đến hạn
- Tiền mặt lệch 150.000 ₫

## Dữ liệu

- 3 giao dịch cần kiểm tra
- 5 chứng từ chưa đầy đủ

Mỗi cảnh báo bắt buộc có action rõ ràng:

**Kiểm tra**

Không tạo notification không có hành động cụ thể.

---

# 22. More Menu

Title:

**Thêm**

Items:

- Công nợ
- Báo cáo
- Thuế & nghĩa vụ
- Nhà cung cấp
- Khách hàng
- Kiểm kê
- Hạn sử dụng
- Lịch sử hoạt động
- Thiết lập cửa hàng
- Người dùng & phân quyền
- Sao lưu dữ liệu
- Trợ giúp

Menu phải phân nhóm logic.

---

# 23. Activity History

Không dùng thuật ngữ “Audit Trail” với người dùng phổ thông.

Title:

**Lịch sử hoạt động**

Example:

Đơn hàng #1055

Đã chỉnh sửa

Giá trị cũ:  
150.000 ₫

Giá trị mới:  
120.000 ₫

Người thực hiện:  
Nguyễn Văn A

10:35  
06/09/2026

Lý do:  
Nhập sai số lượng

Copy:

> Các giao dịch quan trọng được lưu lịch sử để đảm bảo chính xác.

---

# 24. Roles & Permissions

Roles:

## Chủ cửa hàng

- Toàn quyền

## Quản lý

- Bán hàng
- Kho
- Báo cáo
- Công nợ

## Nhân viên

- Bán hàng
- Một số tác vụ được cấp

## Kế toán

- Báo cáo
- Hóa đơn
- Thuế
- Chứng từ

Dùng toggle đơn giản, dễ hiểu.

---

# 25. Onboarding

Tối đa 3 bước.

## Bước 1

Tên cửa hàng

## Bước 2

Loại hình kinh doanh:

- Tạp hóa
- Thực phẩm
- Mini mart
- Bán lẻ
- Khác

## Bước 3

Actions:

- Thêm sản phẩm
- Bắt đầu bán hàng

Không tạo onboarding dài.

---

# 26. Empty States

Example:

> Bạn chưa có sản phẩm

CTA:

**+ Thêm sản phẩm đầu tiên**

Example:

> Chưa có giao dịch hôm nay

CTA:

**Bán đơn đầu tiên**

Empty state phải hỗ trợ hành động tiếp theo.

---

# 27. Error Prevention

Mọi thao tác ảnh hưởng:

- tiền
- tồn kho
- doanh thu
- thuế
- công nợ

phải có confirmation khi rủi ro cao.

Example:

> Bạn có chắc muốn hủy giao dịch này?

Impact:

> Tồn kho và doanh thu sẽ được điều chỉnh.

Không silently modify financial data.

---

# 28. Offline UX

Ứng dụng phải hỗ trợ offline-first về mặt trải nghiệm.

Status:

**Đang ngoại tuyến**

Copy:

> Dữ liệu sẽ tự đồng bộ khi có mạng.

Không được chặn bán hàng vì mất Internet.

Sync state:

- Đã đồng bộ
- Đang đồng bộ
- Chờ đồng bộ
- Có lỗi đồng bộ

---

# 29. Accessibility

Bắt buộc:

- Contrast tốt
- Không dùng màu là tín hiệu duy nhất
- Font >= 14px
- Touch area ~44px+
- Label rõ
- Error message rõ
- Mobile one-hand friendly
- Visual hierarchy tốt

---

# 30. Design System

## Buttons

- Primary
- Secondary
- Destructive
- Text

## Cards

- Metric Card
- Product Card
- Alert Card
- Transaction Card
- Summary Card

## Status

- Success
- Warning
- Error
- Neutral

## Inputs

- Search
- Currency
- Quantity
- Select
- Date
- Barcode
- Phone
- Note

## Components

- Bottom Navigation
- Bottom Sheet
- Confirmation Dialog
- Toast
- Offline Indicator
- Empty State
- Skeleton Loading
- Product Quantity Control
- Payment Method Selector
- Date Range Selector
- Status Badge
- Search Filter Bar

---

# 31. Responsive Requirements

## Mobile — Source of Truth

Primary viewport:

- 390 × 844

Support:

- 360px
- 375px
- 390px
- 412px
- 430px

## Tablet

768px+

## Desktop

1280px+

Desktop chỉ mở rộng mobile layout.

Không tạo trải nghiệm hoàn toàn khác.

---

# 32. Language Rules

Tất cả user-facing UI bằng tiếng Việt tự nhiên.

Ưu tiên:

- “Bán hàng” thay vì “POS”
- “Sổ tiền” thay vì “Cash Flow”
- “Cần chú ý” thay vì “Alerts”
- “Thuế & nghĩa vụ” thay vì “Tax Compliance”
- “Lịch sử hoạt động” thay vì “Audit Log”

Không dùng thuật ngữ kỹ thuật nếu không cần thiết.

---

# 33. Data Integrity UX Principles

UI phải thể hiện rõ:

- giao dịch quan trọng có lịch sử
- chỉnh sửa có lý do
- hủy không xóa mất dấu
- tồn kho không tự thay đổi vô lý
- tiền mặt phải đối chiếu
- dữ liệu thuế phải có trạng thái kiểm tra

Không cho phép các thao tác tài chính quan trọng bị mất lịch sử.

---

# 34. Recommended Screen Priority

Stitch / UI Agent phải triển khai theo thứ tự:

## Phase 1 — Foundation

1. Design System
2. Navigation
3. Home
4. Sell / POS
5. Payment
6. Inventory
7. Receive Stock
8. Cash Book
9. Add Expense

## Phase 2 — Control

10. Product Detail
11. Stocktake
12. Debt
13. Daily Closing
14. Alert Center
15. Activity History

## Phase 3 — Compliance

16. Reports
17. Tax & Compliance
18. Expiry Management
19. Roles & Permissions
20. Settings / More

Không thiết kế tất cả screen độc lập.

Mọi màn hình phải dùng chung một Design System.

---

# 35. Final Design Goal

Người dùng phải có cảm giác:

> “Tôi chỉ cần bán hàng và ghi lại những việc hằng ngày. Ứng dụng tự sắp xếp phần còn lại.”

Ứng dụng phải thể hiện được:

- nhanh
- rõ ràng
- tin cậy
- dễ hiểu
- an toàn
- chính xác
- pháp lý
- dễ dùng

Ưu tiên **khả năng sử dụng thực tế mỗi ngày** hơn số lượng tính năng.

---

# 36. Stitch Instructions

Khi sử dụng file này với Stitch:

- Dùng `design.md` làm nguồn thiết kế chuẩn
- Không tự thay đổi navigation architecture
- Không thêm chức năng ngoài phạm vi nếu không cần thiết
- Không chuyển dashboard thành ERP
- Không thêm chart nếu không có giá trị thực tế
- Không làm UI quá nhiều màu
- Không dùng thuật ngữ kỹ thuật
- Không thay đổi design language giữa các screen
- Không hi sinh readability để lấy tính thẩm mỹ

Bắt đầu bằng:

1. Design System
2. Mobile Home
3. Mobile Sell
4. Mobile Payment
5. Mobile Inventory
6. Mobile Receive Stock
7. Mobile Cash Book
8. Mobile Tax & Compliance
9. Mobile Daily Closing
10. Mobile More

Sau đó tiếp tục các màn hình còn lại với cùng hệ thống thiết kế.

---

# 37. Non-negotiable Acceptance Criteria

Thiết kế chỉ được coi là đạt khi:

- Người mới hiểu cách dùng trong vài phút
- Tác vụ bán hàng hoàn tất rất nhanh
- Không cần kiến thức kế toán để sử dụng
- Không có màn hình quá tải thông tin
- Không có menu sâu khó tìm
- Không có thao tác tài chính nguy hiểm mà thiếu confirm
- Không có màu sắc hoặc font gây khó đọc
- Mobile UX tốt ở 390px
- Có trạng thái offline
- Có empty state
- Có error state
- Có loading state
- Có lịch sử thay đổi cho nghiệp vụ quan trọng
- Có luồng thuế nhưng không hardcode quy định chưa xác minh
- Giao diện phù hợp Hộ kinh doanh Việt Nam
