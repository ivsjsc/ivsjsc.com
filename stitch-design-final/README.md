# Stitch Design — Sổ Bán Hàng Số / Sổ Kinh Doanh

**Version:** 1.0 Design Freeze  
**Status:** Ready for final QA and engineering handoff  
**Source of truth:** `design.md`

## Product principles

1. Đơn giản
2. Tiện dụng
3. Hiệu quả
4. Chính xác
5. Pháp lý
6. Dễ sử dụng

## Canonical folder order

- `00-design-system/` — Design System, logo, visual foundation
- `01-home/` — Home / Hôm nay
- `02-sales/` — Bán hàng & thanh toán
- `03-inventory/` — Kho, nhập hàng, chi tiết & kiểm kê
- `04-cash-debt/` — Sổ tiền, thu/chi, công nợ (khi có screen riêng)
- `05-daily-control/` — Đóng sổ ngày, lịch sử hoạt động (khi có)
- `06-alerts/` — Cần chú ý
- `07-tax-legal/` — Thuế, kiểm tra dữ liệu, chứng từ/hóa đơn/căn cứ pháp lý khi có
- `08-reports/` — Báo cáo
- `09-settings/` — Thêm / Cài đặt
- `10-states-edge-cases/` — State matrix & lỗi biên
- `11-responsive/` — Mobile/tablet/desktop rules
- `12-developer-handoff/` — Bàn giao kỹ thuật

## Rules

- Không thêm module mới khi chưa được duyệt.
- Không đổi design language đã khóa.
- Mobile `390×844` là source of truth.
- Không silent overwrite dữ liệu tiền, tồn kho, công nợ, hóa đơn hoặc thuế.
- Không hard-code hoặc tự suy diễn mức thuế/ngưỡng pháp lý chưa được xác minh.
- Mọi screen mới phải được đặt đúng group 00–12 và cập nhật `screen-inventory.md`.
